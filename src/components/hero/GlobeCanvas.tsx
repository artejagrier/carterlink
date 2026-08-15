"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { mesh } from "topojson-client";
import worldData from "world-atlas/countries-110m.json";
import { GLOBE_NODES, type GlobeNode } from "@/data/site";
import { useReducedMotion } from "@/hooks/useMediaState";

const R = 1.9;

function latLonToVec3(lat: number, lon: number, r: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}

/* ---- Great-circle arc that floats just above the globe surface. Uses spherical
   interpolation (slerp) so every point stays on the sphere's direction, scaled to
   a radius of R·(1 + bulge·sin(πt)) — always ≥ R, so the arc can never clip into
   the globe even for long, near-antipodal routes. Endpoints anchor at the nodes. */
function arcPoints(a: THREE.Vector3, b: THREE.Vector3, bulge: number, segs: number): THREE.Vector3[] {
  const v0 = a.clone().normalize();
  const v1 = b.clone().normalize();
  const omega = v0.angleTo(v1);
  const sinO = Math.sin(omega) || 1e-6;
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const s0 = Math.sin((1 - t) * omega) / sinO;
    const s1 = Math.sin(t * omega) / sinO;
    const dir = v0.clone().multiplyScalar(s0).add(v1.clone().multiplyScalar(s1)).normalize();
    pts.push(dir.multiplyScalar(R * (1 + bulge * Math.sin(Math.PI * t))));
  }
  return pts;
}

/* ---- Continent + country borders, built once from the local topojson.
   Rendered as a single LineSegments (one draw call) that rotates with the
   sphere. Sits just above the surface so it's physically anchored. ---- */
type MeshTopo = Parameters<typeof mesh>[0];
type MeshObj = Parameters<typeof mesh>[1];

