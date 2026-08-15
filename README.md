# CARTER LINK

The interactive technical portfolio of **Cameron Carter** — IT Support · Cybersecurity · Network Security · Backend Development. Built to be *operated*, not just read: visitors troubleshoot a real ticket, run a working terminal, and investigate a security alert.

Working brand: `CAM//COMMAND`. Visual language: NOC / SOC / dev-environment / IT-diagnostic / game-HUD. Royal blue `#135DFF` = connectivity/system state; neon orange `#FF5A00` = actions/alerts/active states.

## Stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript** (strict)
- **Tailwind CSS v4** with design tokens in `src/app/globals.css`
- **Framer Motion** (UI motion) · **GSAP + ScrollTrigger** (scrollytelling/pin) · **Three.js / R3F / drei** (connectivity globe) · **Embla** (project carousel)

## Run

> ⚠ This machine's native SWC bindings are broken, so **Turbopack can't run** — the scripts use Webpack.

```bash
npm run dev     # next dev --webpack
npm run build   # next build --webpack
npm run start
npm run lint
```

`dev:turbo` is available if native bindings are ever fixed.

## Architecture

```
src/
  app/            layout, globals (design tokens), page (section assembly), /resume
  components/
    navigation/   NavProvider (active-section observer) + SystemMap (network-topology nav)
    hero/         CAM Command Center + lazy Three.js connectivity globe
    story/        GSAP pinned scrollytelling journey
    about/ services/ stack/ projects/ experience/ credentials/ currently/
    terminal/     functional simulated terminal (engine.ts is a pure, sandboxed interpreter — no eval)
    simulations/  TicketSimulator, SocLab, HardwareDiagnostic, BuildNetwork
    lab/ itcases/ gamedev/ commissions/ contact/
    ui/           Section, Reveal, Button, StatusBar, TechCursor, PrintButton
  data/           all content + scenario data (kept separate from presentation)
  hooks/  lib/
```

## Navigation

There is **no conventional navbar**. Navigation is the **SYSTEM MAP** — a floating control (bottom-right) showing the current node that expands into an interactive network topology. Press `m` to toggle, `Esc` to close. Every destination is also reachable via an accessible node list (keyboard + touch).

## Content integrity

Nothing is inflated. Labs are labeled labs, training is labeled training, coursework is labeled coursework. No fabricated certifications, employers, metrics, or production claims. The terminal and security labs are **simulations** — no host/shell access, no `eval`, no remote code execution.
