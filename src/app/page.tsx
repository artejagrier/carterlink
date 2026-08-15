import { NavProvider } from "@/components/navigation/NavProvider";
import { SystemMap } from "@/components/navigation/SystemMap";
import { NavDiscovery } from "@/components/navigation/NavDiscovery";
import { KeyboardShortcuts } from "@/components/navigation/KeyboardShortcuts";
import { StatusBar } from "@/components/ui/StatusBar";
import { TechCursor } from "@/components/ui/TechCursor";
import { BootSequence } from "@/components/ui/BootSequence";

import { Hero } from "@/components/hero/Hero";
import { Workstation } from "@/components/workstation/Workstation";
import { AboutDeepDive } from "@/components/about/AboutDeepDive";
import { DigitalLiteracy } from "@/components/story/DigitalLiteracy";
import { WhatIDo } from "@/components/services/WhatIDo";
import { TechInventory } from "@/components/stack/TechInventory";
import { NetworkMap } from "@/components/network/NetworkMap";
import { GameScripting } from "@/components/gamedev/GameScripting";
import { Terminal } from "@/components/terminal/Terminal";
import { Projects } from "@/components/projects/Projects";
import { TheLab } from "@/components/lab/TheLab";
import { ItCases } from "@/components/itcases/ItCases";
import { CurrentlyBuilding } from "@/components/currently/CurrentlyBuilding";
import { Experience } from "@/components/experience/Experience";
import { Credentials } from "@/components/credentials/Credentials";
import { RemoteChat, RemoteChatToast } from "@/components/collab/RemoteChat";
import { Commissions } from "@/components/commissions/Commissions";
import { Contact } from "@/components/contact/Contact";

export default function Home() {
  return (
    <NavProvider>
      <a
        href="#node-home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-orange focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-black"
      >
        Skip to content
      </a>

      <BootSequence />
      <StatusBar />
      <NavDiscovery />
      <TechCursor />

      <main id="main">
        <Hero />
        <Workstation />
        <AboutDeepDive />
        <DigitalLiteracy />
        <WhatIDo />
        <TechInventory />
        <GameScripting />
        <Terminal />
        <NetworkMap />
        <Projects />
        <TheLab />
        <ItCases />
        <CurrentlyBuilding />
        <Experience />
        <Credentials />
        <RemoteChat />
        <Commissions />
        <Contact />
      </main>

      <SystemMap />
      <KeyboardShortcuts />
      <RemoteChatToast />
    </NavProvider>
  );
}