function buildBorders(): Float32Array {
  const topo = worldData as unknown as MeshTopo;
  const obj = (worldData as unknown as { objects: { countries: unknown } }).objects.countries as MeshObj;
  const geo = mesh(topo, obj) as { coordinates: number[][][] };
  const rr = R * 1.003;
  const pos: number[] = [];
  for (const line of geo.coordinates) {
    for (let i = 0; i < line.length - 1; i++) {
      const a = latLonToVec3(line[i][1], line[i][0], rr);
      const b = latLonToVec3(line[i + 1][1], line[i + 1][0], rr);
      pos.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
  }
  return new Float32Array(pos);
}
const BORDER_POSITIONS = buildBorders();

interface Enriched extends GlobeNode {
  vec: THREE.Vector3;
}

/* ---- A visible connection route from Atlanta: a faint Royal-Blue arc that
   floats just above the globe surface and brightens as a Neon-Orange packet
   travels along it toward the destination. Lives inside the rotating group so
   it stays geographically anchored as the globe spins. ---- */
function Route({ curve, animate, offset }: { curve: THREE.Curve<THREE.Vector3>; animate: boolean; offset: number }) {
  const matRef = useRef<THREE.LineBasicMaterial>(null);
  const packetRef = useRef<THREE.Mesh>(null);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const geom = useMemo(() => {
    const pts = curve.getPoints(48);
    const pos: number[] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      pos.push(pts[i].x, pts[i].y, pts[i].z, pts[i + 1].x, pts[i + 1].y, pts[i + 1].z);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    return g;
  }, [curve]);

  useFrame(({ clock }) => {
    const t = animate ? (clock.elapsedTime * 0.22 + offset) % 1 : 0.45;
    if (packetRef.current) {
      curve.getPoint(t, tmp);
      packetRef.current.position.copy(tmp);
      packetRef.current.scale.setScalar(0.7 + 0.8 * Math.sin(t * Math.PI));
    }
    // route stays faintly visible and brightens as the packet nears the destination
    if (matRef.current) matRef.current.opacity = 0.42 + 0.5 * t * t;
  });

  return (
    <group>
      <lineSegments geometry={geom}>
        <lineBasicMaterial ref={matRef} color="#3b7bff" transparent opacity={0.5} toneMapped={false} />
      </lineSegments>
      <mesh ref={packetRef}>
        <sphereGeometry args={[0.03, 10, 10]} />
        <meshBasicMaterial color="#ff8a3c" toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ---- A node with a soft expanding pulse + optional label / interaction ---- */
function PulseNode({
  node,
  active,
  animate,
  showLabel,
  interactive,
  occludeRef,
  onActivate,
  onDeactivate,
}: {
  node: Enriched;
  active: boolean;
  animate: boolean;
  showLabel: boolean;
  interactive: boolean;
  occludeRef: RefObject<THREE.Mesh | null>;
  onActivate: () => void;
  onDeactivate: () => void;
}) {
  const haloRef = useRef<THREE.Mesh>(null);
  const isOrange = node.tier !== "secondary";
  const base = node.tier === "home" ? "#ff5a00" : node.tier === "primary" ? "#ff7a2e" : "#3b7bff";
  const size = node.tier === "home" ? 0.07 : node.tier === "primary" ? 0.05 : 0.028;

  useFrame(({ clock }) => {
    if (!haloRef.current || !animate || !isOrange) return;
    const speed = node.tier === "home" ? 0.85 : 0.6;
    const t = (clock.elapsedTime * speed + Math.abs(node.lat) / 90) % 1;
    haloRef.current.scale.setScalar(1 + t * 2.4);
    (haloRef.current.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.5;
  });

  return (
    <group position={node.vec}>
      <mesh
        onPointerOver={interactive ? (e) => { e.stopPropagation(); onActivate(); } : undefined}
        onPointerOut={interactive ? () => onDeactivate() : undefined}
        onPointerDown={interactive ? (e) => { e.stopPropagation(); onActivate(); } : undefined}
      >
        <sphereGeometry args={[size, 16, 16]} />
        <meshBasicMaterial color={active ? "#ffffff" : base} toneMapped={false} />
      </mesh>
      {isOrange && (
        <mesh ref={haloRef}>
          <sphereGeometry args={[size * 1.3, 16, 16]} />
          <meshBasicMaterial color={base} transparent opacity={0.4} depthWrite={false} toneMapped={false} />
        </mesh>
      )}
      {showLabel && node.tier !== "secondary" && !active && (
        <Html position={[0, size + 0.05, 0]} center distanceFactor={6.5} occlude={[occludeRef] as unknown as RefObject<THREE.Object3D>[]} zIndexRange={[20, 0]} pointerEvents="none">
          <div className="whitespace-nowrap text-center font-mono leading-tight">
            <span className={node.tier === "home" ? "text-[9px] font-bold text-orange-bright" : "text-[8px] font-bold text-orange-bright"}>
              {node.name}
            </span>
            {node.sublabel && (
              <>
                <br />
                <span className="text-[7px] tracking-[0.14em] text-fg-muted">{node.sublabel}</span>
              </>
            )}
          </div>
        </Html>
      )}
      {active && (
        <Html position={[0, size + 0.06, 0]} center distanceFactor={6} occlude={[occludeRef] as unknown as RefObject<THREE.Object3D>[]} zIndexRange={[40, 0]} pointerEvents="none">
          <div className="w-36 rounded-md border border-orange/50 bg-bg/95 p-2 font-mono shadow-[0_0_20px_rgba(255,90,0,0.25)]">
            <div className="text-[10px] font-bold tracking-wide text-orange-bright">{node.name}</div>
            <div className="mt-1 space-y-0.5 text-[8px] leading-relaxed">
              <div className="flex justify-between gap-2">
                <span className="text-fg-muted">CONNECTION</span>
                <span className="text-royal-bright">{node.tier === "home" ? "HOME / ORIGIN" : "REMOTE / DIGITAL"}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-fg-muted">STATUS</span>
                <span className="text-ok">{node.tier === "home" ? "ONLINE" : "AVAILABLE"}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-fg-muted">REGION</span>
                <span className="text-fg">{node.region}</span>
              </div>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

function Globe({ spin, animate, lowPerf }: { spin: boolean; animate: boolean; lowPerf: boolean }) {
  const group = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const [active, setActive] = useState<string | null>(null);

  const nodes = useMemo<Enriched[]>(
    () => GLOBE_NODES.map((n) => ({ ...n, vec: latLonToVec3(n.lat, n.lon, R) })),
    [],
  );
  const home = useMemo(() => nodes.find((n) => n.tier === "home")!, [nodes]);
  const primaries = useMemo(() => nodes.filter((n) => n.tier === "primary"), [nodes]);
  const secondaries = useMemo(() => nodes.filter((n) => n.tier === "secondary"), [nodes]);

  const bordersGeom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(BORDER_POSITIONS, 3));
    return g;
  }, []);

  const dotGeo = useMemo(() => new THREE.IcosahedronGeometry(R, 6), []);
  const wireGeo = useMemo(() => new THREE.IcosahedronGeometry(R, 2), []);

  // Secondary network arcs — merged into one geometry (existing look, subtle).
  const secGeom = useMemo(() => {
    const pos: number[] = [];
    for (const n of secondaries) {
      const pts = arcPoints(home.vec, n.vec, 0.1, 30);
      for (let i = 0; i < pts.length - 1; i++) {
        pos.push(pts[i].x, pts[i].y, pts[i].z, pts[i + 1].x, pts[i + 1].y, pts[i + 1].z);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    return g;
  }, [secondaries, home]);

  // Primary digital-work routes — great-circle arcs above the surface, kept as
  // curves so a packet can travel along them.
  const primRoutes = useMemo(
    () =>
      primaries.map((n) => ({
        node: n,
        curve: new THREE.CatmullRomCurve3(arcPoints(home.vec, n.vec, 0.14, 40)),
      })),
    [primaries, home],
  );

  useFrame((_, delta) => {
    if (group.current && spin) group.current.rotation.y += delta * 0.08;
  });

  return (
    <group ref={group} rotation={[0.35, 0, 0.15]} onPointerMissed={() => setActive(null)}>
      {/* base sphere (dark ocean) */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[R * 0.985, 48, 48]} />
        <meshBasicMaterial color="#060b16" transparent opacity={0.96} />
      </mesh>

      {/* subtle texture underneath the geography */}
      <points geometry={dotGeo}>
        <pointsMaterial color="#1f3fa0" size={0.02} sizeAttenuation transparent opacity={0.5} />
      </points>
      <lineSegments>
        <wireframeGeometry args={[wireGeo]} />
        <lineBasicMaterial color="#173a8f" transparent opacity={0.16} />
      </lineSegments>

      {/* continents + country borders (Royal Blue, subtle) */}
      <lineSegments geometry={bordersGeom}>
        <lineBasicMaterial color="#1e50d6" transparent opacity={0.55} toneMapped={false} />
      </lineSegments>

      {/* secondary network arcs */}
      <lineSegments geometry={secGeom}>
        <lineBasicMaterial color="#2c62e0" transparent opacity={0.3} toneMapped={false} />
      </lineSegments>

      {/* primary digital-work routes from Atlanta → Kenya / Thailand / Dubai —
          visible arcs anchored to the globe, each with a travelling packet */}
      {primRoutes.map((r, i) => (
        <Route key={r.node.name} curve={r.curve} animate={animate} offset={i / primRoutes.length} />
      ))}

      {/* nodes */}
      {nodes.map((n) => (
        <PulseNode
          key={n.name}
          node={n}
          active={active === n.name}
          animate={animate}
          showLabel={!lowPerf || n.tier === "home"}
          interactive={n.tier !== "secondary"}
          occludeRef={sphereRef}
          onActivate={() => setActive(n.name)}
          onDeactivate={() => setActive((a) => (a === n.name ? null : a))}
        />
      ))}
    </group>
  );
}

export default function GlobeCanvas({ lowPerf = false }: { lowPerf?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      dpr={lowPerf ? [1, 1.25] : [1, 1.75]}
      gl={{ antialias: !lowPerf, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%", touchAction: "pan-y" }}
    >
      <ambientLight intensity={1} />
      <Globe spin={!reduce} animate={!reduce} lowPerf={lowPerf} />
    </Canvas>
  );
}
