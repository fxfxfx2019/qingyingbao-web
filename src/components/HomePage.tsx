"use client";

import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Trust } from "./Trust";
import { ProductMatrix } from "./ProductMatrix";
import { Scenes } from "./Scenes";
import { VersionCompare } from "./VersionCompare";
import { DemoCTA } from "./DemoCTA";
import { Footer } from "./Footer";
import { LeadModalProvider } from "./LeadModalContext";
import { LeadModal, useHashLeadOpen } from "./LeadModal";
import { StickyCta } from "./StickyCta";
import { QuickActions } from "./QuickActions";
import { ProductShowcase } from "./ProductShowcase";

function Shell() {
  useHashLeadOpen();
  return (
    <>
      <Navbar />
      <main className="pb-20 sm:pb-0">
        <Hero />
        <QuickActions />
        <Trust />
        <ProductShowcase />
        <ProductMatrix />
        <Scenes />
        <VersionCompare />
        <DemoCTA />
      </main>
      <Footer />
      <StickyCta />
      <LeadModal />
    </>
  );
}

export function HomePage() {
  return (
    <LeadModalProvider>
      <Shell />
    </LeadModalProvider>
  );
}
