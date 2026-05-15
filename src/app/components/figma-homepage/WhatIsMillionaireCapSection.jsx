const imgLaptop = "/what-is-millionairecap/laptop.png";
const imgCheck = "/what-is-millionairecap/check.svg";
const imgPagination = "/what-is-millionairecap/pagination.svg";
/** Figma export is SVG; file must use .svg so the browser parses it correctly. */
const imgCoin = "/what-is-millionairecap/pip.svg";

const introBody =
"Experience a streamlined approach to forex copy-trading on Millionaire Cap. Mirror verified master traders straight from your MT5 account — across majors, minors, metals, and indices.";

const featureOneDetail =
"Track live quotes and depth across forex pairs so you always see actionable market prices.";
const featureTwoDetail =
"Mirror master-trader strategies across major and minor pairs with one-click MT5 sync and full risk controls.";






function FeatureBlock({ title, detail }) {
  return (
    <div className="flex gap-4 items-start" data-name="feature">
      <div className="mt-[6px] size-[20px] shrink-0 overflow-clip">
        <img alt="" src={imgCheck} className="block size-full max-w-none" />
      </div>
      <div className="min-w-0 flex flex-col gap-2">
        <p
          className="font-['DM_Sans:Bold',sans-serif] text-[24px] font-bold leading-[32px] text-white"
          style={{ fontVariationSettings: "'opsz' 14" }}>
          
          {title}
        </p>
        <p
          className="font-['DM_Sans:Regular',sans-serif] text-[16px] font-normal leading-[24px] text-[#b1b5c3]"
          style={{ fontVariationSettings: "'opsz' 14" }}>
          
          {detail}
        </p>
      </div>
    </div>);

}

import { FadeInReveal } from "../ui/fade-in-reveal";

/**
 * “What Is Millionaire Cap” frame from Figma (node 2680:53655); left copy uses natural flow so
 * nothing overlaps after the Introduction chip was added. Graphics stay on the design right edge.
 */
export function WhatIsMillionaireCapSection() {
  return (
    <div className="relative mx-auto min-h-0 w-full" data-name="WHAT IS MILLIONAIRE CAP">
      {/* Visual column */}
      <FadeInReveal delay={0.2} className="absolute left-[664px] top-0 isolate" data-name="IMG">
        <div className="absolute left-[18px] top-0 h-[120px] w-[680px] overflow-clip">
          <div className="absolute left-[102px] top-[60px] size-[480px] rounded-[1000px] border-4 border-solid border-[#777e90] opacity-20" />
          <div className="absolute left-[42px] top-0 size-[600px] rounded-[1000px] border-4 border-solid border-[#777e90] opacity-20" />
        </div>
        <div
          className="absolute left-0 top-[100px] h-[404px] w-[716px] shadow-[0px_14px_64px_-48px_rgba(15,15,15,0.1)]"
          data-name="IMG">
          
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              alt=""
              src={imgLaptop}
              className="absolute -left-[2.31%] -top-[10.86%] h-[110.73%] w-[104.62%] max-w-none object-cover" />
            
          </div>
        </div>
        <div className="absolute left-[316px] top-[524px] h-[16px] w-[84px]">
          <img alt="" src={imgPagination} className="block size-full max-w-none object-contain" />
        </div>
        <div className="absolute contents left-0 top-[185px]" data-name="Graphic">
          <div className="absolute left-[614px] top-[185px] size-[84px] overflow-clip">
            <img alt="" src={imgCoin} className="block size-full max-w-none object-contain" />
          </div>
          <div className="absolute left-0 top-[426px] size-[84px] overflow-clip">
            <img alt="" src={imgCoin} className="block size-full max-w-none object-contain" />
          </div>
        </div>
      </FadeInReveal>

      {/* Copy column — flex flow avoids fixed tops that collide with earlier blocks */}
      <FadeInReveal
        className="absolute left-0 top-[28px] flex w-[570px] max-w-[calc(100%-664px)] flex-col gap-6"
        data-name="Text">
        
        <div className="inline-flex w-fit shrink-0 self-start items-center rounded-full border border-white/5 bg-[#1F2128] px-3 py-1 text-[13px] font-medium text-[#b1b5c3]">
          Introduction
        </div>
        <h2
          className="w-full font-['DM_Sans:Bold',sans-serif] text-[48px] font-bold capitalize leading-[56px] tracking-[-0.96px] text-white"
          style={{ fontVariationSettings: "'opsz' 14" }}>
          
          What Is Millionaire Cap
        </h2>
        <p
          className="w-full font-['DM_Sans:Regular',sans-serif] text-[20px] font-normal leading-[28px] tracking-[-0.2px] text-[#b1b5c3]"
          style={{ fontVariationSettings: "'opsz' 14" }}>
          
          {introBody}
        </p>
        <div className="flex w-full flex-col gap-7" data-name="List">
          <FeatureBlock
            title="View real-time forex pair prices"
            detail={featureOneDetail} />
          
          <FeatureBlock
            title="Mirror EUR/USD, GBP/JPY, XAU/USD and 40+ pairs"
            detail={featureTwoDetail} />
          
        </div>
        <button
          type="button"
          className="flex w-fit min-w-[185px] shrink-0 items-center justify-center rounded-[90px] bg-[image:var(--gradient-mint-lavender)] px-6 py-4 transition-colors hover:brightness-110"
          data-name="button">
          
          <span
            className="font-['DM_Sans:Bold',sans-serif] text-[16px] font-bold leading-4 text-white"
            style={{ fontVariationSettings: "'opsz' 14" }}>
            
            Explore More
          </span>
        </button>
      </FadeInReveal>
    </div>);

}