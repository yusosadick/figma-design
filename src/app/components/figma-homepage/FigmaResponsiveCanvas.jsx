import { useEffect, useRef, useState } from "react";






















/**
 * Keeps Figma-exported absolute pixel layout intact while scaling the whole
 * section down when the viewport is narrower than the design width.
 */
export function FigmaResponsiveCanvas({
  designWidth,
  designHeight,
  children,
  bgClassName = "bg-[#141416]",
  sectionPaddingClass = "",
  className = "",
  sectionDataDebug,
  leadingOffsetXDesignPx = 0,
  clipExtendRightDesignPx = 0,
  scaleMultiplier = 1
}) {
  const outerRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;

    const update = () => {
      const w = el.getBoundingClientRect().width;
      // Width can be 0 before layout / in hidden iframes; scale 0 collapses the canvas and can blank most of the page.
      const next =
      designWidth > 0 && w >= 1 ? Math.min(1, w / designWidth) : 1;
      setScale(next * scaleMultiplier);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [designWidth, scaleMultiplier]);

  const clipW =
  (designWidth + leadingOffsetXDesignPx + clipExtendRightDesignPx) * scale;
  const clipH = designHeight * scale;

  return (
    <section
      className={`w-full overflow-x-hidden ${bgClassName} ${sectionPaddingClass} ${className}`}
      {...sectionDataDebug ? { "data-debug": sectionDataDebug } : {}}>
      
      <div ref={outerRef} className="mx-auto w-full max-w-[1920px]">
        <div
          className="mx-auto flex justify-center overflow-hidden"
          style={{ width: "100%", height: clipH }}>
          
          <div
            className="relative flex-none overflow-hidden"
            style={{ width: clipW, height: clipH }}>
            
            <div
              className="absolute top-0"
              style={{
                left: leadingOffsetXDesignPx * scale,
                width: designWidth,
                height: designHeight,
                transform: `scale(${scale})`,
                transformOrigin: "top left"
              }}>
              
              {children}
            </div>
          </div>
        </div>
      </div>
    </section>);

}