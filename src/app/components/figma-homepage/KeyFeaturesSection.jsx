import { Zap, ShieldCheck, Database, Network } from "lucide-react";
import { FadeInReveal } from "../ui/fade-in-reveal";

const features = [
{
  icon: Zap,
  title: "Real-Time Trade Mirroring",
  description:
  "Master trades replicated to your MT5 account within milliseconds. No manual intervention, no missed entries."
},
{
  icon: ShieldCheck,
  title: "Bank-Grade Encryption",
  description:
  "Broker credentials encrypted at rest with AES-128. Decrypted only inside the trade execution worker — never logged, never displayed."
},
{
  icon: Database,
  title: "24/7 VPS Execution",
  description:
  "Hosted on a dedicated VPS that never sleeps. Trades execute even when your computer is off, and we restart any failed instance automatically."
},
{
  icon: Network,
  title: "Multi-Broker Support",
  description:
  "Works with any MT5-compatible broker — IC Markets, Pepperstone, Exness, FTMO, Admirals, and more. Your broker, your terms."
}];


export function KeyFeaturesSection() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 pt-8 pb-16 font-['DM_Sans',sans-serif] sm:px-6 sm:pt-10 md:pb-20 lg:px-8">
      <FadeInReveal className="mb-12 flex flex-col items-center text-center sm:mb-14">
        <div className="mb-5 inline-flex items-center rounded-full border border-white/5 bg-[#1F2128] px-3 py-1 text-[13px] font-medium text-[#b1b5c3] sm:mb-6">
          Key Features
        </div>
        <h2 className="text-[32px] md:text-[40px] lg:text-[48px] font-bold mb-4 tracking-tight text-white leading-tight">
          Powerful features built for serious<br className="hidden md:block" /> traders
        </h2>
        <p className="text-[#b1b5c3] text-[16px] md:text-[18px] max-w-2xl font-medium">
          Everything you need to copy trade safely and at scale.
        </p>
      </FadeInReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <FadeInReveal
              key={index}
              delay={index * 0.1}
              className="group flex flex-col items-start rounded-3xl border border-white/[0.04] bg-[#18191d] p-8 transition-colors hover:bg-[#1c1d22]">
              
              <div className="mb-6 flex size-[44px] items-center justify-center rounded-xl bg-white/5 text-[#3ee8a4] transition-transform group-hover:scale-105">
                <Icon className="size-[22px] stroke-[2]" />
              </div>
              <h3 className="mb-3 font-['DM_Sans',sans-serif] text-[22px] font-bold leading-[30px] text-white tracking-[-0.01em]">
                {feature.title}
              </h3>
              <p className="font-['DM_Sans',sans-serif] text-[16px] font-normal leading-[24px] text-[#b1b5c3]">
                {feature.description}
              </p>
            </FadeInReveal>);

        })}
      </div>
    </div>);

}