import { FigmaResponsiveCanvas } from "./FigmaResponsiveCanvas";
import { FadeInReveal } from "../ui/fade-in-reveal";
import { CurrencyPairBadge } from "./CurrencyPairBadge";
import imgGraphic from "@/assets/list-forex/graphic.svg";
import imgBackground from "@/assets/list-forex/background.svg";

/** Matches Figma `LIST FOREX PAIRS` frame (originally `LIST CRYPTO` 2680:54161 — replaced by forex pairs in cleanup). */
const LIST_FOREX_FRAME_W = 2361;
const LIST_FOREX_FRAME_H = 314;
const LIST_FOREX_CLIP_EXTEND_RIGHT = 0;

function ListForexPairsDesign() {
  return (
    <FadeInReveal
      className="relative h-[314px] w-[2361px] overflow-visible"
      data-name="LIST FOREX PAIRS frame">
      
      <div
        className="absolute left-[255px] top-0 h-[278px] w-[1410px] overflow-visible"
        data-name="LIST FOREX PAIRS">
        
        <div
          className="pointer-events-none absolute left-[999px] top-px h-[313px] w-[1107px]"
          data-name="Graphic">
          
          <div className="absolute inset-[-0.32%_0]">
            <img alt="" className="block size-full max-w-none" src={imgGraphic} />
          </div>
        </div>
        <div className="absolute contents left-0 top-px" data-name="List Forex Pairs">
          <div className="absolute left-0 top-px h-[277px] w-[1410px]" data-name="Background">
            <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgBackground} />
          </div>
          <div className="absolute left-[32px] top-[65px] h-px w-[1346px] bg-[#23262f]" data-name="Line" />
        <div className="absolute left-[32px] top-[17px] flex content-stretch items-center justify-center gap-[28px]" data-name="Tabs row">
          <div className="relative flex shrink-0 content-stretch items-center justify-center rounded-[24px] bg-[image:var(--gradient-mint-lavender)] px-[20px] py-[8px]" data-name="Box">
            <p
                className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Bold',sans-serif] text-[14px] font-bold leading-[16px] text-white"
                style={{ fontVariationSettings: "'opsz' 14" }}>
                
              Forex Pairs
            </p>
          </div>
          {["Majors", "Minors", "Exotics", "Metals", "Indices", "Commodities", "Energies"].map((label) =>
            <p
              key={label}
              className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Bold',sans-serif] text-[14px] font-bold leading-[16px] text-[#b1b5c3]"
              style={{ fontVariationSettings: "'opsz' 14" }}>
              
              {label}
            </p>
            )}
        </div>
        <div className="absolute contents left-[32px] top-[86px]" data-name="List">
          <div className="absolute left-[32px] top-[86px] flex h-[160px] w-[320px] content-stretch flex-col items-start justify-center gap-[10px] rounded-[12px] py-[32px] pl-[40px]" data-name="1">
            <div className="relative flex shrink-0 content-stretch flex-col items-start gap-[8px]">
              <div className="relative flex shrink-0 content-stretch items-center gap-[8px]" data-name="Name">
                <CurrencyPairBadge from="EUR" to="USD" />
                <p
                    className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Bold',sans-serif] text-[14px] font-bold leading-[24px] text-white"
                    style={{ fontVariationSettings: "'opsz' 14" }}>
                    
                  Euro / Dollar
                </p>
                <p
                    className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Bold',sans-serif] text-[14px] font-bold leading-[24px] text-[#777e90]"
                    style={{ fontVariationSettings: "'opsz' 14" }}>
                    
                  EUR/USD
                </p>
              </div>
              <p
                  className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Bold',sans-serif] text-[24px] font-bold leading-[32px] text-white"
                  style={{ fontVariationSettings: "'opsz' 14" }}>
                  
                1.0825
              </p>
            </div>
            <div className="relative flex shrink-0 content-stretch items-start gap-[8px]">
              <p
                  className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Regular',sans-serif] text-[14px] font-normal leading-[24px] text-white"
                  style={{ fontVariationSettings: "'opsz' 14" }}>
                  
                +14 pips
              </p>
              <div className="relative flex shrink-0 content-stretch items-center justify-center rounded-[24px] bg-[#d33535] px-[8px] py-[2px]" data-name="Box">
                <p
                    className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Bold',sans-serif] text-[12px] font-bold leading-[20px] text-white"
                    style={{ fontVariationSettings: "'opsz' 14" }}>
                    
                  -0.18%
                </p>
              </div>
            </div>
          </div>
          <div className="absolute left-[374px] top-[86px] flex h-[160px] w-[320px] content-stretch flex-col items-start justify-center gap-[8px] rounded-[12px] bg-[rgba(47,50,65,0.5)] py-[32px] pl-[40px] drop-shadow-[0px_14px_32px_rgba(15,15,15,0.1)]" data-name="2">
            <div className="relative flex shrink-0 content-stretch flex-col items-start gap-[8px]">
              <div className="relative flex shrink-0 content-stretch items-center gap-[8px]" data-name="Name">
                <CurrencyPairBadge from="GBP" to="USD" />
                <p
                    className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Bold',sans-serif] text-[14px] font-bold leading-[24px] text-white"
                    style={{ fontVariationSettings: "'opsz' 14" }}>
                    
                  Pound / Dollar
                </p>
                <p
                    className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Bold',sans-serif] text-[14px] font-bold leading-[24px] text-[#777e90]"
                    style={{ fontVariationSettings: "'opsz' 14" }}>
                    
                  GBP/USD
                </p>
              </div>
              <p
                  className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Bold',sans-serif] text-[24px] font-bold leading-[32px] text-white"
                  style={{ fontVariationSettings: "'opsz' 14" }}>
                  
                1.2691
              </p>
            </div>
            <div className="relative flex shrink-0 content-stretch items-start gap-[8px]">
              <p
                  className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Regular',sans-serif] text-[14px] font-normal leading-[24px] text-white"
                  style={{ fontVariationSettings: "'opsz' 14" }}>
                  
                +42 pips
              </p>
              <div className="relative flex shrink-0 content-stretch items-center justify-center rounded-[24px] bg-[#58bd7d] px-[8px] py-[2px]" data-name="Box">
                <p
                    className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Bold',sans-serif] text-[12px] font-bold leading-[20px] text-white"
                    style={{ fontVariationSettings: "'opsz' 14" }}>
                    
                  +0.34%
                </p>
              </div>
            </div>
          </div>
          <div className="absolute left-[716px] top-[86px] flex h-[160px] w-[320px] content-stretch flex-col items-start justify-center gap-[8px] rounded-[12px] py-[32px] pl-[40px]" data-name="3">
            <div className="relative flex shrink-0 content-stretch flex-col items-start gap-[8px]">
              <div className="relative flex shrink-0 content-stretch items-center gap-[8px]" data-name="Name">
                <CurrencyPairBadge from="USD" to="JPY" />
                <p
                    className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Bold',sans-serif] text-[14px] font-bold leading-[24px] text-white"
                    style={{ fontVariationSettings: "'opsz' 14" }}>
                    
                  Dollar / Yen
                </p>
                <p
                    className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Bold',sans-serif] text-[14px] font-bold leading-[24px] text-[#777e90]"
                    style={{ fontVariationSettings: "'opsz' 14" }}>
                    
                  USD/JPY
                </p>
              </div>
              <p
                  className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Bold',sans-serif] text-[24px] font-bold leading-[32px] text-white"
                  style={{ fontVariationSettings: "'opsz' 14" }}>
                  
                149.32
              </p>
            </div>
            <div className="relative flex shrink-0 content-stretch items-start gap-[8px]">
              <p
                  className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Regular',sans-serif] text-[14px] font-normal leading-[24px] text-white"
                  style={{ fontVariationSettings: "'opsz' 14" }}>
                  
                -8 pips
              </p>
              <div className="relative flex shrink-0 content-stretch items-center justify-center rounded-[24px] bg-[#d33535] px-[8px] py-[2px]" data-name="Box">
                <p
                    className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Bold',sans-serif] text-[12px] font-bold leading-[20px] text-white"
                    style={{ fontVariationSettings: "'opsz' 14" }}>
                    
                  -0.05%
                </p>
              </div>
            </div>
          </div>
          <div className="absolute left-[1058px] top-[86px] flex h-[160px] w-[320px] content-stretch flex-col items-start justify-center rounded-[12px] py-[32px] pl-[40px]" data-name="4">
            <div className="relative inline-grid shrink-0 grid-cols-[max-content] grid-rows-[max-content] place-items-start leading-[0]">
              <div className="relative col-1 row-1 ml-0 mt-0 flex content-stretch flex-col items-start gap-[8px]">
                <div className="relative flex shrink-0 content-stretch items-center gap-[8px]" data-name="Name">
                  <CurrencyPairBadge from="XAU" to="USD" />
                  <p
                      className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Bold',sans-serif] text-[14px] font-bold leading-[24px] text-white"
                      style={{ fontVariationSettings: "'opsz' 14" }}>
                      
                    Gold
                  </p>
                  <p
                      className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Bold',sans-serif] text-[14px] font-bold leading-[24px] text-[#777e90]"
                      style={{ fontVariationSettings: "'opsz' 14" }}>
                      
                    XAU/USD
                  </p>
                </div>
                <p
                    className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Bold',sans-serif] text-[24px] font-bold leading-[32px] text-white"
                    style={{ fontVariationSettings: "'opsz' 14" }}>
                    
                  2,038.45
                </p>
              </div>
              <div className="relative col-1 row-1 ml-0 mt-[72px] flex content-stretch items-start gap-[8px]">
                <p
                    className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Regular',sans-serif] text-[14px] font-normal leading-[24px] text-white"
                    style={{ fontVariationSettings: "'opsz' 14" }}>
                    
                  -26 pips
                </p>
                <div className="relative flex shrink-0 content-stretch items-center justify-center rounded-[24px] bg-[#d33535] px-[8px] py-[2px]" data-name="Box">
                  <p
                      className="relative shrink-0 whitespace-nowrap font-['DM_Sans:Bold',sans-serif] text-[12px] font-bold leading-[20px] text-white"
                      style={{ fontVariationSettings: "'opsz' 14" }}>
                      
                    -0.12%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </FadeInReveal>);

}

