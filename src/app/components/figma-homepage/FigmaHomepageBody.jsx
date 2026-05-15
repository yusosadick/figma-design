import React from "react";
import { FigmaResponsiveCanvas } from "./FigmaResponsiveCanvas";
import { WhatIsMillionaireCapSection } from "./WhatIsMillionaireCapSection";
import { KeyFeaturesSection } from "./KeyFeaturesSection";
import { HeroImageSection } from "./HeroImageSection";
import { EarnRebatesCtaBanner } from "./EarnRebatesCtaBanner";
import { ListForexPairsSection } from "./ListForexPairsSection";
import { ThisWeekInForexSection } from "./ThisWeekInForexSection";
import { CoursesSection } from "./CoursesSection";
import {
  FigmaFooterSection,
  JoinUs,
  Testimonials,
  Numbers,
  TradingStep,
  About } from
"../../../imports/06Homepage3Dark/06Homepage3Dark";

const sectionBreathing = "py-6 md:py-10 lg:py-14";
/** Tighter below testimonials so the next section follows sooner (less dead vertical band). */
const testimonialsSectionPadding = "pt-6 md:pt-10 lg:pt-14 pb-2 md:pb-4 lg:pb-5";
/** Tighter under “What Is Millionaire Cap” — less gap before Key Features than general section rhythm */
const whatIsMillionaireCapSectionPadding = "pt-6 md:pt-9 lg:pt-11 pb-0 md:pb-1 lg:pb-2";
/** Extra space above “Why Choose Millionaire Cap” so LIST FOREX PAIRS + headline feel premium, not cramped */
const aboutSectionLead = "pt-0 pb-0";

/** Flush with CTA above; bottom padding avoids an extra band below the footer bar. */
const footerSectionPadding = "pt-0 pb-0";

/** Full homepage from figma-backup (node 2680:37501), minus the Figma header — use project Header instead. */
export function FigmaHomepageBody() {
  return (
    <>
      {/* Hero + LIST FOREX PAIRS: z-40 wrapper keeps the strip above the following About section (same-area overlap); About uses z-10 so backgrounds don’t sandwich the panel. */}
      <div id="home" className="scroll-mt-[80px]">
        <div className="relative isolate z-40 overflow-visible">
          <HeroImageSection />
          <div className="pointer-events-none absolute inset-x-0 top-full z-50 flex justify-center px-4 md:px-8">
            <div className="pointer-events-auto w-full max-w-[1920px] -translate-y-1/2">
              <ListForexPairsSection />
            </div>
          </div>
          {/* In-flow space ≈ lower half of scaled strip + generous premium gap so “Why Choose Millionaire Cap” isn’t covered or cramped */}
          <div className="h-[clamp(80px,12vw,160px)] shrink-0" aria-hidden />
        </div>
      </div>
      <ThisWeekInForexSection />

      <FigmaResponsiveCanvas
        designWidth={1920}
        designHeight={872}
        bgClassName="bg-[#18191d]"
        className="relative z-10"
        sectionPaddingClass={aboutSectionLead}>
        
        <About />
      </FigmaResponsiveCanvas>

      <FigmaResponsiveCanvas
        designWidth={1389}
        designHeight={688}
        bgClassName="bg-[#141416]"
        sectionPaddingClass={sectionBreathing}>
        
        <TradingStep />
      </FigmaResponsiveCanvas>

      <FigmaResponsiveCanvas
        designWidth={1380}
        designHeight={668}
        bgClassName="bg-[#18191d]"
        sectionPaddingClass={whatIsMillionaireCapSectionPadding}>
        
        <WhatIsMillionaireCapSection />
      </FigmaResponsiveCanvas>

      <section className="bg-[#141416]">
        <KeyFeaturesSection />
      </section>

      <FigmaResponsiveCanvas
        designWidth={1920}
        designHeight={552}
        bgClassName="bg-[#18191d]"
        sectionPaddingClass={sectionBreathing}>
        
        <Numbers />
      </FigmaResponsiveCanvas>

      <FigmaResponsiveCanvas
        designWidth={1410}
        designHeight={688}
        bgClassName="bg-[#141416]"
        sectionPaddingClass={testimonialsSectionPadding}>
        
        <Testimonials />
      </FigmaResponsiveCanvas>

      <FigmaResponsiveCanvas
        designWidth={1920}
        designHeight={596}
        bgClassName="bg-[#18191d]"
        sectionPaddingClass={sectionBreathing}>
        
        <JoinUs />
      </FigmaResponsiveCanvas>

      <CoursesSection />

      <EarnRebatesCtaBanner />

      <FigmaResponsiveCanvas
        designWidth={1920}
        designHeight={464}
        bgClassName="bg-[#141416]"
        sectionPaddingClass={footerSectionPadding}>
        
        <FigmaFooterSection />
      </FigmaResponsiveCanvas>
    </>);

}