import heroWebp from "@/hero.webp";
import { FadeInReveal } from "../ui/fade-in-reveal";

/** Hero height follows the image + padding; artwork is clamped so it cannot spill over the LIST FOREX PAIRS strip below. */
export function HeroImageSection() {
  return (
    <section
      data-debug="hero-section"
      className="relative isolate z-0 flex w-full flex-col items-center overflow-x-hidden bg-[#141416] px-4 pb-2 pt-8 md:px-8 md:pb-4 md:pt-10"
      aria-label="Hero">
      
      <FadeInReveal className="mx-auto flex w-full max-w-[min(100%,1140px)] min-h-0 justify-center overflow-hidden">
        <img
          src={heroWebp}
          alt=""
          className="mx-auto block h-auto w-full max-h-[min(50vh,560px)] object-contain object-center md:max-h-[min(53vh,600px)]"
          decoding="async"
          fetchPriority="high" />
        
      </FadeInReveal>
    </section>);

}