/** Align LIST FOREX PAIRS card row with viewport center: clip spans `[offset, offset + designWidth]`; need `offset + panelCenter = (offset + designWidth) / 2` ⇒ `offset = designWidth − 2 × panelCenter`. Panel: `255 + 1410/2`. */
const LIST_FOREX_PANEL_CENTER_DESIGN_X = 255 + 1410 / 2;
const LIST_FOREX_CENTER_NUDGE_DESIGN_PX = LIST_FOREX_FRAME_W - 2 * LIST_FOREX_PANEL_CENTER_DESIGN_X;

/** Parent (`FigmaHomepageBody`) positions this strip on the hero / About boundary. */
export function ListForexPairsSection() {
  return (
    <FigmaResponsiveCanvas
      designWidth={LIST_FOREX_FRAME_W}
      designHeight={LIST_FOREX_FRAME_H}
      leadingOffsetXDesignPx={LIST_FOREX_CENTER_NUDGE_DESIGN_PX}
      clipExtendRightDesignPx={LIST_FOREX_CLIP_EXTEND_RIGHT}
      scaleMultiplier={1.25}
      bgClassName="bg-transparent"
      sectionPaddingClass=""
      className="relative z-[60] overflow-visible"
      sectionDataDebug="list-forex-section">
      
      <ListForexPairsDesign />
    </FigmaResponsiveCanvas>);

}
