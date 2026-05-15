
import { FigmaResponsiveCanvas } from "./FigmaResponsiveCanvas";

const dmSans = { fontVariationSettings: "'opsz' 14" };

/** Wireframe triangles / mesh — faint “tips” on the left (Figma 2680:53520) */
function CtaBackdropLeftMesh({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 520 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden>
      
      <g opacity="1" stroke="#fff" strokeWidth="0.55" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-20 298 118 72 278 284Z" />
        <path d="M118 72 278 284 402 118Z" />
        <path d="M278 284 402 118 478 266Z" />
        <path d="M402 118 478 266 548 154Z" />
        <path d="M118 72 402 118 278 284Z" />
        <path d="M72 208 206 312 342 226Z" />
        <path d="M206 312 342 226 392 348Z" />
        <path d="M206 312 392 348 278 284Z" />
        <path d="M340 96 478 266 392 348Z" />
        <path d="M340 96 478 266 402 118Z" />
      </g>
    </svg>);

}

/** Thin secondary mesh layer for depth */
function CtaBackdropLeftMeshSoft({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden>
      
      <g opacity="1" stroke="#fff" strokeWidth="0.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 240 164 92 296 246Z" />
        <path d="M164 92 296 246 392 148Z" />
        <path d="M296 246 392 148 472 278Z" />
        <path d="M164 92 392 148 296 246Z" />
        <path d="M12 174 146 274 274 218Z" />
      </g>
    </svg>);

}

/**
 * Figma node 2680:53520 — CALL TO ACTION (1920×140).
 * Scaled canvas keeps the subtitle one line like the layout; decorative mesh/blob match Figma.
 */
export function EarnRebatesCtaBanner() {
  return (
    <FigmaResponsiveCanvas
      designWidth={1920}
      designHeight={140}
      bgClassName="bg-[#18191d]"
      sectionPaddingClass="py-0">
      
      <div className="relative isolate h-[140px] w-[1920px] overflow-hidden">
        {/* Match standard gray chrome (#18191d) */}
        <div className="absolute inset-0 bg-[#18191d]" aria-hidden />

        {/* Right: soft radial depth behind the button */}
        <div
          className="pointer-events-none absolute -right-[8%] top-1/2 h-[220%] w-[52%] -translate-y-1/2"
          aria-hidden
          style={{
            background:
            "radial-gradient(ellipse 55% 45% at 72% 48%, rgba(67,248,211,0.11) 0%, transparent 72%)"
          }} />
        

        {/* Right: faint inverted triangle */}
        <div
          className="pointer-events-none absolute right-[6%] top-[62%] h-[118px] w-[100px] -translate-y-1/2 rotate-[178deg]"
          aria-hidden
          style={{
            clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
            background:
            "linear-gradient(165deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 65%, transparent 100%)"
          }} />
        

        {/* Left: geometric mesh */}
        <CtaBackdropLeftMesh className="pointer-events-none absolute -left-[12px] -top-[128px] h-[362px] w-[560px] -rotate-[12deg] opacity-[0.165]" />
        <CtaBackdropLeftMeshSoft className="pointer-events-none absolute left-[80px] -top-[100px] h-[292px] w-[440px] -rotate-[17deg] opacity-[0.1]" />

        {/* Right-side secondary stroke cluster (muted, like flipped mesh tips) */}
        <CtaBackdropLeftMeshSoft className="pointer-events-none absolute -right-[30px] top-[12px] h-[260px] w-[380px] rotate-[156deg] scale-x-[-1] opacity-[0.07]" />

        {/* Content — Figma coords: headline y 34, body y 82, button y 46 */}
        <h2
          id="earn-rebates-cta-heading"
          className="absolute left-[255px] top-[34px] max-w-[1100px] font-['DM_Sans:Bold',sans-serif] text-[32px] font-bold leading-[40px] tracking-[-0.32px] text-white"
          style={dmSans}>
          
          Earn cashback on every copied trade
        </h2>

        <p
          className="absolute left-[255px] top-[82px] max-w-none font-['DM_Sans:Regular',sans-serif] text-[16px] font-normal capitalize leading-[24px] text-[#b1b5c3] whitespace-nowrap"
          style={dmSans}>
          
          {`Get a rebate on every lot mirrored from a master trader — credited monthly, no minimum.`}
        </p>

        <a
          href="#home"
          className="absolute left-[1478px] top-[46px] inline-flex min-h-[48px] w-[187px] items-center justify-center rounded-[90px] bg-white px-6 py-4 font-['DM_Sans:Bold',sans-serif] text-[16px] font-bold leading-[16px] text-[#23262f] transition-colors duration-200 hover:bg-white/95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          style={dmSans}>
          
          Create Account
        </a>
      </div>
    </FigmaResponsiveCanvas>);

}