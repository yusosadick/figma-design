import React from 'react';
import { JoinCommunityMapIllustration } from "../../app/components/figma-homepage/JoinCommunityIllustration.jsx";
import { MockChart } from "../../app/components/figma-homepage/MockChart";

import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import svgPaths from "./svg-wibtjy2mps";
import imgEllipse170 from "./4587169e21f53ffc5174791a15bc1dd986aec974.png";
import imgEllipse171 from "./4587169e21f53ffc5174791a15bc1dd986aec974.png";
import imgEllipse172 from "./4587169e21f53ffc5174791a15bc1dd986aec974.png";
import imgEllipse173 from "./4587169e21f53ffc5174791a15bc1dd986aec974.png";
import imgEllipse174 from "./4587169e21f53ffc5174791a15bc1dd986aec974.png";
import imgEllipse175 from "./4587169e21f53ffc5174791a15bc1dd986aec974.png";
import imgEllipse176 from "./6f88c6cfa1e9992cf93e3c637a3ba408296f859d.png";
/* TODO(merge): evaluate remaining icon import */
import imgEditColor1 from "./77400d5337ceb727cc2dd55d16b6f8be9ee9e369.png";
import imgCloud from "./c76bd46a398708fa57c47e1e6f8aaebc76cb03f2.png";
import imgCloud1 from "./eb4b94f2eef82ee543321c82398e58a42263c55e.png";
import imgBody from "./84f3b0ec519ef4020d0f78a65decd005ebd52b03.png";
/* TODO(merge): evaluate remaining icon import */
import imgEditColor3 from "./2f256f6167b9284fdb2cada962e8279f105fdbac.png";
import imgForexCoin from "./f1b207194916c540f3c81554cfde193eb3a73bd4.png";
/* TODO(merge): evaluate remaining icon import */
import imgEditColor4 from "./6f759d9f6ad6e213630c07f31a8d365a04ce80a9.png";
import imgBody1 from "./cd9f6b425e70718bded7fabb0974bcac7be93090.png";
/* TODO(merge): evaluate remaining icon import */
import imgEditColor5 from "./2378f83ea626d73641832cf619380b64edd7761f.png";
import imgFrontBelt from "./3adf7b09e11e05bb87929be73fde6185fad17cab.png";
/* TODO(merge): evaluate remaining icon import */
import imgEditColor6 from "./5270ff5a71756383f2f5489f1c92b72cf524f9fb.png";
import imgBracket from "./6d7824227aad7411b4dae14d74837c54c7245140.png";
/* TODO(merge): evaluate remaining icon import */
import imgEditColor7 from "./94e51510d8e1f95bc27cb474eb707fa47dd0babb.png";
/* TODO(merge): evaluate remaining icon import */
import imgEditColor9 from "./d4944dea8ce7d5500aae5239ea10a6d4fc2859b8.png";
import imgBgArrowUp from "./36d8feda8db77860b7987082f31d8e7a372867db.png";
/* TODO(merge): evaluate remaining icon import */
import imgEditColor11 from "./5b902b7d88006e7a356b96cfcdece048eb5fea9e.png";
import imgForexCoin1 from "./e195f0732665dcdb4a8cc84f173571d9afc52765.png";
/* TODO(merge): evaluate remaining icon import */
import imgEditColor13 from "./3e572981e1c521430d2fc0b654fcd70a5325f9f6.png";
import imgCoins from "./69eb1db4611153472bc007b0363655ac12f0222f.png";
/* TODO(merge): evaluate remaining icon import */
import imgEditColor14 from "./5ca6f3c40b111b7902985ce3185c405ec3072a26.png";
import imgMiningToolsBody from "./9c1f8e4fde3f2d51a5efb9b260d5facbc21a6caf.png";
/* TODO(merge): evaluate remaining icon import */
import imgEditColor15 from "./a0047f7c36b70fb96d97703a4b352cf79e7f2b3b.png";
import imgMiningToolsHead from "./6b1bd293942a14103b24be5fdab6b41bca5fd1fc.png";
/* TODO(merge): evaluate remaining icon import */
import imgEditColor16 from "./4a607f62620a5325762b06ec4920997a37d6e11c.png";
import imgSmallCoins from "./3d18ab2c832e6edae0b7c7c441354d84daf90d0a.png";
/* TODO(merge): evaluate remaining icon import */
import imgEditColor17 from "./f28408ca11aeed0389ff9c3551c79613fded4cd5.png";
import imgLargeCoins from "./fd73fceb2fb1a5142f565de793af4e804e216217.png";
/* TODO(merge): evaluate remaining icon import */
import imgEditColor18 from "./f16957fa90a02fa662ad571a504833c2c0de395d.png";
import imgImg from "./b71f4c36a5364ac4fd9c5e4c467a1629d9ea74ad.png";
import imgImg1 from "./b71f4c36a5364ac4fd9c5e4c467a1629d9ea74ad.png";
import imgImg2 from "./e4db23f3d5c33109dd8edc826d53812379827b19.png";
import imgImg3 from "./56bd67ff535db091d1c453c81ffa7c18068c2585.png";
import imgImg4 from "./dfdfddfbaa1ddf2652d050c389f46efc3137142f.png";
import imgImg5 from "./b2b3c6917fcbf51685da1f9463412568d1e7caaa.png";
import imgImg6 from "./304295217248080f8113452bc2133c51f896981c.png";
import imgImg8 from "./5cfa199b5dc2415e19d40bfaa45e9bfb7e162bc2.png";
import imgImg10 from "./406c3b18be8f9a749c5ca8575d1dd1a0db16b1b1.png";
import { imgEllipse44, imgImg9 } from "./svg-jj61x";

function FooterBrand() {
  return (
    <a
      href="#home"
      className="group flex shrink-0 items-center gap-0"
      aria-label="Millionaire Cap home">
      <img
        src="/logo.webp"
        alt=""
        className="h-9 w-auto max-h-10 shrink-0 object-contain object-left sm:h-10"
        decoding="async"
      />
      <span className="-ml-3 whitespace-nowrap text-[20px] font-bold leading-none tracking-tight text-white sm:-ml-[14px] sm:text-[22px]">
        illionaireCap
      </span>
    </a>);

}

function FooterMainContent() {
  const linkStyle = { fontVariationSettings: "'opsz' 14" };
  const headingStyle = { fontVariationSettings: "'opsz' 14" };

  const footerNavLinkClass =
  "font-['DM_Sans:Regular',sans-serif] rounded-sm py-0.5 text-[15px] leading-[26px] text-[#b1b5c3] transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#43f8d3]";
  const contactLinkClass =
  "font-['DM_Sans:Regular',sans-serif] block rounded-sm text-[15px] leading-7 text-[#b1b5c3] transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#43f8d3]";
  const columnLabelClass =
  "font-['DM_Sans:Bold',sans-serif] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#777e90]";

  const productLinks = [
  "Forex Pairs",
  "Metals",
  "Indices",
  "Master Traders",
  "Copy Trade",
  "MT5 Setup"];

  const serviceLinks = [
  "Markets",
  "Markets",
  "Trading fee",
  "Affiliate Program",
  "Referral Program",
  "API"];


  return (
    <div
      className="absolute left-0 top-0 z-10 box-border flex h-[400px] w-[1920px] max-w-full justify-center px-[255px] pt-14 pb-10"
      data-name="Footer main">
      
      <div className="flex w-full max-w-[1410px] items-start justify-between gap-10 xl:gap-14">
        <div className="w-[360px] shrink-0 space-y-7">
          <FooterBrand />
          <div className="space-y-5">
            <p className="font-['DM_Sans:Bold',sans-serif] text-xl font-semibold text-white" style={headingStyle}>{`Let's talk! 🤙`}</p>
            <div className="flex flex-col gap-2">
              <a href="tel:+989023532926" className={contactLinkClass} style={linkStyle}>
                +98 902 353 2926
              </a>
              <a href="mailto:Sinahosseini379@gmail.com" className={contactLinkClass} style={linkStyle}>
                Sinahosseini379@gmail.com
              </a>
            </div>
            <p
              className="font-['DM_Sans:Regular',sans-serif] text-[14px] leading-relaxed text-[#777e90]"
              style={linkStyle}>
              
              Free for all of the world people.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 gap-10 xl:gap-14">
          <div className="w-[168px] space-y-4">
            <p className={columnLabelClass} style={headingStyle}>
              Products
            </p>
            <nav aria-label="Products" className="flex flex-col gap-1.5">
              {productLinks.map((label) =>
              <a key={label} href="#" className={footerNavLinkClass} style={linkStyle}>
                  {label}
                </a>
              )}
            </nav>
          </div>
          <div className="w-[168px] space-y-4">
            <p className={columnLabelClass} style={headingStyle}>
              Services
            </p>
            <nav aria-label="Services" className="flex flex-col gap-1.5">
              {serviceLinks.map((label) =>
              <a key={label} href="#" className={footerNavLinkClass} style={linkStyle}>
                  {label}
                </a>
              )}
            </nav>
          </div>
        </div>

        <div className="w-[380px] shrink-0 space-y-5 xl:w-[400px]">
          <div className="space-y-3">
            <p className="font-['DM_Sans:Bold',sans-serif] text-[28px] font-bold leading-snug tracking-[-0.02em] text-white" style={headingStyle}>
              Newsletter
            </p>
            <p
              className="max-w-[340px] font-['DM_Sans:Regular',sans-serif] text-[15px] leading-relaxed text-[#b1b5c3]"
              style={linkStyle}>
              
              Subscribe for product updates, market insights, and curated resources — no clutter.
            </p>
          </div>
          <form
            className="relative"
            onSubmit={(e) => {
              e.preventDefault();
            }}>
            
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <div className="flex h-12 items-center gap-2 rounded-full border border-[#23262f] bg-[#141416] pl-5 pr-1.5 shadow-[0_1px_0_0_rgba(255,255,255,0.04)] transition-colors duration-200 focus-within:border-[#43f8d3]/55 focus-within:shadow-[0_0_0_3px_rgba(67,248,211,0.15)]">
              <input
                id="footer-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                className="min-w-0 flex-1 bg-transparent font-['DM_Sans:Regular',sans-serif] text-[14px] text-white placeholder:text-[#777e90] focus:outline-none"
                style={linkStyle} />
              
              <button
                type="submit"
                className="font-['DM_Sans:Bold',sans-serif] shrink-0 rounded-full bg-[image:var(--gradient-mint-lavender)] px-6 py-2.5 text-[14px] font-bold text-white transition-colors duration-200 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#43f8d3]"
                style={headingStyle}>
                
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>);

}

function MediaContainer() {
  return (
    <div className="bg-[#3c404b] h-[260px] relative rounded-[16px] shrink-0 w-[320px]" data-name="media container">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#e5e5e5] content-stretch flex items-center justify-center left-1/2 overflow-clip rounded-[256px] shadow-[0px_10.667px_21.333px_-8px_rgba(15,15,15,0.2)] size-[48px] top-1/2" data-name="circle-button">
        <div className="overflow-clip relative shrink-0 size-[21.333px]" data-name="icons/Play/Filled">
          <div className="absolute inset-[5.75%_8.33%_5.75%_15.42%]" data-name="Shape">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.267 18.8788">
              <path d={svgPaths.p32435600} fill="var(--fill-0, #777E90)" id="Shape" />
            </svg>
          </div>
        </div>
      </div>
    </div>);

}

function Frame46() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <div className="bg-[image:var(--gradient-mint-lavender)] content-stretch flex items-center justify-center px-[12px] py-[4px] relative rounded-[4px] shrink-0" data-name="Label">
        <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[12px] text-white tracking-[1.2px] uppercase whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>{`learn & earn`}</p>
      </div>
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[32px] min-w-full relative shrink-0 text-[24px] text-white w-[min-content]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Master forex copy-trading with our curated playbook
      </p>
      <p className="capitalize font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-full relative shrink-0 text-[#b1b5c3] text-[16px] w-[min-content]" style={{ fontVariationSettings: "'opsz' 14" }}>{`Lorem ipsum dolor sit amet, consectetur adipiscing elit. `}</p>
    </div>);

}

function TitleLable() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="title - lable">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[40px] relative size-full">
          <Frame46 />
        </div>
      </div>
    </div>);

}

function BlogPost() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0 w-[658px]" data-name="Blog Post">
      <MediaContainer />
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <TitleLable />
      </div>
    </div>);

}

function MediaContainer1() {
  return (
    <div className="bg-[#3c404b] h-[260px] relative rounded-[16px] shrink-0 w-[320px]" data-name="media container">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#e5e5e5] content-stretch flex items-center justify-center left-1/2 overflow-clip rounded-[256px] shadow-[0px_10.667px_21.333px_-8px_rgba(15,15,15,0.2)] size-[48px] top-1/2" data-name="circle-button">
        <div className="overflow-clip relative shrink-0 size-[21.333px]" data-name="icons/Play/Filled">
          <div className="absolute inset-[5.75%_8.33%_5.75%_15.42%]" data-name="Shape">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.267 18.8788">
              <path d={svgPaths.p32435600} fill="var(--fill-0, #777E90)" id="Shape" />
            </svg>
          </div>
        </div>
      </div>
    </div>);

}

function Frame47() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <div className="bg-[image:var(--gradient-mint-lavender)] content-stretch flex items-center justify-center px-[12px] py-[4px] relative rounded-[4px] shrink-0" data-name="Label">
        <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[12px] text-white tracking-[1.2px] uppercase whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>{`learn & earn`}</p>
      </div>
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[32px] min-w-full relative shrink-0 text-[24px] text-white w-[min-content]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Master forex copy-trading with our curated playbook
      </p>
      <p className="capitalize font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-full relative shrink-0 text-[#b1b5c3] text-[16px] w-[min-content]" style={{ fontVariationSettings: "'opsz' 14" }}>{`Lorem ipsum dolor sit amet, consectetur adipiscing elit. `}</p>
    </div>);

}

function TitleLable1() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="title - lable">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[40px] relative size-full">
          <Frame47 />
        </div>
      </div>
    </div>);

}

function BlogPost1() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0 w-[658px]" data-name="Blog Post">
      <MediaContainer1 />
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <TitleLable1 />
      </div>
    </div>);

}

function MediaContainer2() {
  return (
    <div className="bg-[#3c404b] h-[260px] relative rounded-[16px] shrink-0 w-[320px]" data-name="media container">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#e5e5e5] content-stretch flex items-center justify-center left-1/2 overflow-clip rounded-[256px] shadow-[0px_10.667px_21.333px_-8px_rgba(15,15,15,0.2)] size-[48px] top-1/2" data-name="circle-button">
        <div className="overflow-clip relative shrink-0 size-[21.333px]" data-name="icons/Play/Filled">
          <div className="absolute inset-[5.75%_8.33%_5.75%_15.42%]" data-name="Shape">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.267 18.8788">
              <path d={svgPaths.p32435600} fill="var(--fill-0, #777E90)" id="Shape" />
            </svg>
          </div>
        </div>
      </div>
    </div>);

}

function Frame48() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <div className="bg-[image:var(--gradient-mint-lavender)] content-stretch flex items-center justify-center px-[12px] py-[4px] relative rounded-[4px] shrink-0" data-name="Label">
        <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[12px] text-white tracking-[1.2px] uppercase whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>{`learn & earn`}</p>
      </div>
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[32px] min-w-full relative shrink-0 text-[24px] text-white w-[min-content]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Master forex copy-trading with our curated playbook
      </p>
      <p className="capitalize font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] min-w-full relative shrink-0 text-[#b1b5c3] text-[16px] w-[min-content]" style={{ fontVariationSettings: "'opsz' 14" }}>{`Lorem ipsum dolor sit amet, consectetur adipiscing elit. `}</p>
    </div>);

}

function TitleLable2() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="title - lable">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[40px] relative size-full">
          <Frame48 />
        </div>
      </div>
    </div>);

}

function BlogPost2() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0 w-[658px]" data-name="Blog Post">
      <MediaContainer2 />
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <TitleLable2 />
      </div>
    </div>);

}

function SmallPost() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[40px] items-start left-[750px] top-[196px] w-[658px]" data-name="Small Post">
      <BlogPost />
      <BlogPost1 />
      <BlogPost2 />
    </div>);

}

function MediaContainer3() {
  return <div className="bg-[#3c404b] h-[600px] relative rounded-[16px] shrink-0 w-[690px]" data-name="media container" />;
}

function Text1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-name="Text">
      <div className="bg-[image:var(--gradient-mint-lavender)] content-stretch flex items-center justify-center px-[12px] py-[4px] relative rounded-[4px] shrink-0" data-name="Label">
        <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[12px] text-white tracking-[1.2px] uppercase whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>{`learn & earn`}</p>
      </div>
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[40px] min-w-full relative shrink-0 text-[32px] text-white tracking-[-0.32px] w-[min-content]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Master forex copy-trading with our curated playbook
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[28px] min-w-full relative shrink-0 text-[#b1b5c3] text-[18px] w-[min-content]" style={{ fontVariationSettings: "'opsz' 14" }}>{`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Facilisi id vestibulum sem `}</p>
    </div>);

}

function Button() {
  return (
    <div className="content-stretch flex items-center justify-center px-[16px] py-[12px] relative rounded-[90px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e6e8ec] border-solid inset-0 pointer-events-none rounded-[90px]" />
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[14px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Learn more
      </p>
    </div>);

}

function Text() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-name="Text">
      <Text1 />
      <Button />
    </div>);

}

function BigPost() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[40px] items-start left-0 top-[196px]" data-name="Big Post">
      <MediaContainer3 />
      <Text />
    </div>);

}

function BLog() {
  return (
    <div className="absolute contents left-0 top-[196px]" data-name="BLog">
      <SmallPost />
      <BigPost />
    </div>);

}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-name="Heading">
      <div className="inline-flex items-center rounded-full border border-white/5 bg-[#1F2128] px-[12px] py-[4px] text-[13px] font-medium text-[#b1b5c3] w-fit">
        Knowledge Base
      </div>
      <p className="capitalize font-['DM_Sans:Bold',sans-serif] font-bold leading-[56px] relative shrink-0 text-[48px] text-white tracking-[-0.96px] w-[544px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Learn And Earn
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[28px] relative shrink-0 text-[#b1b5c3] text-[20px] tracking-[-0.2px] w-[544px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Stacks is a production-ready library of stackable
        <br aria-hidden="true" />
        content blocks built in React Native.
      </p>
    </div>);

}

function Button1() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[16px] relative rounded-[90px] shrink-0 w-[185px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e6e8ec] border-solid inset-0 pointer-events-none rounded-[90px]" />
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[16px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        See all article
      </p>
    </div>);

}

function Heading1() {
  return (
    <div className="absolute content-stretch flex items-end justify-between left-0 top-0 w-[1410px]" data-name="Heading">
      <Heading2 />
      <Button1 />
    </div>);

}

export function LearnEarn() {
  return (
    <div className="relative mx-auto h-[1080px] max-w-full overflow-clip top-0 w-[1410px]" data-name="LEARN & EARN">
      <BLog />
      <Heading1 />
    </div>);

}

function Frame45() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center text-center relative shrink-0">
      <div className="inline-flex items-center rounded-full border border-white/5 bg-[#1F2128] px-[12px] py-[4px] text-[13px] font-medium text-[#b1b5c3] w-fit">
        Community
      </div>
      <p className="capitalize font-['DM_Sans:Bold',sans-serif] font-bold leading-[56px] relative shrink-0 text-[48px] text-white tracking-[-0.96px] w-[515px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Join our trading global community
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[28px] relative shrink-0 text-[#b1b5c3] text-[20px] tracking-[-0.2px] w-[495px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Thousands of MT5 traders across 60+ countries mirror verified master strategies on Millionaire Cap — copying every entry, exit, and risk parameter automatically.
      </p>
    </div>);

}

function Button2() {
  return (
    <div className="bg-[image:var(--gradient-mint-lavender)] content-stretch flex items-center justify-center px-[24px] py-[16px] relative rounded-[90px] shrink-0 w-[185px]" data-name="button">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[16px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Join now
      </p>
    </div>);

}

function Content() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[48px] items-center left-[1065px] top-[133px]" data-name="Content">
      <Frame45 />
      <Button2 />
    </div>);

}

export function JoinUs() {
  /** Illustration artboard 578×528; scale down with uniform scale to fill slot without clipping */
  const slotW = 600;
  const slotH = 484;
  const artW = 578;
  const artH = 528;
  const mapScale = Math.min(slotW / artW, slotH / artH);

  return (
    <div className="relative top-0 left-0 h-[596px] w-[1920px] max-w-full overflow-clip bg-[#18191d]" data-name="JOIN US">
      <div
        className="absolute flex items-center justify-center left-[358px] top-[82px] h-[484px] w-[600px]"
        data-name="IMG 2 2"
      >
        {/* Vector illustration — slot enlarged inside fixed 596px section (does not change section height) */}
        <div
          className="pointer-events-none origin-center"
          style={{
            transform: `scale(${mapScale})`,
          }}
          aria-hidden
        >
          <JoinCommunityMapIllustration />
        </div>
      </div>
      <Content />
    </div>);

}

function Img1() {
  return (
    <div className="absolute h-[433.011px] left-[744px] top-[75px] w-[666px]" data-name="IMG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 666 433.011">
        <g id="IMG">
          <path d={svgPaths.p20147b00} fill="var(--fill-0, #23262F)" id="Vector" />
          <path d={svgPaths.p23606c00} fill="var(--fill-0, #23262F)" id="Vector_2" />
          <path d={svgPaths.p2c35e580} fill="var(--fill-0, #23262F)" id="Vector_3" />
          <path d={svgPaths.p2f649600} fill="var(--fill-0, #23262F)" id="Vector_4" />
          <path d={svgPaths.p34e8fc80} fill="var(--fill-0, #23262F)" id="Vector_5" />
          <path d={svgPaths.p9af2d40} fill="var(--fill-0, #23262F)" id="Vector_6" />
          <path d={svgPaths.p1e315c80} fill="var(--fill-0, #23262F)" id="Vector_7" />
          <path d={svgPaths.p36a71c00} fill="var(--fill-0, #23262F)" id="Vector_8" />
          <path d={svgPaths.pcb06f0} fill="var(--fill-0, #23262F)" id="Vector_9" />
          <path d={svgPaths.p26e7e380} fill="var(--fill-0, #23262F)" id="Vector_10" />
          <path d={svgPaths.p28c29900} fill="var(--fill-0, #23262F)" id="Vector_11" />
          <path d={svgPaths.pe0ffb00} fill="var(--fill-0, #23262F)" id="Vector_12" />
          <path d={svgPaths.p39f9fa00} fill="var(--fill-0, #23262F)" id="Vector_13" />
          <path d={svgPaths.p26a06300} fill="var(--fill-0, #23262F)" id="Vector_14" />
          <path d={svgPaths.p23282500} fill="var(--fill-0, #23262F)" id="Vector_15" />
          <path d={svgPaths.p3c19b600} fill="var(--fill-0, #23262F)" id="Vector_16" />
          <path d={svgPaths.p312dec00} fill="var(--fill-0, #23262F)" id="Vector_17" />
          <path d={svgPaths.p26da1e00} fill="var(--fill-0, #23262F)" id="Vector_18" />
          <path d={svgPaths.pb420280} fill="var(--fill-0, #23262F)" id="Vector_19" />
          <path d={svgPaths.p35222400} fill="var(--fill-0, #23262F)" id="Vector_20" />
          <path d={svgPaths.p38979400} fill="var(--fill-0, #23262F)" id="Vector_21" />
          <path d={svgPaths.p2791acb0} fill="var(--fill-0, #23262F)" id="Vector_22" />
          <path d={svgPaths.p1ecb9300} fill="var(--fill-0, #23262F)" id="Vector_23" />
          <path d={svgPaths.p37cf2980} fill="var(--fill-0, #23262F)" id="Vector_24" />
          <path d={svgPaths.p2e25a00} fill="var(--fill-0, #23262F)" id="Vector_25" />
          <path d={svgPaths.p1142b700} fill="var(--fill-0, #23262F)" id="Vector_26" />
          <path d={svgPaths.p23173f00} fill="var(--fill-0, #23262F)" id="Vector_27" />
          <path d={svgPaths.p1edfa000} fill="var(--fill-0, #23262F)" id="Vector_28" />
          <path d={svgPaths.p29132100} fill="var(--fill-0, #23262F)" id="Vector_29" />
          <path d={svgPaths.p36f2cd20} fill="var(--fill-0, #23262F)" id="Vector_30" />
          <path d={svgPaths.p1d4ffa80} fill="var(--fill-0, #23262F)" id="Vector_31" />
          <path d={svgPaths.pf385c00} fill="var(--fill-0, #23262F)" id="Vector_32" />
          <path d={svgPaths.pb49480} fill="var(--fill-0, #23262F)" id="Vector_33" />
          <path d={svgPaths.p34201e00} fill="var(--fill-0, #23262F)" id="Vector_34" />
          <path d={svgPaths.p108c2380} fill="var(--fill-0, #23262F)" id="Vector_35" />
          <path d={svgPaths.p52b7980} fill="var(--fill-0, #23262F)" id="Vector_36" />
          <path d={svgPaths.p17ebf000} fill="var(--fill-0, #23262F)" id="Vector_37" />
          <path d={svgPaths.p6cf4540} fill="var(--fill-0, #23262F)" id="Vector_38" />
          <path d={svgPaths.pc2a7600} fill="var(--fill-0, #23262F)" id="Vector_39" />
          <path d={svgPaths.p1590380} fill="var(--fill-0, #23262F)" id="Vector_40" />
          <path d={svgPaths.p118bdb80} fill="var(--fill-0, #23262F)" id="Vector_41" />
          <path d={svgPaths.p35dc0c80} fill="var(--fill-0, #23262F)" id="Vector_42" />
          <path d={svgPaths.p1a34000} fill="var(--fill-0, #23262F)" id="Vector_43" />
          <path d={svgPaths.p1db8be80} fill="var(--fill-0, #23262F)" id="Vector_44" />
          <path d={svgPaths.p193b1500} fill="var(--fill-0, #23262F)" id="Vector_45" />
          <path d={svgPaths.p12b81e00} fill="var(--fill-0, #23262F)" id="Vector_46" />
          <path d={svgPaths.p34125b00} fill="var(--fill-0, #23262F)" id="Vector_47" />
        </g>
      </svg>
    </div>);

}

function Group28() {
  return (
    <div className="absolute contents left-[824px] top-[219px]">
      <div className="absolute h-[65.273px] left-[824px] top-[219px] w-[56px]" data-name="Union">
        <div className="absolute inset-[-22.98%_-44.64%_-53.62%_-44.64%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 106 115.273">
            <g filter="url(#filter0_d_1_7879)" id="Union">
              <path d={svgPaths.p15dc7c80} fill="var(--fill-0, white)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="115.273" id="filter0_d_1_7879" width="106" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="10" />
                <feGaussianBlur stdDeviation="12.5" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.278568 0 0 0 0 0.360914 0 0 0 0 0.520761 0 0 0 0.1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_7879" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_7879" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute left-[827.32px] size-[48px] top-[222.32px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="48" src={imgEllipse170} width="48" />
      </div>
    </div>);

}

function Group27() {
  return (
    <div className="absolute contents left-[954px] top-[101px]">
      <div className="absolute h-[64.273px] left-[954px] top-[101px] w-[56px]" data-name="Union">
        <div className="absolute inset-[-23.34%_-44.64%_-54.45%_-44.64%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 106 114.273">
            <g filter="url(#filter0_d_1_7905)" id="Union">
              <path d={svgPaths.p23fb8700} fill="var(--fill-0, white)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="114.273" id="filter0_d_1_7905" width="106" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="10" />
                <feGaussianBlur stdDeviation="12.5" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.278568 0 0 0 0 0.360914 0 0 0 0 0.520761 0 0 0 0.1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_7905" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_7905" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute left-[957.32px] size-[48px] top-[104.32px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="48" src={imgEllipse171} width="48" />
      </div>
    </div>);

}

function Group29() {
  return (
    <div className="absolute contents left-[1222px] top-[284px]">
      <div className="absolute h-[65.273px] left-[1222px] top-[284px] w-[56px]" data-name="Union">
        <div className="absolute inset-[-22.98%_-44.64%_-53.62%_-44.64%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 106 115.273">
            <g filter="url(#filter0_d_1_4512)" id="Union">
              <path d={svgPaths.p15dc7c80} fill="var(--fill-0, white)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="115.273" id="filter0_d_1_4512" width="106" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="10" />
                <feGaussianBlur stdDeviation="12.5" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.278568 0 0 0 0 0.360914 0 0 0 0 0.520761 0 0 0 0.1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_4512" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_4512" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute left-[1225.32px] size-[48px] top-[287.32px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="48" src={imgEllipse172} width="48" />
      </div>
    </div>);

}

function Group30() {
  return (
    <div className="absolute contents left-[920px] top-[362px]">
      <div className="absolute h-[65.273px] left-[920px] top-[362px] w-[56px]" data-name="Union">
        <div className="absolute inset-[-26.04%_-48.21%_-59.75%_-48.21%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 110 121.274">
            <g filter="url(#filter0_d_1_7917)" id="Union">
              <mask fill="black" height="72" id="path-1-outside-1_1_7917" maskUnits="userSpaceOnUse" width="60" x="25" y="15">
                <rect fill="white" height="72" width="60" x="25" y="15" />
                <path d={svgPaths.p2bdd7900} />
              </mask>
              <path d={svgPaths.p2bdd7900} fill="var(--fill-0, white)" />
              <path d={svgPaths.p216b0d80} fill="var(--stroke-0, #3772FF)" mask="url(#path-1-outside-1_1_7917)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="121.274" id="filter0_d_1_7917" width="110" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="10" />
                <feGaussianBlur stdDeviation="12.5" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.278568 0 0 0 0 0.360914 0 0 0 0 0.520761 0 0 0 0.1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_7917" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_7917" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute left-[923.32px] size-[48px] top-[365.32px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="48" src={imgEllipse173} width="48" />
      </div>
    </div>);

}

function Group31() {
  return (
    <div className="absolute contents left-[1256px] top-[165px]">
      <div className="absolute h-[64.273px] left-[1256px] top-[165px] w-[56px]" data-name="Union">
        <div className="absolute inset-[-23.34%_-44.64%_-54.45%_-44.64%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 106 114.273">
            <g filter="url(#filter0_d_1_4563)" id="Union">
              <path d={svgPaths.p28d8800} fill="var(--fill-0, white)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="114.273" id="filter0_d_1_4563" width="106" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="10" />
                <feGaussianBlur stdDeviation="12.5" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.278568 0 0 0 0 0.360914 0 0 0 0 0.520761 0 0 0 0.1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_4563" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_4563" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute left-[1259.32px] size-[48px] top-[168.32px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="48" src={imgEllipse174} width="48" />
      </div>
    </div>);

}

function Group32() {
  return (
    <div className="absolute contents left-[1053px] top-[270px]">
      <div className="absolute h-[65.273px] left-[1053px] top-[270px] w-[56px]" data-name="Union">
        <div className="absolute inset-[-22.98%_-44.64%_-53.62%_-44.64%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 106 115.273">
            <g filter="url(#filter0_d_1_4512)" id="Union">
              <path d={svgPaths.p15dc7c80} fill="var(--fill-0, white)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="115.273" id="filter0_d_1_4512" width="106" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="10" />
                <feGaussianBlur stdDeviation="12.5" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.278568 0 0 0 0 0.360914 0 0 0 0 0.520761 0 0 0 0.1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_4512" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_4512" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute left-[1056.32px] size-[48px] top-[273.32px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="48" src={imgEllipse175} width="48" />
      </div>
    </div>);

}

function Graphic() {
  return (
    <div className="absolute contents left-[824px] top-[101px]" data-name="Graphic">
      <Group28 />
      <Group27 />
      <Group29 />
      <Group30 />
      <Group31 />
      <Group32 />
    </div>);

}

function Img() {
  return (
    <div className="absolute contents left-[744px] top-[75px]" data-name="IMG">
      <Img1 />
      <Graphic />
    </div>);

}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center p-[8px] relative shrink-0 text-center" data-name="Heading">
      <div className="inline-flex items-center rounded-full border border-white/5 bg-[#1F2128] px-[12px] py-[4px] text-[13px] font-medium text-[#b1b5c3] w-fit">
        Testimonials
      </div>
      <p className="capitalize font-['DM_Sans:Bold',sans-serif] font-bold leading-[56px] relative shrink-0 text-[48px] text-white tracking-[-0.96px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        What our Customers say
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[28px] relative shrink-0 text-[#b1b5c3] text-[20px] tracking-[-0.2px] w-[448px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Our customers from all over the world share their lovely words about us.
      </p>
    </div>);

}

function Frame39() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 text-white w-full">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[24px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        “Copy-trading forex has never been this clear.”
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[28px] min-w-full relative shrink-0 text-[20px] tracking-[-0.2px] w-[min-content]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mi non viverra eros purus. Turpis ac scelerisque blandit mauris ut senectus nibh. Pretium cras sit non at amet velit id in.
      </p>
    </div>);

}

function Frame40() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 whitespace-nowrap">
      <p className="capitalize font-['DM_Sans:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[20px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
        Michael Torres
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#b1b5c3] text-[14px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        CEO of Startup
      </p>
    </div>);

}

function Frame41() {
  return (
    <div className="content-stretch flex gap-[20px] items-center relative shrink-0">
      <div className="relative shrink-0 size-[60px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="60" src={imgEllipse176} width="60" />
      </div>
      <Frame40 />
    </div>);

}

function Group2() {
  return (
    <div className="h-[40.1px] relative shrink-0 w-[35.282px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35.2821 40.1">
        <g id="Group 1">
          <path d={svgPaths.p356f9300} fill="var(--fill-0, #B1B5C3)" id="Vector" />
          <path d={svgPaths.p3a4a1180} fill="var(--fill-0, #B1B5C3)" id="Vector_2" />
        </g>
      </svg>
    </div>);

}

function Frame44() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame41 />
      <Group2 />
    </div>);

}

function Review1() {
  return (
    <div className="bg-[#222630] content-stretch drop-shadow-[0px_64px_32px_rgba(15,15,15,0.1)] flex flex-col gap-[40px] items-start p-[48px] relative rounded-[12px] shrink-0 w-[690px]" data-name="Review">
      <Frame39 />
      <Frame44 />
    </div>);

}

function ArrowRight() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="arrow-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="arrow-right">
          <path d="M5 12H19" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M12 5L19 12L12 19" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>);

}

function Frame43() {
  return (
    <div className="content-stretch flex items-start p-[8px] relative rounded-[20px]">
      <div aria-hidden="true" className="absolute border border-[#e6e8ec] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <ArrowRight />
    </div>);

}

function ArrowRight1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="arrow-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="arrow-right">
          <path d="M5 12H19" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M12 5L19 12L12 19" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>);

}

function Frame42() {
  return (
    <div className="content-stretch flex items-start p-[8px] relative rounded-[20px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#e6e8ec] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <ArrowRight1 />
    </div>);

}

function Navigation() {
  return (
    <div className="content-stretch flex gap-[40px] items-center relative shrink-0" data-name="Navigation">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-180">
          <Frame43 />
        </div>
      </div>
      <p className="capitalize font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[16px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        2/6
      </p>
      <Frame42 />
    </div>);

}

function Review() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-center relative shrink-0" data-name="Review">
      <Review1 />
      <Navigation />
    </div>);

}

function Text2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[40px] items-center left-0 top-0" data-name="Text">
      <Heading3 />
      <Review />
    </div>);

}

export function Testimonials() {
  return (
    <div className="relative mx-auto h-[688px] max-w-full overflow-clip top-0 w-[1410px]" data-name="TESTIMONIALS">
      <Img />
      <Text2 />
    </div>);

}

function Img2() {
  return (
    <div className="absolute inset-[40.88%_11.91%_-14.46%_18.23%] scale-125 origin-top" data-name="IMG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1341.25 394.408">
        <g id="IMG">
          <path clipRule="evenodd" d={svgPaths.p1a227200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p31396f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2" />
          <path clipRule="evenodd" d={svgPaths.p10770400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3" />
          <path clipRule="evenodd" d={svgPaths.p30b75b40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_4" />
          <path clipRule="evenodd" d={svgPaths.p109b6b60} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_5" />
          <path clipRule="evenodd" d={svgPaths.p1fd41000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_6" />
          <path clipRule="evenodd" d={svgPaths.p15b0b700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_7" />
          <path clipRule="evenodd" d={svgPaths.p1f33fd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_8" />
          <path clipRule="evenodd" d={svgPaths.p2282e300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_9" />
          <path clipRule="evenodd" d={svgPaths.p8a27500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_10" />
          <path clipRule="evenodd" d={svgPaths.p38611200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_11" />
          <path clipRule="evenodd" d={svgPaths.p38674780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_12" />
          <path clipRule="evenodd" d={svgPaths.p18130600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_13" />
          <path clipRule="evenodd" d={svgPaths.p17577700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_14" />
          <path clipRule="evenodd" d={svgPaths.pb3f4c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_15" />
          <path clipRule="evenodd" d={svgPaths.p165e2e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_16" />
          <path clipRule="evenodd" d={svgPaths.p32d3def0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_17" />
          <path clipRule="evenodd" d={svgPaths.p1163a3c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_18" />
          <path clipRule="evenodd" d={svgPaths.p14856880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_19" />
          <path clipRule="evenodd" d={svgPaths.p1e28ea80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_20" />
          <path clipRule="evenodd" d={svgPaths.p1e942d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_21" />
          <path clipRule="evenodd" d={svgPaths.p4484c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_22" />
          <path clipRule="evenodd" d={svgPaths.p26bf5d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_23" />
          <path clipRule="evenodd" d={svgPaths.pcfa4a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_24" />
          <path clipRule="evenodd" d={svgPaths.p1ae68c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_25" />
          <path clipRule="evenodd" d={svgPaths.p3113a820} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_26" />
          <path clipRule="evenodd" d={svgPaths.p3e37900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_27" />
          <path clipRule="evenodd" d={svgPaths.p278c0780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_28" />
          <path clipRule="evenodd" d={svgPaths.p1e1b3a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_29" />
          <path clipRule="evenodd" d={svgPaths.p3e5cda80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_30" />
          <path clipRule="evenodd" d={svgPaths.pd1ed300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_31" />
          <path clipRule="evenodd" d={svgPaths.p2636f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_32" />
          <path clipRule="evenodd" d={svgPaths.p29a72700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_33" />
          <path clipRule="evenodd" d={svgPaths.p1f6c5580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_34" />
          <path clipRule="evenodd" d={svgPaths.p13c6700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_35" />
          <path clipRule="evenodd" d={svgPaths.p7a65600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_36" />
          <path clipRule="evenodd" d={svgPaths.p1e8a8400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_37" />
          <path clipRule="evenodd" d={svgPaths.p1ad17cf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_38" />
          <path clipRule="evenodd" d={svgPaths.p30cfcf00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_39" />
          <path clipRule="evenodd" d={svgPaths.p33724d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_40" />
          <path clipRule="evenodd" d={svgPaths.p3d494a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_41" />
          <path clipRule="evenodd" d={svgPaths.p2f33eec0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_42" />
          <path clipRule="evenodd" d={svgPaths.pc284770} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_43" />
          <path clipRule="evenodd" d={svgPaths.p1d56d900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_44" />
          <path clipRule="evenodd" d={svgPaths.p600de00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_45" />
          <path clipRule="evenodd" d={svgPaths.p21f50f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_46" />
          <path clipRule="evenodd" d={svgPaths.p30581700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_47" />
          <path clipRule="evenodd" d={svgPaths.p2c45b8c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_48" />
          <path clipRule="evenodd" d={svgPaths.p15d43d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_49" />
          <path clipRule="evenodd" d={svgPaths.p2f34f380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_50" />
          <path clipRule="evenodd" d={svgPaths.p13ef8580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_51" />
          <path clipRule="evenodd" d={svgPaths.p2c605ef0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_52" />
          <path clipRule="evenodd" d={svgPaths.p88b46f2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_53" />
          <path clipRule="evenodd" d={svgPaths.p3362e580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_54" />
          <path clipRule="evenodd" d={svgPaths.p2905ac00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_55" />
          <path clipRule="evenodd" d={svgPaths.p103c5f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_56" />
          <path clipRule="evenodd" d={svgPaths.p13f493f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_57" />
          <path clipRule="evenodd" d={svgPaths.p20914e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_58" />
          <path clipRule="evenodd" d={svgPaths.p12ee0780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_59" />
          <path clipRule="evenodd" d={svgPaths.pe23ab80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_60" />
          <path clipRule="evenodd" d={svgPaths.p1cdadb80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_61" />
          <path clipRule="evenodd" d={svgPaths.p38df9c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_62" />
          <path clipRule="evenodd" d={svgPaths.p257b7980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_63" />
          <path clipRule="evenodd" d={svgPaths.p38454e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_64" />
          <path clipRule="evenodd" d={svgPaths.p5a7f600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_65" />
          <path clipRule="evenodd" d={svgPaths.pf96a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_66" />
          <path clipRule="evenodd" d={svgPaths.p2f5ea770} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_67" />
          <path clipRule="evenodd" d={svgPaths.p26ebc200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_68" />
          <path clipRule="evenodd" d={svgPaths.p3774c300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_69" />
          <path clipRule="evenodd" d={svgPaths.p1a786e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_70" />
          <path clipRule="evenodd" d={svgPaths.p27b928f2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_71" />
          <path clipRule="evenodd" d={svgPaths.pbc91a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_72" />
          <path clipRule="evenodd" d={svgPaths.p35ff0bc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_73" />
          <path clipRule="evenodd" d={svgPaths.p229ceb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_74" />
          <path clipRule="evenodd" d={svgPaths.p375f2200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_75" />
          <path clipRule="evenodd" d={svgPaths.p3bb9f200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_76" />
          <path clipRule="evenodd" d={svgPaths.p1fb13100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_77" />
          <path clipRule="evenodd" d={svgPaths.p31a7f70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_78" />
          <path clipRule="evenodd" d={svgPaths.p8aaf100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_79" />
          <path clipRule="evenodd" d={svgPaths.p6cf1600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_80" />
          <path clipRule="evenodd" d={svgPaths.p34658000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_81" />
          <path clipRule="evenodd" d={svgPaths.p37ef8100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_82" />
          <path clipRule="evenodd" d={svgPaths.p259955c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_83" />
          <path clipRule="evenodd" d={svgPaths.p1dac8800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_84" />
          <path clipRule="evenodd" d={svgPaths.p3579b220} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_85" />
          <path clipRule="evenodd" d={svgPaths.p3714eb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_86" />
          <path clipRule="evenodd" d={svgPaths.p13c83000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_87" />
          <path clipRule="evenodd" d={svgPaths.p1e5d0880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_88" />
          <path clipRule="evenodd" d={svgPaths.p343f2280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_89" />
          <path clipRule="evenodd" d={svgPaths.p18ed4b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_90" />
          <path clipRule="evenodd" d={svgPaths.p14fc8700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_91" />
          <path clipRule="evenodd" d={svgPaths.p633d180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_92" />
          <path clipRule="evenodd" d={svgPaths.pb241d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_93" />
          <path clipRule="evenodd" d={svgPaths.p1df2b480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_94" />
          <path clipRule="evenodd" d={svgPaths.p1b36e5f2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_95" />
          <path clipRule="evenodd" d={svgPaths.pe4dbe80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_96" />
          <path clipRule="evenodd" d={svgPaths.p3c150f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_97" />
          <path clipRule="evenodd" d={svgPaths.p18890600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_98" />
          <path clipRule="evenodd" d={svgPaths.p18b7db00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_99" />
          <path clipRule="evenodd" d={svgPaths.p19d42400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_100" />
          <path clipRule="evenodd" d={svgPaths.p3e2e2e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_101" />
          <path clipRule="evenodd" d={svgPaths.p236bc700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_102" />
          <path clipRule="evenodd" d={svgPaths.pdd72080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_103" />
          <path clipRule="evenodd" d={svgPaths.p2e4f4800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_104" />
          <path clipRule="evenodd" d={svgPaths.p3806c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_105" />
          <path clipRule="evenodd" d={svgPaths.p3598c800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_106" />
          <path clipRule="evenodd" d={svgPaths.pfc1f500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_107" />
          <path clipRule="evenodd" d={svgPaths.p113ce800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_108" />
          <path clipRule="evenodd" d={svgPaths.p1860d8f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_109" />
          <path clipRule="evenodd" d={svgPaths.p8ff5000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_110" />
          <path clipRule="evenodd" d={svgPaths.p1456d200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_111" />
          <path clipRule="evenodd" d={svgPaths.p1bbc7500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_112" />
          <path clipRule="evenodd" d={svgPaths.p2b2ceb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_113" />
          <path clipRule="evenodd" d={svgPaths.p34b9ef80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_114" />
          <path clipRule="evenodd" d={svgPaths.p6b3dd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_115" />
          <path clipRule="evenodd" d={svgPaths.p12350c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_116" />
          <path clipRule="evenodd" d={svgPaths.p174ee440} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_117" />
          <path clipRule="evenodd" d={svgPaths.p1bcab00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_118" />
          <path clipRule="evenodd" d={svgPaths.p24c70f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_119" />
          <path clipRule="evenodd" d={svgPaths.p3110e700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_120" />
          <path clipRule="evenodd" d={svgPaths.p19db8900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_121" />
          <path clipRule="evenodd" d={svgPaths.p123c89f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_122" />
          <path clipRule="evenodd" d={svgPaths.p39d89b40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_123" />
          <path clipRule="evenodd" d={svgPaths.p1d262c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_124" />
          <path clipRule="evenodd" d={svgPaths.pea74100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_125" />
          <path clipRule="evenodd" d={svgPaths.p123ee500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_126" />
          <path clipRule="evenodd" d={svgPaths.p102ae80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_127" />
          <path clipRule="evenodd" d={svgPaths.p33888800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_128" />
          <path clipRule="evenodd" d={svgPaths.p1b941600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_129" />
          <path clipRule="evenodd" d={svgPaths.p2f090a40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_130" />
          <path clipRule="evenodd" d={svgPaths.pbffea80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_131" />
          <path clipRule="evenodd" d={svgPaths.p2a60a280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_132" />
          <path clipRule="evenodd" d={svgPaths.p1d10d680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_133" />
          <path clipRule="evenodd" d={svgPaths.p17cc1d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_134" />
          <path clipRule="evenodd" d={svgPaths.p2e7c0100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_135" />
          <path clipRule="evenodd" d={svgPaths.p3a510a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_136" />
          <path clipRule="evenodd" d={svgPaths.p21c83640} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_137" />
          <path clipRule="evenodd" d={svgPaths.p16f38100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_138" />
          <path clipRule="evenodd" d={svgPaths.p2ed1d200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_139" />
          <path clipRule="evenodd" d={svgPaths.p2ef01600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_140" />
          <path clipRule="evenodd" d={svgPaths.p20c8d600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_141" />
          <path clipRule="evenodd" d={svgPaths.p305edd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_142" />
          <path clipRule="evenodd" d={svgPaths.p2893e380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_143" />
          <path clipRule="evenodd" d={svgPaths.p1206d9f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_144" />
          <path clipRule="evenodd" d={svgPaths.p2a8cc800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_145" />
          <path clipRule="evenodd" d={svgPaths.p1f8bfc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_146" />
          <path clipRule="evenodd" d={svgPaths.p4948c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_147" />
          <path clipRule="evenodd" d={svgPaths.p3e887c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_148" />
          <path clipRule="evenodd" d={svgPaths.pab8e600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_149" />
          <path clipRule="evenodd" d={svgPaths.p365c5800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_150" />
          <path clipRule="evenodd" d={svgPaths.p11d67a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_151" />
          <path clipRule="evenodd" d={svgPaths.p345a7e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_152" />
          <path clipRule="evenodd" d={svgPaths.p34f70680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_153" />
          <path clipRule="evenodd" d={svgPaths.p70520f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_154" />
          <path clipRule="evenodd" d={svgPaths.p13adb600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_155" />
          <path clipRule="evenodd" d={svgPaths.p2c1cff40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_156" />
          <path clipRule="evenodd" d={svgPaths.p1c4611f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_157" />
          <path clipRule="evenodd" d={svgPaths.p16723b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_158" />
          <path clipRule="evenodd" d={svgPaths.p22fce140} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_159" />
          <path clipRule="evenodd" d={svgPaths.p176a3d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_160" />
          <path clipRule="evenodd" d={svgPaths.p24f47c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_161" />
          <path clipRule="evenodd" d={svgPaths.p27012200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_162" />
          <path clipRule="evenodd" d={svgPaths.p26b27780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_163" />
          <path clipRule="evenodd" d={svgPaths.p1fb54200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_164" />
          <path clipRule="evenodd" d={svgPaths.p39293c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_165" />
          <path clipRule="evenodd" d={svgPaths.p9f7a800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_166" />
          <path clipRule="evenodd" d={svgPaths.p123d2b60} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_167" />
          <path clipRule="evenodd" d={svgPaths.p313ac200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_168" />
          <path clipRule="evenodd" d={svgPaths.p25d3e400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_169" />
          <path clipRule="evenodd" d={svgPaths.p1c8cdd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_170" />
          <path clipRule="evenodd" d={svgPaths.p30dcac00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_171" />
          <path clipRule="evenodd" d={svgPaths.p201cbe00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_172" />
          <path clipRule="evenodd" d={svgPaths.p1fbe1d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_173" />
          <path clipRule="evenodd" d={svgPaths.p31b99800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_174" />
          <path clipRule="evenodd" d={svgPaths.p3d57ca80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_175" />
          <path clipRule="evenodd" d={svgPaths.p14420c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_176" />
          <path clipRule="evenodd" d={svgPaths.p267ceb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_177" />
          <path clipRule="evenodd" d={svgPaths.p290dc170} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_178" />
          <path clipRule="evenodd" d={svgPaths.pb72e600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_179" />
          <path clipRule="evenodd" d={svgPaths.p2ebbb800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_180" />
          <path clipRule="evenodd" d={svgPaths.p327b4f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_181" />
          <path clipRule="evenodd" d={svgPaths.p37f99780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_182" />
          <path clipRule="evenodd" d={svgPaths.pbe1900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_183" />
          <path clipRule="evenodd" d={svgPaths.p1e443b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_184" />
          <path clipRule="evenodd" d={svgPaths.p26559c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_185" />
          <path clipRule="evenodd" d={svgPaths.p14895d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_186" />
          <path clipRule="evenodd" d={svgPaths.p274b0df0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_187" />
          <path clipRule="evenodd" d={svgPaths.p1c69e480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_188" />
          <path clipRule="evenodd" d={svgPaths.p200c49f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_189" />
          <path clipRule="evenodd" d={svgPaths.pbab2d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_190" />
          <path clipRule="evenodd" d={svgPaths.p2751fa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_191" />
          <path clipRule="evenodd" d={svgPaths.p37d5700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_192" />
          <path clipRule="evenodd" d={svgPaths.p38aaf100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_193" />
          <path clipRule="evenodd" d={svgPaths.p1c921180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_194" />
          <path clipRule="evenodd" d={svgPaths.pa2d9b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_195" />
          <path clipRule="evenodd" d={svgPaths.p1bf77300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_196" />
          <path clipRule="evenodd" d={svgPaths.p37ec4800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_197" />
          <path clipRule="evenodd" d={svgPaths.p28bc54e0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_198" />
          <path clipRule="evenodd" d={svgPaths.p6df0880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_199" />
          <path clipRule="evenodd" d={svgPaths.p280f9e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_200" />
          <path clipRule="evenodd" d={svgPaths.p5c44400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_201" />
          <path clipRule="evenodd" d={svgPaths.p33558880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_202" />
          <path clipRule="evenodd" d={svgPaths.p3c8de680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_203" />
          <path clipRule="evenodd" d={svgPaths.p17328100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_204" />
          <path clipRule="evenodd" d={svgPaths.p178ea900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_205" />
          <path clipRule="evenodd" d={svgPaths.p2f2a2280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_206" />
          <path clipRule="evenodd" d={svgPaths.pd318b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_207" />
          <path clipRule="evenodd" d={svgPaths.p25c85e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_208" />
          <path clipRule="evenodd" d={svgPaths.p2e34af70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_209" />
          <path clipRule="evenodd" d={svgPaths.p316b6f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_210" />
          <path clipRule="evenodd" d={svgPaths.p2569f000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_211" />
          <path clipRule="evenodd" d={svgPaths.p1c55ce80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_212" />
          <path clipRule="evenodd" d={svgPaths.p3b9a9600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_213" />
          <path clipRule="evenodd" d={svgPaths.p3d137c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_214" />
          <path clipRule="evenodd" d={svgPaths.pe9b2500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_215" />
          <path clipRule="evenodd" d={svgPaths.p19c9dd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_216" />
          <path clipRule="evenodd" d={svgPaths.p32568980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_217" />
          <path clipRule="evenodd" d={svgPaths.p3ea7e900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_218" />
          <path clipRule="evenodd" d={svgPaths.pf62b980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_219" />
          <path clipRule="evenodd" d={svgPaths.p2be00680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_220" />
          <path clipRule="evenodd" d={svgPaths.p318ae280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_221" />
          <path clipRule="evenodd" d={svgPaths.p261b6300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_222" />
          <path clipRule="evenodd" d={svgPaths.p2849c180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_223" />
          <path clipRule="evenodd" d={svgPaths.p1b74db00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_224" />
          <path clipRule="evenodd" d={svgPaths.p16461400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_225" />
          <path clipRule="evenodd" d={svgPaths.p18025a40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_226" />
          <path clipRule="evenodd" d={svgPaths.p22065e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_227" />
          <path clipRule="evenodd" d={svgPaths.pa35280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_228" />
          <path clipRule="evenodd" d={svgPaths.pe8f2280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_229" />
          <path clipRule="evenodd" d={svgPaths.p1bed7000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_230" />
          <path clipRule="evenodd" d={svgPaths.p134e4f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_231" />
          <path clipRule="evenodd" d={svgPaths.p6793580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_232" />
          <path clipRule="evenodd" d={svgPaths.p3d295580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_233" />
          <path clipRule="evenodd" d={svgPaths.p364927f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_234" />
          <path clipRule="evenodd" d={svgPaths.pfa7cf00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_235" />
          <path clipRule="evenodd" d={svgPaths.p3af32b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_236" />
          <path clipRule="evenodd" d={svgPaths.p1eea2b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_237" />
          <path clipRule="evenodd" d={svgPaths.p12cb3f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_238" />
          <path clipRule="evenodd" d={svgPaths.p2fb5de80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_239" />
          <path clipRule="evenodd" d={svgPaths.p6d10b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_240" />
          <path clipRule="evenodd" d={svgPaths.p2e3e4070} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_241" />
          <path clipRule="evenodd" d={svgPaths.p183f8e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_242" />
          <path clipRule="evenodd" d={svgPaths.p11abd400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_243" />
          <path clipRule="evenodd" d={svgPaths.p3f678480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_244" />
          <path clipRule="evenodd" d={svgPaths.p1bf24580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_245" />
          <path clipRule="evenodd" d={svgPaths.p3460f280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_246" />
          <path clipRule="evenodd" d={svgPaths.p15161500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_247" />
          <path clipRule="evenodd" d={svgPaths.p37503f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_248" />
          <path clipRule="evenodd" d={svgPaths.p3c184040} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_249" />
          <path clipRule="evenodd" d={svgPaths.p3d26d600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_250" />
          <path clipRule="evenodd" d={svgPaths.p1425400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_251" />
          <path clipRule="evenodd" d={svgPaths.p30a5a140} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_252" />
          <path clipRule="evenodd" d={svgPaths.p26bb7ab2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_253" />
          <path clipRule="evenodd" d={svgPaths.p15f5b700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_254" />
          <path clipRule="evenodd" d={svgPaths.p3f271180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_255" />
          <path clipRule="evenodd" d={svgPaths.p13f27e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_256" />
          <path clipRule="evenodd" d={svgPaths.p170993b0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_257" />
          <path clipRule="evenodd" d={svgPaths.p201ca000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_258" />
          <path clipRule="evenodd" d={svgPaths.p804fb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_259" />
          <path clipRule="evenodd" d={svgPaths.p11acb700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_260" />
          <path clipRule="evenodd" d={svgPaths.p2e0c8b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_261" />
          <path clipRule="evenodd" d={svgPaths.p204a8880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_262" />
          <path clipRule="evenodd" d={svgPaths.p14863000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_263" />
          <path clipRule="evenodd" d={svgPaths.p38b08c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_264" />
          <path clipRule="evenodd" d={svgPaths.p2a5c6700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_265" />
          <path clipRule="evenodd" d={svgPaths.p599ee00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_266" />
          <path clipRule="evenodd" d={svgPaths.p31f25500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_267" />
          <path clipRule="evenodd" d={svgPaths.paf99e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_268" />
          <path clipRule="evenodd" d={svgPaths.p1c042500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_269" />
          <path clipRule="evenodd" d={svgPaths.p2fb2cb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_270" />
          <path clipRule="evenodd" d={svgPaths.p9353600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_271" />
          <path clipRule="evenodd" d={svgPaths.pb2c6000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_272" />
          <path clipRule="evenodd" d={svgPaths.pf210300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_273" />
          <path clipRule="evenodd" d={svgPaths.p174b3700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_274" />
          <path clipRule="evenodd" d={svgPaths.p1b977900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_275" />
          <path clipRule="evenodd" d={svgPaths.p2f8f1540} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_276" />
          <path clipRule="evenodd" d={svgPaths.p1d929600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_277" />
          <path clipRule="evenodd" d={svgPaths.p10c68300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_278" />
          <path clipRule="evenodd" d={svgPaths.p1ef13470} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_279" />
          <path clipRule="evenodd" d={svgPaths.p8fe0500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_280" />
          <path clipRule="evenodd" d={svgPaths.p148d3900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_281" />
          <path clipRule="evenodd" d={svgPaths.p3ec4d480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_282" />
          <path clipRule="evenodd" d={svgPaths.p3c46e040} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_283" />
          <path clipRule="evenodd" d={svgPaths.p6780f20} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_284" />
          <path clipRule="evenodd" d={svgPaths.p2a71b500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_285" />
          <path clipRule="evenodd" d={svgPaths.p2aa02200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_286" />
          <path clipRule="evenodd" d={svgPaths.p1f913200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_287" />
          <path clipRule="evenodd" d={svgPaths.p337998c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_288" />
          <path clipRule="evenodd" d={svgPaths.p27627c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_289" />
          <path clipRule="evenodd" d={svgPaths.p305e1f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_290" />
          <path clipRule="evenodd" d={svgPaths.p32451300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_291" />
          <path clipRule="evenodd" d={svgPaths.p218c8c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_292" />
          <path clipRule="evenodd" d={svgPaths.p30a6500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_293" />
          <path clipRule="evenodd" d={svgPaths.p699edf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_294" />
          <path clipRule="evenodd" d={svgPaths.p2304d400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_295" />
          <path clipRule="evenodd" d={svgPaths.pcaff3ac} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_296" />
          <path clipRule="evenodd" d={svgPaths.p32528f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_297" />
          <path clipRule="evenodd" d={svgPaths.p1c6cfa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_298" />
          <path clipRule="evenodd" d={svgPaths.p3ca03740} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_299" />
          <path clipRule="evenodd" d={svgPaths.p3437a400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_300" />
          <path clipRule="evenodd" d={svgPaths.p68d200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_301" />
          <path clipRule="evenodd" d={svgPaths.p14c4ad80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_302" />
          <path clipRule="evenodd" d={svgPaths.p4742a70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_303" />
          <path clipRule="evenodd" d={svgPaths.p3cd92900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_304" />
          <path clipRule="evenodd" d={svgPaths.p113547f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_305" />
          <path clipRule="evenodd" d={svgPaths.p34a65580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_306" />
          <path clipRule="evenodd" d={svgPaths.p37a9a680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_307" />
          <path clipRule="evenodd" d={svgPaths.p232a8500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_308" />
          <path clipRule="evenodd" d={svgPaths.p75a8480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_309" />
          <path clipRule="evenodd" d={svgPaths.pb42c080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_310" />
          <path clipRule="evenodd" d={svgPaths.p394d5a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_311" />
          <path clipRule="evenodd" d={svgPaths.p4192e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_312" />
          <path clipRule="evenodd" d={svgPaths.p39446700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_313" />
          <path clipRule="evenodd" d={svgPaths.p39cf7b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_314" />
          <path clipRule="evenodd" d={svgPaths.p9f77a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_315" />
          <path clipRule="evenodd" d={svgPaths.p2607ae00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_316" />
          <path clipRule="evenodd" d={svgPaths.p3d6963c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_317" />
          <path clipRule="evenodd" d={svgPaths.p1965b800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_318" />
          <path clipRule="evenodd" d={svgPaths.p2b734c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_319" />
          <path clipRule="evenodd" d={svgPaths.p1a20ecc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_320" />
          <path clipRule="evenodd" d={svgPaths.pba2fc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_321" />
          <path clipRule="evenodd" d={svgPaths.p8e65400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_322" />
          <path clipRule="evenodd" d={svgPaths.p156ff200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_323" />
          <path clipRule="evenodd" d={svgPaths.p3edb8f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_324" />
          <path clipRule="evenodd" d={svgPaths.p39a3b000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_325" />
          <path clipRule="evenodd" d={svgPaths.p3cea7800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_326" />
          <path clipRule="evenodd" d={svgPaths.p32c7ff00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_327" />
          <path clipRule="evenodd" d={svgPaths.p8bcee00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_328" />
          <path clipRule="evenodd" d={svgPaths.p34e58900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_329" />
          <path clipRule="evenodd" d={svgPaths.p272edc80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_330" />
          <path clipRule="evenodd" d={svgPaths.p4622a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_331" />
          <path clipRule="evenodd" d={svgPaths.p6332ee0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_332" />
          <path clipRule="evenodd" d={svgPaths.p207400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_333" />
          <path clipRule="evenodd" d={svgPaths.p3b29e000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_334" />
          <path clipRule="evenodd" d={svgPaths.p31acc2f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_335" />
          <path clipRule="evenodd" d={svgPaths.p3f299800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_336" />
          <path clipRule="evenodd" d={svgPaths.p341d8b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_337" />
          <path clipRule="evenodd" d={svgPaths.p5599300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_338" />
          <path clipRule="evenodd" d={svgPaths.p10758800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_339" />
          <path clipRule="evenodd" d={svgPaths.peb63040} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_340" />
          <path clipRule="evenodd" d={svgPaths.p17352c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_341" />
          <path clipRule="evenodd" d={svgPaths.p2392f780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_342" />
          <path clipRule="evenodd" d={svgPaths.pdb75600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_343" />
          <path clipRule="evenodd" d={svgPaths.p2f5f3900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_344" />
          <path clipRule="evenodd" d={svgPaths.p8ddef00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_345" />
          <path clipRule="evenodd" d={svgPaths.p189ec300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_346" />
          <path clipRule="evenodd" d={svgPaths.p2564440} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_347" />
          <path clipRule="evenodd" d={svgPaths.p3a321bf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_348" />
          <path clipRule="evenodd" d={svgPaths.p1b5f5000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_349" />
          <path clipRule="evenodd" d={svgPaths.p1c948800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_350" />
          <path clipRule="evenodd" d={svgPaths.p3ce0ef80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_351" />
          <path clipRule="evenodd" d={svgPaths.p33bdb500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_352" />
          <path clipRule="evenodd" d={svgPaths.p37d8f580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_353" />
          <path clipRule="evenodd" d={svgPaths.p1b008f70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_354" />
          <path clipRule="evenodd" d={svgPaths.p11d6e480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_355" />
          <path clipRule="evenodd" d={svgPaths.p2ecc500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_356" />
          <path clipRule="evenodd" d={svgPaths.p3b3e0400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_357" />
          <path clipRule="evenodd" d={svgPaths.p6aa2300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_358" />
          <path clipRule="evenodd" d={svgPaths.p206afb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_359" />
          <path clipRule="evenodd" d={svgPaths.p36b9d980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_360" />
          <path clipRule="evenodd" d={svgPaths.p1b34f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_361" />
          <path clipRule="evenodd" d={svgPaths.p29aa38a0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_362" />
          <path clipRule="evenodd" d={svgPaths.p308af100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_363" />
          <path clipRule="evenodd" d={svgPaths.p235a5700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_364" />
          <path clipRule="evenodd" d={svgPaths.p28729000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_365" />
          <path clipRule="evenodd" d={svgPaths.p32780400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_366" />
          <path clipRule="evenodd" d={svgPaths.p31f2f4c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_367" />
          <path clipRule="evenodd" d={svgPaths.p314a8340} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_368" />
          <path clipRule="evenodd" d={svgPaths.p3719700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_369" />
          <path clipRule="evenodd" d={svgPaths.pde08840} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_370" />
          <path clipRule="evenodd" d={svgPaths.pe2fea00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_371" />
          <path clipRule="evenodd" d={svgPaths.peac5500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_372" />
          <path clipRule="evenodd" d={svgPaths.p1e0bf820} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_373" />
          <path clipRule="evenodd" d={svgPaths.p9e37e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_374" />
          <path clipRule="evenodd" d={svgPaths.p2d591b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_375" />
          <path clipRule="evenodd" d={svgPaths.p190a1780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_376" />
          <path clipRule="evenodd" d={svgPaths.p2b4a6a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_377" />
          <path clipRule="evenodd" d={svgPaths.p3ca7b700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_378" />
          <path clipRule="evenodd" d={svgPaths.p27122e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_379" />
          <path clipRule="evenodd" d={svgPaths.p2a711c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_380" />
          <path clipRule="evenodd" d={svgPaths.p30c94000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_381" />
          <path clipRule="evenodd" d={svgPaths.pa463500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_382" />
          <path clipRule="evenodd" d={svgPaths.p82f9b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_383" />
          <path clipRule="evenodd" d={svgPaths.p24ad5200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_384" />
          <path clipRule="evenodd" d={svgPaths.p21aac200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_385" />
          <path clipRule="evenodd" d={svgPaths.p32704700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_386" />
          <path clipRule="evenodd" d={svgPaths.p9ea0a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_387" />
          <path clipRule="evenodd" d={svgPaths.p3738daf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_388" />
          <path clipRule="evenodd" d={svgPaths.p15d224f2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_389" />
          <path clipRule="evenodd" d={svgPaths.p37d97700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_390" />
          <path clipRule="evenodd" d={svgPaths.p13a74370} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_391" />
          <path clipRule="evenodd" d={svgPaths.p1b1cd420} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_392" />
          <path clipRule="evenodd" d={svgPaths.p2fa8a400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_393" />
          <path clipRule="evenodd" d={svgPaths.pb62e9f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_394" />
          <path clipRule="evenodd" d={svgPaths.p1be11f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_395" />
          <path clipRule="evenodd" d={svgPaths.p7cb5000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_396" />
          <path clipRule="evenodd" d={svgPaths.p11fae200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_397" />
          <path clipRule="evenodd" d={svgPaths.p3cd67580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_398" />
          <path clipRule="evenodd" d={svgPaths.p6306b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_399" />
          <path clipRule="evenodd" d={svgPaths.p34712700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_400" />
          <path clipRule="evenodd" d={svgPaths.p355a5500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_401" />
          <path clipRule="evenodd" d={svgPaths.p3e07b830} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_402" />
          <path clipRule="evenodd" d={svgPaths.p5dfc600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_403" />
          <path clipRule="evenodd" d={svgPaths.p3aaed000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_404" />
          <path clipRule="evenodd" d={svgPaths.p19535400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_405" />
          <path clipRule="evenodd" d={svgPaths.p1affd780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_406" />
          <path clipRule="evenodd" d={svgPaths.p329ec500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_407" />
          <path clipRule="evenodd" d={svgPaths.p373db600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_408" />
          <path clipRule="evenodd" d={svgPaths.p135c4c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_409" />
          <path clipRule="evenodd" d={svgPaths.p26d8bc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_410" />
          <path clipRule="evenodd" d={svgPaths.p17ac0e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_411" />
          <path clipRule="evenodd" d={svgPaths.p8d4d700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_412" />
          <path clipRule="evenodd" d={svgPaths.p205cc900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_413" />
          <path clipRule="evenodd" d={svgPaths.p51a6af0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_414" />
          <path clipRule="evenodd" d={svgPaths.p3a1f5100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_415" />
          <path clipRule="evenodd" d={svgPaths.p247a5180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_416" />
          <path clipRule="evenodd" d={svgPaths.p14b3b080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_417" />
          <path clipRule="evenodd" d={svgPaths.p3266000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_418" />
          <path clipRule="evenodd" d={svgPaths.p22978200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_419" />
          <path clipRule="evenodd" d={svgPaths.p155d470} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_420" />
          <path clipRule="evenodd" d={svgPaths.pa99a400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_421" />
          <path clipRule="evenodd" d={svgPaths.p3117ee00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_422" />
          <path clipRule="evenodd" d={svgPaths.p308baa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_423" />
          <path clipRule="evenodd" d={svgPaths.p2c651900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_424" />
          <path clipRule="evenodd" d={svgPaths.p245efa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_425" />
          <path clipRule="evenodd" d={svgPaths.p17db4280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_426" />
          <path clipRule="evenodd" d={svgPaths.p1bec3c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_427" />
          <path clipRule="evenodd" d={svgPaths.p3bd1d100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_428" />
          <path clipRule="evenodd" d={svgPaths.p2e221300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_429" />
          <path clipRule="evenodd" d={svgPaths.p1c469a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_430" />
          <path clipRule="evenodd" d={svgPaths.p45bc000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_431" />
          <path clipRule="evenodd" d={svgPaths.p3f71d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_432" />
          <path clipRule="evenodd" d={svgPaths.p2da14860} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_433" />
          <path clipRule="evenodd" d={svgPaths.p25c99d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_434" />
          <path clipRule="evenodd" d={svgPaths.pd059380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_435" />
          <path clipRule="evenodd" d={svgPaths.p3e31e200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_436" />
          <path clipRule="evenodd" d={svgPaths.p3c07da00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_437" />
          <path clipRule="evenodd" d={svgPaths.p9561870} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_438" />
          <path clipRule="evenodd" d={svgPaths.p117ebbd0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_439" />
          <path clipRule="evenodd" d={svgPaths.p2d7e1e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_440" />
          <path clipRule="evenodd" d={svgPaths.pdc20100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_441" />
          <path clipRule="evenodd" d={svgPaths.p31cebd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_442" />
          <path clipRule="evenodd" d={svgPaths.p3544b800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_443" />
          <path clipRule="evenodd" d={svgPaths.p219eda00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_444" />
          <path clipRule="evenodd" d={svgPaths.p13815300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_445" />
          <path clipRule="evenodd" d={svgPaths.p47ba800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_446" />
          <path clipRule="evenodd" d={svgPaths.p23c13ec0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_447" />
          <path clipRule="evenodd" d={svgPaths.p17546b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_448" />
          <path clipRule="evenodd" d={svgPaths.p8d8a200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_449" />
          <path clipRule="evenodd" d={svgPaths.p1ec53b20} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_450" />
          <path clipRule="evenodd" d={svgPaths.p13210200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_451" />
          <path clipRule="evenodd" d={svgPaths.p2fd82200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_452" />
          <path clipRule="evenodd" d={svgPaths.p17d81700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_453" />
          <path clipRule="evenodd" d={svgPaths.p365e7980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_454" />
          <path clipRule="evenodd" d={svgPaths.p1f0e4780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_455" />
          <path clipRule="evenodd" d={svgPaths.p28ada800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_456" />
          <path clipRule="evenodd" d={svgPaths.pa7ac800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_457" />
          <path clipRule="evenodd" d={svgPaths.p21d13c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_458" />
          <path clipRule="evenodd" d={svgPaths.p4cb180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_459" />
          <path clipRule="evenodd" d={svgPaths.p1d4a3100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_460" />
          <path clipRule="evenodd" d={svgPaths.p368cb290} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_461" />
          <path clipRule="evenodd" d={svgPaths.p155f400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_462" />
          <path clipRule="evenodd" d={svgPaths.pda4f600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_463" />
          <path clipRule="evenodd" d={svgPaths.pa91d400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_464" />
          <path clipRule="evenodd" d={svgPaths.p35162900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_465" />
          <path clipRule="evenodd" d={svgPaths.p17d2a7c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_466" />
          <path clipRule="evenodd" d={svgPaths.p22dea000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_467" />
          <path clipRule="evenodd" d={svgPaths.p3411f200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_468" />
          <path clipRule="evenodd" d={svgPaths.p138f4800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_469" />
          <path clipRule="evenodd" d={svgPaths.p188bfa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_470" />
          <path clipRule="evenodd" d={svgPaths.p21576500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_471" />
          <path clipRule="evenodd" d={svgPaths.p39bb9980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_472" />
          <path clipRule="evenodd" d={svgPaths.p15bb9400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_473" />
          <path clipRule="evenodd" d={svgPaths.p290cde80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_474" />
          <path clipRule="evenodd" d={svgPaths.p11374900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_475" />
          <path clipRule="evenodd" d={svgPaths.p35440f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_476" />
          <path clipRule="evenodd" d={svgPaths.p332b4470} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_477" />
          <path clipRule="evenodd" d={svgPaths.p263a0f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_478" />
          <path clipRule="evenodd" d={svgPaths.p1c83d780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_479" />
          <path clipRule="evenodd" d={svgPaths.p3cbac280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_480" />
          <path clipRule="evenodd" d={svgPaths.p3b565580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_481" />
          <path clipRule="evenodd" d={svgPaths.p32f26e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_482" />
          <path clipRule="evenodd" d={svgPaths.p300a25c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_483" />
          <path clipRule="evenodd" d={svgPaths.p36ea5400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_484" />
          <path clipRule="evenodd" d={svgPaths.p3ab2b8f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_485" />
          <path clipRule="evenodd" d={svgPaths.p2bec0900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_486" />
          <path clipRule="evenodd" d={svgPaths.p19619e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_487" />
          <path clipRule="evenodd" d={svgPaths.p1dd86d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_488" />
          <path clipRule="evenodd" d={svgPaths.p201381f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_489" />
          <path clipRule="evenodd" d={svgPaths.p3ccbe600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_490" />
          <path clipRule="evenodd" d={svgPaths.p2de4100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_491" />
          <path clipRule="evenodd" d={svgPaths.p129df40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_492" />
          <path clipRule="evenodd" d={svgPaths.p1aaea2c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_493" />
          <path clipRule="evenodd" d={svgPaths.p105c4800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_494" />
          <path clipRule="evenodd" d={svgPaths.pc73a700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_495" />
          <path clipRule="evenodd" d={svgPaths.pd5a7a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_496" />
          <path clipRule="evenodd" d={svgPaths.p396511c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_497" />
          <path clipRule="evenodd" d={svgPaths.p18ce7900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_498" />
          <path clipRule="evenodd" d={svgPaths.pc20c400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_499" />
          <path clipRule="evenodd" d={svgPaths.p35a38200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_500" />
          <path clipRule="evenodd" d={svgPaths.p21c4a800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_501" />
          <path clipRule="evenodd" d={svgPaths.p200b6600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_502" />
          <path clipRule="evenodd" d={svgPaths.p15c64800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_503" />
          <path clipRule="evenodd" d={svgPaths.p1315a400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_504" />
          <path clipRule="evenodd" d={svgPaths.p2f22d500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_505" />
          <path clipRule="evenodd" d={svgPaths.pd85c572} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_506" />
          <path clipRule="evenodd" d={svgPaths.p3e877000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_507" />
          <path clipRule="evenodd" d={svgPaths.p3b7aee80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_508" />
          <path clipRule="evenodd" d={svgPaths.p34a5db80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_509" />
          <path clipRule="evenodd" d={svgPaths.p3f5976f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_510" />
          <path clipRule="evenodd" d={svgPaths.p81d2700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_511" />
          <path clipRule="evenodd" d={svgPaths.p24d56f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_512" />
          <path clipRule="evenodd" d={svgPaths.p248f1300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_513" />
          <path clipRule="evenodd" d={svgPaths.p3eb82f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_514" />
          <path clipRule="evenodd" d={svgPaths.p39996a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_515" />
          <path clipRule="evenodd" d={svgPaths.p3c282780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_516" />
          <path clipRule="evenodd" d={svgPaths.p2b0f2d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_517" />
          <path clipRule="evenodd" d={svgPaths.p1890ca80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_518" />
          <path clipRule="evenodd" d={svgPaths.p3b9a7000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_519" />
          <path clipRule="evenodd" d={svgPaths.p242e0e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_520" />
          <path clipRule="evenodd" d={svgPaths.p1f452700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_521" />
          <path clipRule="evenodd" d={svgPaths.pc3c2a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_522" />
          <path clipRule="evenodd" d={svgPaths.p18a47000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_523" />
          <path clipRule="evenodd" d={svgPaths.p21ef2080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_524" />
          <path clipRule="evenodd" d={svgPaths.p2651ed80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_525" />
          <path clipRule="evenodd" d={svgPaths.p87c9020} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_526" />
          <path clipRule="evenodd" d={svgPaths.p2acef800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_527" />
          <path clipRule="evenodd" d={svgPaths.p299a8d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_528" />
          <path clipRule="evenodd" d={svgPaths.p2348bf00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_529" />
          <path clipRule="evenodd" d={svgPaths.p167fbe00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_530" />
          <path clipRule="evenodd" d={svgPaths.p3e9f100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_531" />
          <path clipRule="evenodd" d={svgPaths.pa579c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_532" />
          <path clipRule="evenodd" d={svgPaths.pd878880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_533" />
          <path clipRule="evenodd" d={svgPaths.p1fe04328} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_534" />
          <path clipRule="evenodd" d={svgPaths.p367e7e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_535" />
          <path clipRule="evenodd" d={svgPaths.p3d4c0400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_536" />
          <path clipRule="evenodd" d={svgPaths.p126d60f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_537" />
          <path clipRule="evenodd" d={svgPaths.p3b96bd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_538" />
          <path clipRule="evenodd" d={svgPaths.p27a30500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_539" />
          <path clipRule="evenodd" d={svgPaths.p1c6b4700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_540" />
          <path clipRule="evenodd" d={svgPaths.p1ca9e380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_541" />
          <path clipRule="evenodd" d={svgPaths.p248bf8b2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_542" />
          <path clipRule="evenodd" d={svgPaths.p13af5a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_543" />
          <path clipRule="evenodd" d={svgPaths.p2da99f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_544" />
          <path clipRule="evenodd" d={svgPaths.pa74f480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_545" />
          <path clipRule="evenodd" d={svgPaths.p9468000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_546" />
          <path clipRule="evenodd" d={svgPaths.p3c353a70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_547" />
          <path clipRule="evenodd" d={svgPaths.p38308980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_548" />
          <path clipRule="evenodd" d={svgPaths.pf442f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_549" />
          <path clipRule="evenodd" d={svgPaths.p1c2d6d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_550" />
          <path clipRule="evenodd" d={svgPaths.p18b97cc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_551" />
          <path clipRule="evenodd" d={svgPaths.p227df600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_552" />
          <path clipRule="evenodd" d={svgPaths.p2b6a1780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_553" />
          <path clipRule="evenodd" d={svgPaths.p596c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_554" />
          <path clipRule="evenodd" d={svgPaths.p1186380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_555" />
          <path clipRule="evenodd" d={svgPaths.p4e50af2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_556" />
          <path clipRule="evenodd" d={svgPaths.p1200f000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_557" />
          <path clipRule="evenodd" d={svgPaths.p389f9000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_558" />
          <path clipRule="evenodd" d={svgPaths.p19043a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_559" />
          <path clipRule="evenodd" d={svgPaths.p4092500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_560" />
          <path clipRule="evenodd" d={svgPaths.p2bd23200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_561" />
          <path clipRule="evenodd" d={svgPaths.p9c82700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_562" />
          <path clipRule="evenodd" d={svgPaths.p312ff880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_563" />
          <path clipRule="evenodd" d={svgPaths.p204aa3b0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_564" />
          <path clipRule="evenodd" d={svgPaths.p1959bf80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_565" />
          <path clipRule="evenodd" d={svgPaths.p204c3a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_566" />
          <path clipRule="evenodd" d={svgPaths.p2929e300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_567" />
          <path clipRule="evenodd" d={svgPaths.p32d53d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_568" />
          <path clipRule="evenodd" d={svgPaths.p368ebf40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_569" />
          <path clipRule="evenodd" d={svgPaths.p20682500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_570" />
          <path clipRule="evenodd" d={svgPaths.p1f0edf80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_571" />
          <path clipRule="evenodd" d={svgPaths.p15a32880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_572" />
          <path clipRule="evenodd" d={svgPaths.p12bf3f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_573" />
          <path clipRule="evenodd" d={svgPaths.p37c82580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_574" />
          <path clipRule="evenodd" d={svgPaths.p24cc2e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_575" />
          <path clipRule="evenodd" d={svgPaths.p8656600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_576" />
          <path clipRule="evenodd" d={svgPaths.p122b1b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_577" />
          <path clipRule="evenodd" d={svgPaths.p36b55300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_578" />
          <path clipRule="evenodd" d={svgPaths.p374daff1} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_579" />
          <path clipRule="evenodd" d={svgPaths.pd9abf00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_580" />
          <path clipRule="evenodd" d={svgPaths.p138246a0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_581" />
          <path clipRule="evenodd" d={svgPaths.p3f4d7680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_582" />
          <path clipRule="evenodd" d={svgPaths.p709a400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_583" />
          <path clipRule="evenodd" d={svgPaths.p185ef000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_584" />
          <path clipRule="evenodd" d={svgPaths.p27ea1e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_585" />
          <path clipRule="evenodd" d={svgPaths.p2bb28e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_586" />
          <path clipRule="evenodd" d={svgPaths.p6d34700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_587" />
          <path clipRule="evenodd" d={svgPaths.p2b1a3a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_588" />
          <path clipRule="evenodd" d={svgPaths.p3d951700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_589" />
          <path clipRule="evenodd" d={svgPaths.p105d0880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_590" />
          <path clipRule="evenodd" d={svgPaths.p334cf940} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_591" />
          <path clipRule="evenodd" d={svgPaths.p18cdbf80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_592" />
          <path clipRule="evenodd" d={svgPaths.p17532900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_593" />
          <path clipRule="evenodd" d={svgPaths.p3849a500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_594" />
          <path clipRule="evenodd" d={svgPaths.p217dc540} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_595" />
          <path clipRule="evenodd" d={svgPaths.p2b646800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_596" />
          <path clipRule="evenodd" d={svgPaths.p1255df40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_597" />
          <path clipRule="evenodd" d={svgPaths.p3141c5c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_598" />
          <path clipRule="evenodd" d={svgPaths.p2625be00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_599" />
          <path clipRule="evenodd" d={svgPaths.p56dd980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_600" />
          <path clipRule="evenodd" d={svgPaths.p30873fc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_601" />
          <path clipRule="evenodd" d={svgPaths.pf3e3580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_602" />
          <path clipRule="evenodd" d={svgPaths.p74bf980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_603" />
          <path clipRule="evenodd" d={svgPaths.p31cbbdf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_604" />
          <path clipRule="evenodd" d={svgPaths.p25589a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_605" />
          <path clipRule="evenodd" d={svgPaths.p1f9f4700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_606" />
          <path clipRule="evenodd" d={svgPaths.p29e8ed00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_607" />
          <path clipRule="evenodd" d={svgPaths.p17b93d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_608" />
          <path clipRule="evenodd" d={svgPaths.pd61f600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_609" />
          <path clipRule="evenodd" d={svgPaths.p1802100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_610" />
          <path clipRule="evenodd" d={svgPaths.p36f86000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_611" />
          <path clipRule="evenodd" d={svgPaths.p2bfd62c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_612" />
          <path clipRule="evenodd" d={svgPaths.pc717b70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_613" />
          <path clipRule="evenodd" d={svgPaths.p349b9132} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_614" />
          <path clipRule="evenodd" d={svgPaths.p25ac0e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_615" />
          <path clipRule="evenodd" d={svgPaths.p96f0ff0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_616" />
          <path clipRule="evenodd" d={svgPaths.p37031280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_617" />
          <path clipRule="evenodd" d={svgPaths.p5a59000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_618" />
          <path clipRule="evenodd" d={svgPaths.p26633100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_619" />
          <path clipRule="evenodd" d={svgPaths.p2b59f800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_620" />
          <path clipRule="evenodd" d={svgPaths.p3c0b4e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_621" />
          <path clipRule="evenodd" d={svgPaths.p31e49e70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_622" />
          <path clipRule="evenodd" d={svgPaths.p25619480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_623" />
          <path clipRule="evenodd" d={svgPaths.p37dc7c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_624" />
          <path clipRule="evenodd" d={svgPaths.p30d0b400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_625" />
          <path clipRule="evenodd" d={svgPaths.p14b8e880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_626" />
          <path clipRule="evenodd" d={svgPaths.p27651e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_627" />
          <path clipRule="evenodd" d={svgPaths.p3b7ecf00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_628" />
          <path clipRule="evenodd" d={svgPaths.pef8680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_629" />
          <path clipRule="evenodd" d={svgPaths.p2042000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_630" />
          <path clipRule="evenodd" d={svgPaths.pf786e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_631" />
          <path clipRule="evenodd" d={svgPaths.p2e288bf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_632" />
          <path clipRule="evenodd" d={svgPaths.p2727da00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_633" />
          <path clipRule="evenodd" d={svgPaths.p1969fc80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_634" />
          <path clipRule="evenodd" d={svgPaths.p21a23000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_635" />
          <path clipRule="evenodd" d={svgPaths.p3c1c2c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_636" />
          <path clipRule="evenodd" d={svgPaths.p392ad800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_637" />
          <path clipRule="evenodd" d={svgPaths.p158c3e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_638" />
          <path clipRule="evenodd" d={svgPaths.p21c1a980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_639" />
          <path clipRule="evenodd" d={svgPaths.p33a800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_640" />
          <path clipRule="evenodd" d={svgPaths.p5d58070} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_641" />
          <path clipRule="evenodd" d={svgPaths.p13b36f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_642" />
          <path clipRule="evenodd" d={svgPaths.p3b92de00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_643" />
          <path clipRule="evenodd" d={svgPaths.p1c3dd440} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_644" />
          <path clipRule="evenodd" d={svgPaths.p2555f000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_645" />
          <path clipRule="evenodd" d={svgPaths.p35f9d980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_646" />
          <path clipRule="evenodd" d={svgPaths.pc39a800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_647" />
          <path clipRule="evenodd" d={svgPaths.p32af5000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_648" />
          <path clipRule="evenodd" d={svgPaths.p2168db00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_649" />
          <path clipRule="evenodd" d={svgPaths.p24a08480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_650" />
          <path clipRule="evenodd" d={svgPaths.p3278f7f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_651" />
          <path clipRule="evenodd" d={svgPaths.pe4a7080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_652" />
          <path clipRule="evenodd" d={svgPaths.p1e259800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_653" />
          <path clipRule="evenodd" d={svgPaths.p230d6800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_654" />
          <path clipRule="evenodd" d={svgPaths.p36e8a200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_655" />
          <path clipRule="evenodd" d={svgPaths.p32526e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_656" />
          <path clipRule="evenodd" d={svgPaths.p1f15f631} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_657" />
          <path clipRule="evenodd" d={svgPaths.p25a6b9c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_658" />
          <path clipRule="evenodd" d={svgPaths.p24846400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_659" />
          <path clipRule="evenodd" d={svgPaths.p19131f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_660" />
          <path clipRule="evenodd" d={svgPaths.p3eefe00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_661" />
          <path clipRule="evenodd" d={svgPaths.p244c3080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_662" />
          <path clipRule="evenodd" d={svgPaths.pc719b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_663" />
          <path clipRule="evenodd" d={svgPaths.p32eefc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_664" />
          <path clipRule="evenodd" d={svgPaths.p9702400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_665" />
          <path clipRule="evenodd" d={svgPaths.pb8f5100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_666" />
          <path clipRule="evenodd" d={svgPaths.p1f540e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_667" />
          <path clipRule="evenodd" d={svgPaths.p3d239ee0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_668" />
          <path clipRule="evenodd" d={svgPaths.p26420100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_669" />
          <path clipRule="evenodd" d={svgPaths.p2a39dc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_670" />
          <path clipRule="evenodd" d={svgPaths.p928bc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_671" />
          <path clipRule="evenodd" d={svgPaths.p2933a380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_672" />
          <path clipRule="evenodd" d={svgPaths.pbd80a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_673" />
          <path clipRule="evenodd" d={svgPaths.p2d00a300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_674" />
          <path clipRule="evenodd" d={svgPaths.p366cc500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_675" />
          <path clipRule="evenodd" d={svgPaths.p3bbd5600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_676" />
          <path clipRule="evenodd" d={svgPaths.p14562600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_677" />
          <path clipRule="evenodd" d={svgPaths.p1f20ac80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_678" />
          <path clipRule="evenodd" d={svgPaths.p2fdf8b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_679" />
          <path clipRule="evenodd" d={svgPaths.p3ae3e780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_680" />
          <path clipRule="evenodd" d={svgPaths.p3b382000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_681" />
          <path clipRule="evenodd" d={svgPaths.p2bb5b000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_682" />
          <path clipRule="evenodd" d={svgPaths.p131ae900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_683" />
          <path clipRule="evenodd" d={svgPaths.p3fc5f480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_684" />
          <path clipRule="evenodd" d={svgPaths.p4dcc900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_685" />
          <path clipRule="evenodd" d={svgPaths.p26f1da80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_686" />
          <path clipRule="evenodd" d={svgPaths.p1a37fd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_687" />
          <path clipRule="evenodd" d={svgPaths.p1a879100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_688" />
          <path clipRule="evenodd" d={svgPaths.p407bc80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_689" />
          <path clipRule="evenodd" d={svgPaths.p26315300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_690" />
          <path clipRule="evenodd" d={svgPaths.pd24a2d0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_691" />
          <path clipRule="evenodd" d={svgPaths.p154bdc52} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_692" />
          <path clipRule="evenodd" d={svgPaths.p2867ea00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_693" />
          <path clipRule="evenodd" d={svgPaths.p1c480c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_694" />
          <path clipRule="evenodd" d={svgPaths.p283ba300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_695" />
          <path clipRule="evenodd" d={svgPaths.p3ea45e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_696" />
          <path clipRule="evenodd" d={svgPaths.p1a63a170} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_697" />
          <path clipRule="evenodd" d={svgPaths.p121e8380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_698" />
          <path clipRule="evenodd" d={svgPaths.p101a2900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_699" />
          <path clipRule="evenodd" d={svgPaths.p22568400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_700" />
          <path clipRule="evenodd" d={svgPaths.p1d6ba400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_701" />
          <path clipRule="evenodd" d={svgPaths.p60f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_702" />
          <path clipRule="evenodd" d={svgPaths.p151a5c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_703" />
          <path clipRule="evenodd" d={svgPaths.p2128da00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_704" />
          <path clipRule="evenodd" d={svgPaths.p1aa74500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_705" />
          <path clipRule="evenodd" d={svgPaths.p12db0980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_706" />
          <path clipRule="evenodd" d={svgPaths.p274a8480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_707" />
          <path clipRule="evenodd" d={svgPaths.p32ec9d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_708" />
          <path clipRule="evenodd" d={svgPaths.p235b1700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_709" />
          <path clipRule="evenodd" d={svgPaths.p20018c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_710" />
          <path clipRule="evenodd" d={svgPaths.p1b221d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_711" />
          <path clipRule="evenodd" d={svgPaths.p3bcc4c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_712" />
          <path clipRule="evenodd" d={svgPaths.pebecb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_713" />
          <path clipRule="evenodd" d={svgPaths.p3206d880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_714" />
          <path clipRule="evenodd" d={svgPaths.p39107500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_715" />
          <path clipRule="evenodd" d={svgPaths.pe15f800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_716" />
          <path clipRule="evenodd" d={svgPaths.p32cdb500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_717" />
          <path clipRule="evenodd" d={svgPaths.p26dac700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_718" />
          <path clipRule="evenodd" d={svgPaths.p3a53d080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_719" />
          <path clipRule="evenodd" d={svgPaths.p264e08f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_720" />
          <path clipRule="evenodd" d={svgPaths.p2017870} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_721" />
          <path clipRule="evenodd" d={svgPaths.p15049780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_722" />
          <path clipRule="evenodd" d={svgPaths.p2525ed80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_723" />
          <path clipRule="evenodd" d={svgPaths.p328e8500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_724" />
          <path clipRule="evenodd" d={svgPaths.p2646ea00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_725" />
          <path clipRule="evenodd" d={svgPaths.p2c234800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_726" />
          <path clipRule="evenodd" d={svgPaths.p2adaf300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_727" />
          <path clipRule="evenodd" d={svgPaths.p11061200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_728" />
          <path clipRule="evenodd" d={svgPaths.p173d8d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_729" />
          <path clipRule="evenodd" d={svgPaths.p23f3b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_730" />
          <path clipRule="evenodd" d={svgPaths.p24730500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_731" />
          <path clipRule="evenodd" d={svgPaths.p3817f300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_732" />
          <path clipRule="evenodd" d={svgPaths.p25d19b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_733" />
          <path clipRule="evenodd" d={svgPaths.p37a61e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_734" />
          <path clipRule="evenodd" d={svgPaths.p2c008e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_735" />
          <path clipRule="evenodd" d={svgPaths.p16cb0080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_736" />
          <path clipRule="evenodd" d={svgPaths.p11ae2cc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_737" />
          <path clipRule="evenodd" d={svgPaths.p20612640} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_738" />
          <path clipRule="evenodd" d={svgPaths.p2ff3da70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_739" />
          <path clipRule="evenodd" d={svgPaths.p10982bc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_740" />
          <path clipRule="evenodd" d={svgPaths.p18b3100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_741" />
          <path clipRule="evenodd" d={svgPaths.p1cbb7900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_742" />
          <path clipRule="evenodd" d={svgPaths.p2b515500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_743" />
          <path clipRule="evenodd" d={svgPaths.p133e9e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_744" />
          <path clipRule="evenodd" d={svgPaths.p3eb164c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_745" />
          <path clipRule="evenodd" d={svgPaths.p320bfe00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_746" />
          <path clipRule="evenodd" d={svgPaths.p3e437800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_747" />
          <path clipRule="evenodd" d={svgPaths.p22118300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_748" />
          <path clipRule="evenodd" d={svgPaths.p211f7100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_749" />
          <path clipRule="evenodd" d={svgPaths.p3bfbec80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_750" />
          <path clipRule="evenodd" d={svgPaths.p3c309000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_751" />
          <path clipRule="evenodd" d={svgPaths.p1e94c100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_752" />
          <path clipRule="evenodd" d={svgPaths.p2c577800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_753" />
          <path clipRule="evenodd" d={svgPaths.p3c57db80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_754" />
          <path clipRule="evenodd" d={svgPaths.p21f79310} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_755" />
          <path clipRule="evenodd" d={svgPaths.p33cfa820} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_756" />
          <path clipRule="evenodd" d={svgPaths.p2160d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_757" />
          <path clipRule="evenodd" d={svgPaths.pe32ef00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_758" />
          <path clipRule="evenodd" d={svgPaths.p2a508980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_759" />
          <path clipRule="evenodd" d={svgPaths.p22fbf180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_760" />
          <path clipRule="evenodd" d={svgPaths.p1f031520} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_761" />
          <path clipRule="evenodd" d={svgPaths.pa917540} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_762" />
          <path clipRule="evenodd" d={svgPaths.p19a24300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_763" />
          <path clipRule="evenodd" d={svgPaths.pf96d700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_764" />
          <path clipRule="evenodd" d={svgPaths.p3299b800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_765" />
          <path clipRule="evenodd" d={svgPaths.p26a98980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_766" />
          <path clipRule="evenodd" d={svgPaths.p39c3def0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_767" />
          <path clipRule="evenodd" d={svgPaths.p3117a500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_768" />
          <path clipRule="evenodd" d={svgPaths.p165e1900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_769" />
          <path clipRule="evenodd" d={svgPaths.p3ede3900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_770" />
          <path clipRule="evenodd" d={svgPaths.p3f1eaa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_771" />
          <path clipRule="evenodd" d={svgPaths.pad8bd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_772" />
          <path clipRule="evenodd" d={svgPaths.p26317c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_773" />
          <path clipRule="evenodd" d={svgPaths.p1bce9500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_774" />
          <path clipRule="evenodd" d={svgPaths.p2729ba00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_775" />
          <path clipRule="evenodd" d={svgPaths.pee9b880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_776" />
          <path clipRule="evenodd" d={svgPaths.p3565900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_777" />
          <path clipRule="evenodd" d={svgPaths.p39751400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_778" />
          <path clipRule="evenodd" d={svgPaths.p3c823f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_779" />
          <path clipRule="evenodd" d={svgPaths.p14cccf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_780" />
          <path clipRule="evenodd" d={svgPaths.p3c424e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_781" />
          <path clipRule="evenodd" d={svgPaths.p2b7cef40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_782" />
          <path clipRule="evenodd" d={svgPaths.p1d9cde00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_783" />
          <path clipRule="evenodd" d={svgPaths.p2c95a500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_784" />
          <path clipRule="evenodd" d={svgPaths.pb1c9b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_785" />
          <path clipRule="evenodd" d={svgPaths.p1a841080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_786" />
          <path clipRule="evenodd" d={svgPaths.p2b7d2080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_787" />
          <path clipRule="evenodd" d={svgPaths.p38d94cc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_788" />
          <path clipRule="evenodd" d={svgPaths.pbe73c70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_789" />
          <path clipRule="evenodd" d={svgPaths.p2a73aa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_790" />
          <path clipRule="evenodd" d={svgPaths.p353a1cc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_791" />
          <path clipRule="evenodd" d={svgPaths.p3871fa80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_792" />
          <path clipRule="evenodd" d={svgPaths.p27f7fe00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_793" />
          <path clipRule="evenodd" d={svgPaths.p1bf94400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_794" />
          <path clipRule="evenodd" d={svgPaths.pa64b800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_795" />
          <path clipRule="evenodd" d={svgPaths.p312c5700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_796" />
          <path clipRule="evenodd" d={svgPaths.p3b242880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_797" />
          <path clipRule="evenodd" d={svgPaths.p37d2872} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_798" />
          <path clipRule="evenodd" d={svgPaths.p7b24cc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_799" />
          <path clipRule="evenodd" d={svgPaths.p18ce0370} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_800" />
          <path clipRule="evenodd" d={svgPaths.p339bf000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_801" />
          <path clipRule="evenodd" d={svgPaths.p376bc180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_802" />
          <path clipRule="evenodd" d={svgPaths.pd51dc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_803" />
          <path clipRule="evenodd" d={svgPaths.p218a8480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_804" />
          <path clipRule="evenodd" d={svgPaths.pab32b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_805" />
          <path clipRule="evenodd" d={svgPaths.p27a8a700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_806" />
          <path clipRule="evenodd" d={svgPaths.p1bfb5f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_807" />
          <path clipRule="evenodd" d={svgPaths.p294b4700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_808" />
          <path clipRule="evenodd" d={svgPaths.pd23fa80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_809" />
          <path clipRule="evenodd" d={svgPaths.p2b52e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_810" />
          <path clipRule="evenodd" d={svgPaths.pd54d9e0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_811" />
          <path clipRule="evenodd" d={svgPaths.p1e3b9400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_812" />
          <path clipRule="evenodd" d={svgPaths.p908b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_813" />
          <path clipRule="evenodd" d={svgPaths.pe026a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_814" />
          <path clipRule="evenodd" d={svgPaths.p3ba75480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_815" />
          <path clipRule="evenodd" d={svgPaths.p35e87880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_816" />
          <path clipRule="evenodd" d={svgPaths.p3105edf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_817" />
          <path clipRule="evenodd" d={svgPaths.p1c99b700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_818" />
          <path clipRule="evenodd" d={svgPaths.p23a44e70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_819" />
          <path clipRule="evenodd" d={svgPaths.p2b87d080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_820" />
          <path clipRule="evenodd" d={svgPaths.p20015500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_821" />
          <path clipRule="evenodd" d={svgPaths.p354df00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_822" />
          <path clipRule="evenodd" d={svgPaths.p3f9e6f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_823" />
          <path clipRule="evenodd" d={svgPaths.p2bb22000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_824" />
          <path clipRule="evenodd" d={svgPaths.p8d7100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_825" />
          <path clipRule="evenodd" d={svgPaths.p38d52bc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_826" />
          <path clipRule="evenodd" d={svgPaths.p7348780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_827" />
          <path clipRule="evenodd" d={svgPaths.p2d5cc280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_828" />
          <path clipRule="evenodd" d={svgPaths.p36780c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_829" />
          <path clipRule="evenodd" d={svgPaths.p73f3680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_830" />
          <path clipRule="evenodd" d={svgPaths.p12041b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_831" />
          <path clipRule="evenodd" d={svgPaths.p24c30700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_832" />
          <path clipRule="evenodd" d={svgPaths.p967fb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_833" />
          <path clipRule="evenodd" d={svgPaths.p5353700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_834" />
          <path clipRule="evenodd" d={svgPaths.p2e71d800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_835" />
          <path clipRule="evenodd" d={svgPaths.p3ea0d600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_836" />
          <path clipRule="evenodd" d={svgPaths.p4cfe900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_837" />
          <path clipRule="evenodd" d={svgPaths.p1e3967f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_838" />
          <path clipRule="evenodd" d={svgPaths.p1c896800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_839" />
          <path clipRule="evenodd" d={svgPaths.p3c1b6b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_840" />
          <path clipRule="evenodd" d={svgPaths.p1ead9000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_841" />
          <path clipRule="evenodd" d={svgPaths.p155eb300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_842" />
          <path clipRule="evenodd" d={svgPaths.p2cfcdc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_843" />
          <path clipRule="evenodd" d={svgPaths.p28972300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_844" />
          <path clipRule="evenodd" d={svgPaths.p13a049f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_845" />
          <path clipRule="evenodd" d={svgPaths.p14971d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_846" />
          <path clipRule="evenodd" d={svgPaths.p32d83100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_847" />
          <path clipRule="evenodd" d={svgPaths.p25c6c700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_848" />
          <path clipRule="evenodd" d={svgPaths.p2f538f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_849" />
          <path clipRule="evenodd" d={svgPaths.p3eefcf00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_850" />
          <path clipRule="evenodd" d={svgPaths.p3b87db00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_851" />
          <path clipRule="evenodd" d={svgPaths.p23368800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_852" />
          <path clipRule="evenodd" d={svgPaths.p1d6ebf80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_853" />
          <path clipRule="evenodd" d={svgPaths.p2209de00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_854" />
          <path clipRule="evenodd" d={svgPaths.p2ea0aa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_855" />
          <path clipRule="evenodd" d={svgPaths.p26f33500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_856" />
          <path clipRule="evenodd" d={svgPaths.p25c07f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_857" />
          <path clipRule="evenodd" d={svgPaths.p1e0cadf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_858" />
          <path clipRule="evenodd" d={svgPaths.p9826100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_859" />
          <path clipRule="evenodd" d={svgPaths.pdaf7400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_860" />
          <path clipRule="evenodd" d={svgPaths.p270f9f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_861" />
          <path clipRule="evenodd" d={svgPaths.p375bd400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_862" />
          <path clipRule="evenodd" d={svgPaths.p145ff600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_863" />
          <path clipRule="evenodd" d={svgPaths.p2bcfa880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_864" />
          <path clipRule="evenodd" d={svgPaths.p3a418c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_865" />
          <path clipRule="evenodd" d={svgPaths.pf546700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_866" />
          <path clipRule="evenodd" d={svgPaths.p2db9c680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_867" />
          <path clipRule="evenodd" d={svgPaths.p375a0520} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_868" />
          <path clipRule="evenodd" d={svgPaths.p19d53080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_869" />
          <path clipRule="evenodd" d={svgPaths.p351db300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_870" />
          <path clipRule="evenodd" d={svgPaths.p5f27700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_871" />
          <path clipRule="evenodd" d={svgPaths.p13e4480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_872" />
          <path clipRule="evenodd" d={svgPaths.p30d22040} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_873" />
          <path clipRule="evenodd" d={svgPaths.p1058c180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_874" />
          <path clipRule="evenodd" d={svgPaths.p3cd62480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_875" />
          <path clipRule="evenodd" d={svgPaths.p29637ad0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_876" />
          <path clipRule="evenodd" d={svgPaths.p2e670200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_877" />
          <path clipRule="evenodd" d={svgPaths.p3efb200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_878" />
          <path clipRule="evenodd" d={svgPaths.p1f3a0b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_879" />
          <path clipRule="evenodd" d={svgPaths.p9daef80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_880" />
          <path clipRule="evenodd" d={svgPaths.p3c73ec00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_881" />
          <path clipRule="evenodd" d={svgPaths.p1c8db980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_882" />
          <path clipRule="evenodd" d={svgPaths.p356edc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_883" />
          <path clipRule="evenodd" d={svgPaths.p21cfe900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_884" />
          <path clipRule="evenodd" d={svgPaths.p13c44700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_885" />
          <path clipRule="evenodd" d={svgPaths.pee2d800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_886" />
          <path clipRule="evenodd" d={svgPaths.p33e96e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_887" />
          <path clipRule="evenodd" d={svgPaths.pc839700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_888" />
          <path clipRule="evenodd" d={svgPaths.p16d000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_889" />
          <path clipRule="evenodd" d={svgPaths.p3e41eb80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_890" />
          <path clipRule="evenodd" d={svgPaths.pabc400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_891" />
          <path clipRule="evenodd" d={svgPaths.pe1b8a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_892" />
          <path clipRule="evenodd" d={svgPaths.p3550f400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_893" />
          <path clipRule="evenodd" d={svgPaths.pa20cb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_894" />
          <path clipRule="evenodd" d={svgPaths.p200dd390} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_895" />
          <path clipRule="evenodd" d={svgPaths.peb3900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_896" />
          <path clipRule="evenodd" d={svgPaths.p4acaa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_897" />
          <path clipRule="evenodd" d={svgPaths.p37e4ea00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_898" />
          <path clipRule="evenodd" d={svgPaths.p27ba7e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_899" />
          <path clipRule="evenodd" d={svgPaths.p3ba81600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_900" />
          <path clipRule="evenodd" d={svgPaths.p107c0680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_901" />
          <path clipRule="evenodd" d={svgPaths.p137f6f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_902" />
          <path clipRule="evenodd" d={svgPaths.p2cbf7300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_903" />
          <path clipRule="evenodd" d={svgPaths.p332f700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_904" />
          <path clipRule="evenodd" d={svgPaths.p3605fb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_905" />
          <path clipRule="evenodd" d={svgPaths.p3b2d4f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_906" />
          <path clipRule="evenodd" d={svgPaths.p145d6d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_907" />
          <path clipRule="evenodd" d={svgPaths.p3cf3a500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_908" />
          <path clipRule="evenodd" d={svgPaths.pa599bc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_909" />
          <path clipRule="evenodd" d={svgPaths.p36fea300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_910" />
          <path clipRule="evenodd" d={svgPaths.p3d856f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_911" />
          <path clipRule="evenodd" d={svgPaths.p2ee3c880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_912" />
          <path clipRule="evenodd" d={svgPaths.p39eb2f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_913" />
          <path clipRule="evenodd" d={svgPaths.p3fcafd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_914" />
          <path clipRule="evenodd" d={svgPaths.p2b495900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_915" />
          <path clipRule="evenodd" d={svgPaths.p2f15f900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_916" />
          <path clipRule="evenodd" d={svgPaths.p23502200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_917" />
          <path clipRule="evenodd" d={svgPaths.p3a726100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_918" />
          <path clipRule="evenodd" d={svgPaths.pd39d000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_919" />
          <path clipRule="evenodd" d={svgPaths.p1db109f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_920" />
          <path clipRule="evenodd" d={svgPaths.p30824900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_921" />
          <path clipRule="evenodd" d={svgPaths.pe873f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_922" />
          <path clipRule="evenodd" d={svgPaths.p15f58200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_923" />
          <path clipRule="evenodd" d={svgPaths.p219b1900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_924" />
          <path clipRule="evenodd" d={svgPaths.p3b3cb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_925" />
          <path clipRule="evenodd" d={svgPaths.p29da2600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_926" />
          <path clipRule="evenodd" d={svgPaths.p19162080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_927" />
          <path clipRule="evenodd" d={svgPaths.p23b9b480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_928" />
          <path clipRule="evenodd" d={svgPaths.p4dd4e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_929" />
          <path clipRule="evenodd" d={svgPaths.p29463f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_930" />
          <path clipRule="evenodd" d={svgPaths.p26632580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_931" />
          <path clipRule="evenodd" d={svgPaths.p215b7300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_932" />
          <path clipRule="evenodd" d={svgPaths.p7d16d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_933" />
          <path clipRule="evenodd" d={svgPaths.p251c5e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_934" />
          <path clipRule="evenodd" d={svgPaths.p382c3800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_935" />
          <path clipRule="evenodd" d={svgPaths.p219e1680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_936" />
          <path clipRule="evenodd" d={svgPaths.pe52bb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_937" />
          <path clipRule="evenodd" d={svgPaths.p2a82de80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_938" />
          <path clipRule="evenodd" d={svgPaths.p3e765000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_939" />
          <path clipRule="evenodd" d={svgPaths.p3d54a100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_940" />
          <path clipRule="evenodd" d={svgPaths.p1e335100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_941" />
          <path clipRule="evenodd" d={svgPaths.p1b194380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_942" />
          <path clipRule="evenodd" d={svgPaths.p2ba64a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_943" />
          <path clipRule="evenodd" d={svgPaths.pf698d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_944" />
          <path clipRule="evenodd" d={svgPaths.p34f61ff0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_945" />
          <path clipRule="evenodd" d={svgPaths.p24242500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_946" />
          <path clipRule="evenodd" d={svgPaths.p39381600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_947" />
          <path clipRule="evenodd" d={svgPaths.pa612980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_948" />
          <path clipRule="evenodd" d={svgPaths.p1226fd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_949" />
          <path clipRule="evenodd" d={svgPaths.p306d5980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_950" />
          <path clipRule="evenodd" d={svgPaths.p1af30800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_951" />
          <path clipRule="evenodd" d={svgPaths.p27919100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_952" />
          <path clipRule="evenodd" d={svgPaths.p2deba480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_953" />
          <path clipRule="evenodd" d={svgPaths.p18626280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_954" />
          <path clipRule="evenodd" d={svgPaths.p258f0700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_955" />
          <path clipRule="evenodd" d={svgPaths.p9f24700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_956" />
          <path clipRule="evenodd" d={svgPaths.p134543c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_957" />
          <path clipRule="evenodd" d={svgPaths.pf3bed00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_958" />
          <path clipRule="evenodd" d={svgPaths.p2eda9600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_959" />
          <path clipRule="evenodd" d={svgPaths.pa4de600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_960" />
          <path clipRule="evenodd" d={svgPaths.p39590b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_961" />
          <path clipRule="evenodd" d={svgPaths.p33707600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_962" />
          <path clipRule="evenodd" d={svgPaths.p1d615700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_963" />
          <path clipRule="evenodd" d={svgPaths.p2b6a900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_964" />
          <path clipRule="evenodd" d={svgPaths.p3d463e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_965" />
          <path clipRule="evenodd" d={svgPaths.p2312a100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_966" />
          <path clipRule="evenodd" d={svgPaths.p3da53b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_967" />
          <path clipRule="evenodd" d={svgPaths.p23221f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_968" />
          <path clipRule="evenodd" d={svgPaths.p1305880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_969" />
          <path clipRule="evenodd" d={svgPaths.p328438b2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_970" />
          <path clipRule="evenodd" d={svgPaths.p6bf8580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_971" />
          <path clipRule="evenodd" d={svgPaths.p2c32c480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_972" />
          <path clipRule="evenodd" d={svgPaths.p12080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_973" />
          <path clipRule="evenodd" d={svgPaths.p39fe9c70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_974" />
          <path clipRule="evenodd" d={svgPaths.p3c97d280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_975" />
          <path clipRule="evenodd" d={svgPaths.p36770300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_976" />
          <path clipRule="evenodd" d={svgPaths.p5cb2400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_977" />
          <path clipRule="evenodd" d={svgPaths.p29cc4e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_978" />
          <path clipRule="evenodd" d={svgPaths.p24e27a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_979" />
          <path clipRule="evenodd" d={svgPaths.p2dea1900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_980" />
          <path clipRule="evenodd" d={svgPaths.p1ccb9800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_981" />
          <path clipRule="evenodd" d={svgPaths.p13440680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_982" />
          <path clipRule="evenodd" d={svgPaths.p2de36280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_983" />
          <path clipRule="evenodd" d={svgPaths.p1bf45e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_984" />
          <path clipRule="evenodd" d={svgPaths.p15280f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_985" />
          <path clipRule="evenodd" d={svgPaths.p1eb2fc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_986" />
          <path clipRule="evenodd" d={svgPaths.p3939a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_987" />
          <path clipRule="evenodd" d={svgPaths.p19909080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_988" />
          <path clipRule="evenodd" d={svgPaths.p14df2800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_989" />
          <path clipRule="evenodd" d={svgPaths.p27f84900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_990" />
          <path clipRule="evenodd" d={svgPaths.p1e8f3280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_991" />
          <path clipRule="evenodd" d={svgPaths.p371f7a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_992" />
          <path clipRule="evenodd" d={svgPaths.pf5d300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_993" />
          <path clipRule="evenodd" d={svgPaths.pa7c2a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_994" />
          <path clipRule="evenodd" d={svgPaths.p14a98ef0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_995" />
          <path clipRule="evenodd" d={svgPaths.p44af600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_996" />
          <path clipRule="evenodd" d={svgPaths.p17f85600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_997" />
          <path clipRule="evenodd" d={svgPaths.p3bc3280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_998" />
          <path clipRule="evenodd" d={svgPaths.p26fccd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_999" />
          <path clipRule="evenodd" d={svgPaths.pe3a0d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1000" />
          <path clipRule="evenodd" d={svgPaths.p2d6392b2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1001" />
          <path clipRule="evenodd" d={svgPaths.p190e3400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1002" />
          <path clipRule="evenodd" d={svgPaths.p305a380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1003" />
          <path clipRule="evenodd" d={svgPaths.pfc08600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1004" />
          <path clipRule="evenodd" d={svgPaths.p36092100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1005" />
          <path clipRule="evenodd" d={svgPaths.p23b8a7c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1006" />
          <path clipRule="evenodd" d={svgPaths.p3a4d0b70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1007" />
          <path clipRule="evenodd" d={svgPaths.p2b17d000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1008" />
          <path clipRule="evenodd" d={svgPaths.p1ae22880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1009" />
          <path clipRule="evenodd" d={svgPaths.p3ae37980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1010" />
          <path clipRule="evenodd" d={svgPaths.p21611e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1011" />
          <path clipRule="evenodd" d={svgPaths.p116fac40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1012" />
          <path clipRule="evenodd" d={svgPaths.p6a64300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1013" />
          <path clipRule="evenodd" d={svgPaths.p16961900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1014" />
          <path clipRule="evenodd" d={svgPaths.p20ed9e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1015" />
          <path clipRule="evenodd" d={svgPaths.pba52100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1016" />
          <path clipRule="evenodd" d={svgPaths.pec7a6c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1017" />
          <path clipRule="evenodd" d={svgPaths.p241cb700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1018" />
          <path clipRule="evenodd" d={svgPaths.p2492300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1019" />
          <path clipRule="evenodd" d={svgPaths.p2e32de00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1020" />
          <path clipRule="evenodd" d={svgPaths.p25bb8100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1021" />
          <path clipRule="evenodd" d={svgPaths.p25ef0600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1022" />
          <path clipRule="evenodd" d={svgPaths.p5272e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1023" />
          <path clipRule="evenodd" d={svgPaths.p8680900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1024" />
          <path clipRule="evenodd" d={svgPaths.p1714ccc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1025" />
          <path clipRule="evenodd" d={svgPaths.p5bef6c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1026" />
          <path clipRule="evenodd" d={svgPaths.p10d00200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1027" />
          <path clipRule="evenodd" d={svgPaths.p3e330b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1028" />
          <path clipRule="evenodd" d={svgPaths.pa853d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1029" />
          <path clipRule="evenodd" d={svgPaths.p33924b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1030" />
          <path clipRule="evenodd" d={svgPaths.p18893600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1031" />
          <path clipRule="evenodd" d={svgPaths.pc167800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1032" />
          <path clipRule="evenodd" d={svgPaths.p1933f800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1033" />
          <path clipRule="evenodd" d={svgPaths.p26aa2b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1034" />
          <path clipRule="evenodd" d={svgPaths.pf75300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1035" />
          <path clipRule="evenodd" d={svgPaths.p24e7e000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1036" />
          <path clipRule="evenodd" d={svgPaths.p3fd85f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1037" />
          <path clipRule="evenodd" d={svgPaths.p2eef9880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1038" />
          <path clipRule="evenodd" d={svgPaths.p1a3b2c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1039" />
          <path clipRule="evenodd" d={svgPaths.p9e2e600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1040" />
          <path clipRule="evenodd" d={svgPaths.p3e3cc780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1041" />
          <path clipRule="evenodd" d={svgPaths.p1f8d0500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1042" />
          <path clipRule="evenodd" d={svgPaths.p19ed7cc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1043" />
          <path clipRule="evenodd" d={svgPaths.p139bcf80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1044" />
          <path clipRule="evenodd" d={svgPaths.p23f03280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1045" />
          <path clipRule="evenodd" d={svgPaths.p9acf700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1046" />
          <path clipRule="evenodd" d={svgPaths.pc2a1880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1047" />
          <path clipRule="evenodd" d={svgPaths.p5fa7f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1048" />
          <path clipRule="evenodd" d={svgPaths.p29a7c1f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1049" />
          <path clipRule="evenodd" d={svgPaths.p33661500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1050" />
          <path clipRule="evenodd" d={svgPaths.pd59fd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1051" />
          <path clipRule="evenodd" d={svgPaths.p1ce86880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1052" />
          <path clipRule="evenodd" d={svgPaths.p21c515f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1053" />
          <path clipRule="evenodd" d={svgPaths.p35fb000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1054" />
          <path clipRule="evenodd" d={svgPaths.p22ee0400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1055" />
          <path clipRule="evenodd" d={svgPaths.p3f24fa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1056" />
          <path clipRule="evenodd" d={svgPaths.p220f47c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1057" />
          <path clipRule="evenodd" d={svgPaths.p7d2db00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1058" />
          <path clipRule="evenodd" d={svgPaths.p263324f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1059" />
          <path clipRule="evenodd" d={svgPaths.p5b40280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1060" />
          <path clipRule="evenodd" d={svgPaths.p3d240680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1061" />
          <path clipRule="evenodd" d={svgPaths.p2e883f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1062" />
          <path clipRule="evenodd" d={svgPaths.p1f08f380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1063" />
          <path clipRule="evenodd" d={svgPaths.p180c0c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1064" />
          <path clipRule="evenodd" d={svgPaths.pc291380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1065" />
          <path clipRule="evenodd" d={svgPaths.p19eee280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1066" />
          <path clipRule="evenodd" d={svgPaths.p4fbc300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1067" />
          <path clipRule="evenodd" d={svgPaths.p2168d580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1068" />
          <path clipRule="evenodd" d={svgPaths.p3e1d1c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1069" />
          <path clipRule="evenodd" d={svgPaths.p1e89cb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1070" />
          <path clipRule="evenodd" d={svgPaths.p2880e980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1071" />
          <path clipRule="evenodd" d={svgPaths.p36f3d380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1072" />
          <path clipRule="evenodd" d={svgPaths.p2309a380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1073" />
          <path clipRule="evenodd" d={svgPaths.p35b2aa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1074" />
          <path clipRule="evenodd" d={svgPaths.p26b0b980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1075" />
          <path clipRule="evenodd" d={svgPaths.p4dd9a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1076" />
          <path clipRule="evenodd" d={svgPaths.pf12cdf2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1077" />
          <path clipRule="evenodd" d={svgPaths.pe3bd900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1078" />
          <path clipRule="evenodd" d={svgPaths.p35807e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1079" />
          <path clipRule="evenodd" d={svgPaths.p38fecd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1080" />
          <path clipRule="evenodd" d={svgPaths.p36e19500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1081" />
          <path clipRule="evenodd" d={svgPaths.pc945880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1082" />
          <path clipRule="evenodd" d={svgPaths.p1cf3c800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1083" />
          <path clipRule="evenodd" d={svgPaths.p14d79600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1084" />
          <path clipRule="evenodd" d={svgPaths.p270f9440} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1085" />
          <path clipRule="evenodd" d={svgPaths.p270e1890} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1086" />
          <path clipRule="evenodd" d={svgPaths.p251f9500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1087" />
          <path clipRule="evenodd" d={svgPaths.p1cbf7b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1088" />
          <path clipRule="evenodd" d={svgPaths.p332bfb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1089" />
          <path clipRule="evenodd" d={svgPaths.p2415a380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1090" />
          <path clipRule="evenodd" d={svgPaths.p3ee47000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1091" />
          <path clipRule="evenodd" d={svgPaths.p1905d200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1092" />
          <path clipRule="evenodd" d={svgPaths.p1af03580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1093" />
          <path clipRule="evenodd" d={svgPaths.p30aa8500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1094" />
          <path clipRule="evenodd" d={svgPaths.p29063900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1095" />
          <path clipRule="evenodd" d={svgPaths.p6d58c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1096" />
          <path clipRule="evenodd" d={svgPaths.p16044e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1097" />
          <path clipRule="evenodd" d={svgPaths.p1cfd9700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1098" />
          <path clipRule="evenodd" d={svgPaths.p20347904} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1099" />
          <path clipRule="evenodd" d={svgPaths.p5b29280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1100" />
          <path clipRule="evenodd" d={svgPaths.p27e4e780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1101" />
          <path clipRule="evenodd" d={svgPaths.p2bd41e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1102" />
          <path clipRule="evenodd" d={svgPaths.p34077f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1103" />
          <path clipRule="evenodd" d={svgPaths.p1967a780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1104" />
          <path clipRule="evenodd" d={svgPaths.p24d8f400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1105" />
          <path clipRule="evenodd" d={svgPaths.p1bef0600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1106" />
          <path clipRule="evenodd" d={svgPaths.pe285480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1107" />
          <path clipRule="evenodd" d={svgPaths.p234ed200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1108" />
          <path clipRule="evenodd" d={svgPaths.p1eca8200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1109" />
          <path clipRule="evenodd" d={svgPaths.p2aaed500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1110" />
          <path clipRule="evenodd" d={svgPaths.p123ec700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1111" />
          <path clipRule="evenodd" d={svgPaths.p3a0a0500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1112" />
          <path clipRule="evenodd" d={svgPaths.p31a4100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1113" />
          <path clipRule="evenodd" d={svgPaths.pfc6b700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1114" />
          <path clipRule="evenodd" d={svgPaths.p1fd47400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1115" />
          <path clipRule="evenodd" d={svgPaths.p1e0a4a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1116" />
          <path clipRule="evenodd" d={svgPaths.p36224400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1117" />
          <path clipRule="evenodd" d={svgPaths.p1ff14780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1118" />
          <path clipRule="evenodd" d={svgPaths.p217f7800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1119" />
          <path clipRule="evenodd" d={svgPaths.p1aea80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1120" />
          <path clipRule="evenodd" d={svgPaths.p2c921300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1121" />
          <path clipRule="evenodd" d={svgPaths.p1bd5d700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1122" />
          <path clipRule="evenodd" d={svgPaths.p3617b100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1123" />
          <path clipRule="evenodd" d={svgPaths.p338baa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1124" />
          <path clipRule="evenodd" d={svgPaths.p1a44d100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1125" />
          <path clipRule="evenodd" d={svgPaths.p3fdc180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1126" />
          <path clipRule="evenodd" d={svgPaths.pb33a100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1127" />
          <path clipRule="evenodd" d={svgPaths.p3e58d500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1128" />
          <path clipRule="evenodd" d={svgPaths.p2cf11b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1129" />
          <path clipRule="evenodd" d={svgPaths.p3f3f69b2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1130" />
          <path clipRule="evenodd" d={svgPaths.p1a836000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1131" />
          <path clipRule="evenodd" d={svgPaths.p1d81e72} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1132" />
          <path clipRule="evenodd" d={svgPaths.p2396ed00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1133" />
          <path clipRule="evenodd" d={svgPaths.p1d95ad80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1134" />
          <path clipRule="evenodd" d={svgPaths.p35d5d690} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1135" />
          <path clipRule="evenodd" d={svgPaths.pf0b4780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1136" />
          <path clipRule="evenodd" d={svgPaths.p23ea2500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1137" />
          <path clipRule="evenodd" d={svgPaths.p87da900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1138" />
          <path clipRule="evenodd" d={svgPaths.p38d6b200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1139" />
          <path clipRule="evenodd" d={svgPaths.p3495b8f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1140" />
          <path clipRule="evenodd" d={svgPaths.p20863b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1141" />
          <path clipRule="evenodd" d={svgPaths.p2f8f3100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1142" />
          <path clipRule="evenodd" d={svgPaths.pef36300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1143" />
          <path clipRule="evenodd" d={svgPaths.p9783100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1144" />
          <path clipRule="evenodd" d={svgPaths.p13b55700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1145" />
          <path clipRule="evenodd" d={svgPaths.p25ab680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1146" />
          <path clipRule="evenodd" d={svgPaths.pde3c900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1147" />
          <path clipRule="evenodd" d={svgPaths.p15b8df00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1148" />
          <path clipRule="evenodd" d={svgPaths.p21151900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1149" />
          <path clipRule="evenodd" d={svgPaths.p315eda00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1150" />
          <path clipRule="evenodd" d={svgPaths.p2a867300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1151" />
          <path clipRule="evenodd" d={svgPaths.p2b275300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1152" />
          <path clipRule="evenodd" d={svgPaths.p3ef20af0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1153" />
          <path clipRule="evenodd" d={svgPaths.p368c6c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1154" />
          <path clipRule="evenodd" d={svgPaths.pbce44f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1155" />
          <path clipRule="evenodd" d={svgPaths.p2aa4e200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1156" />
          <path clipRule="evenodd" d={svgPaths.p478b380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1157" />
          <path clipRule="evenodd" d={svgPaths.p3a010f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1158" />
          <path clipRule="evenodd" d={svgPaths.p1fd6e480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1159" />
          <path clipRule="evenodd" d={svgPaths.p1a2e1d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1160" />
          <path clipRule="evenodd" d={svgPaths.p37a56c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1161" />
          <path clipRule="evenodd" d={svgPaths.p22e75100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1162" />
          <path clipRule="evenodd" d={svgPaths.p37062480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1163" />
          <path clipRule="evenodd" d={svgPaths.p3f3abf00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1164" />
          <path clipRule="evenodd" d={svgPaths.p1198e600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1165" />
          <path clipRule="evenodd" d={svgPaths.p2a91aa80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1166" />
          <path clipRule="evenodd" d={svgPaths.p3083ab00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1167" />
          <path clipRule="evenodd" d={svgPaths.p2f79d900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1168" />
          <path clipRule="evenodd" d={svgPaths.p33d2fe70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1169" />
          <path clipRule="evenodd" d={svgPaths.p3d1caa80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1170" />
          <path clipRule="evenodd" d={svgPaths.p22328500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1171" />
          <path clipRule="evenodd" d={svgPaths.p32360072} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1172" />
          <path clipRule="evenodd" d={svgPaths.p28b08340} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1173" />
          <path clipRule="evenodd" d={svgPaths.p2747ae00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1174" />
          <path clipRule="evenodd" d={svgPaths.p303af800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1175" />
          <path clipRule="evenodd" d={svgPaths.p1ffe0880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1176" />
          <path clipRule="evenodd" d={svgPaths.p2307ce00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1177" />
          <path clipRule="evenodd" d={svgPaths.p3a7c780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1178" />
          <path clipRule="evenodd" d={svgPaths.p2f59ef80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1179" />
          <path clipRule="evenodd" d={svgPaths.p22479480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1180" />
          <path clipRule="evenodd" d={svgPaths.p51f91c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1181" />
          <path clipRule="evenodd" d={svgPaths.p33fb080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1182" />
          <path clipRule="evenodd" d={svgPaths.pd006900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1183" />
          <path clipRule="evenodd" d={svgPaths.p1f7c4400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1184" />
          <path clipRule="evenodd" d={svgPaths.pf00b400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1185" />
          <path clipRule="evenodd" d={svgPaths.p3e3eba00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1186" />
          <path clipRule="evenodd" d={svgPaths.p2477ab00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1187" />
          <path clipRule="evenodd" d={svgPaths.p3adca900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1188" />
          <path clipRule="evenodd" d={svgPaths.p2c318d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1189" />
          <path clipRule="evenodd" d={svgPaths.p462fa80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1190" />
          <path clipRule="evenodd" d={svgPaths.p37a7ec80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1191" />
          <path clipRule="evenodd" d={svgPaths.p30784b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1192" />
          <path clipRule="evenodd" d={svgPaths.p13e4b600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1193" />
          <path clipRule="evenodd" d={svgPaths.p3704d000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1194" />
          <path clipRule="evenodd" d={svgPaths.pbb42d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1195" />
          <path clipRule="evenodd" d={svgPaths.p7b580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1196" />
          <path clipRule="evenodd" d={svgPaths.p39087a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1197" />
          <path clipRule="evenodd" d={svgPaths.p1b116000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1198" />
          <path clipRule="evenodd" d={svgPaths.p15223900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1199" />
          <path clipRule="evenodd" d={svgPaths.p11ad4f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1200" />
          <path clipRule="evenodd" d={svgPaths.p14fb6100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1201" />
          <path clipRule="evenodd" d={svgPaths.p37fea400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1202" />
          <path clipRule="evenodd" d={svgPaths.p1afac800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1203" />
          <path clipRule="evenodd" d={svgPaths.p1991100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1204" />
          <path clipRule="evenodd" d={svgPaths.p4a66300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1205" />
          <path clipRule="evenodd" d={svgPaths.p1c6fa300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1206" />
          <path clipRule="evenodd" d={svgPaths.p20bc9780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1207" />
          <path clipRule="evenodd" d={svgPaths.p24690100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1208" />
          <path clipRule="evenodd" d={svgPaths.p2bdcb780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1209" />
          <path clipRule="evenodd" d={svgPaths.p2a1c3000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1210" />
          <path clipRule="evenodd" d={svgPaths.p3f108a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1211" />
          <path clipRule="evenodd" d={svgPaths.p36897bf2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1212" />
          <path clipRule="evenodd" d={svgPaths.p3da44ef0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1213" />
          <path clipRule="evenodd" d={svgPaths.p1fe1df1} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1214" />
          <path clipRule="evenodd" d={svgPaths.pa25480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1215" />
          <path clipRule="evenodd" d={svgPaths.p1da33780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1216" />
          <path clipRule="evenodd" d={svgPaths.pd6bf700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1217" />
          <path clipRule="evenodd" d={svgPaths.p15b83e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1218" />
          <path clipRule="evenodd" d={svgPaths.p1670fb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1219" />
          <path clipRule="evenodd" d={svgPaths.p39bba9c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1220" />
          <path clipRule="evenodd" d={svgPaths.p13edf900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1221" />
          <path clipRule="evenodd" d={svgPaths.p869a600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1222" />
          <path clipRule="evenodd" d={svgPaths.p6e31d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1223" />
          <path clipRule="evenodd" d={svgPaths.p1fc57ff0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1224" />
          <path clipRule="evenodd" d={svgPaths.p22554000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1225" />
          <path clipRule="evenodd" d={svgPaths.p3620700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1226" />
          <path clipRule="evenodd" d={svgPaths.p2ec89f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1227" />
          <path clipRule="evenodd" d={svgPaths.pd5c4ef0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1228" />
          <path clipRule="evenodd" d={svgPaths.p25e70800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1229" />
          <path clipRule="evenodd" d={svgPaths.p18d3640} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1230" />
          <path clipRule="evenodd" d={svgPaths.pd2c0b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1231" />
          <path clipRule="evenodd" d={svgPaths.p13a7ae00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1232" />
          <path clipRule="evenodd" d={svgPaths.p23dad500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1233" />
          <path clipRule="evenodd" d={svgPaths.p2f97df00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1234" />
          <path clipRule="evenodd" d={svgPaths.p13bf8480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1235" />
          <path clipRule="evenodd" d={svgPaths.p39b9b0b0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1236" />
          <path clipRule="evenodd" d={svgPaths.p3adaa700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1237" />
          <path clipRule="evenodd" d={svgPaths.p136d0500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1238" />
          <path clipRule="evenodd" d={svgPaths.p1f026b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1239" />
          <path clipRule="evenodd" d={svgPaths.p213ae80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1240" />
          <path clipRule="evenodd" d={svgPaths.p4a05af0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1241" />
          <path clipRule="evenodd" d={svgPaths.p2b339080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1242" />
          <path clipRule="evenodd" d={svgPaths.p1c3daff1} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1243" />
          <path clipRule="evenodd" d={svgPaths.p2a3ee300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1244" />
          <path clipRule="evenodd" d={svgPaths.p13dd9000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1245" />
          <path clipRule="evenodd" d={svgPaths.p23582100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1246" />
          <path clipRule="evenodd" d={svgPaths.p8342500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1247" />
          <path clipRule="evenodd" d={svgPaths.p22f4bd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1248" />
          <path clipRule="evenodd" d={svgPaths.p1b936a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1249" />
          <path clipRule="evenodd" d={svgPaths.p1771ff00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1250" />
          <path clipRule="evenodd" d={svgPaths.p3533b700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1251" />
          <path clipRule="evenodd" d={svgPaths.pf2c6d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1252" />
          <path clipRule="evenodd" d={svgPaths.p2ed26400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1253" />
          <path clipRule="evenodd" d={svgPaths.p361c2c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1254" />
          <path clipRule="evenodd" d={svgPaths.p1a4fe480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1255" />
          <path clipRule="evenodd" d={svgPaths.pb3bc6f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1256" />
          <path clipRule="evenodd" d={svgPaths.p2642a880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1257" />
          <path clipRule="evenodd" d={svgPaths.p613ba80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1258" />
          <path clipRule="evenodd" d={svgPaths.p2744b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1259" />
          <path clipRule="evenodd" d={svgPaths.p137fd900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1260" />
          <path clipRule="evenodd" d={svgPaths.p33efc200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1261" />
          <path clipRule="evenodd" d={svgPaths.p209c940} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1262" />
          <path clipRule="evenodd" d={svgPaths.p861f600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1263" />
          <path clipRule="evenodd" d={svgPaths.p9e3d500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1264" />
          <path clipRule="evenodd" d={svgPaths.p2adf4500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1265" />
          <path clipRule="evenodd" d={svgPaths.p3c44a100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1266" />
          <path clipRule="evenodd" d={svgPaths.p3b73c5f1} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1267" />
          <path clipRule="evenodd" d={svgPaths.p2736e4f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1268" />
          <path clipRule="evenodd" d={svgPaths.p16628600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1269" />
          <path clipRule="evenodd" d={svgPaths.p1221c500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1270" />
          <path clipRule="evenodd" d={svgPaths.p1fffba80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1271" />
          <path clipRule="evenodd" d={svgPaths.p319b8300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1272" />
          <path clipRule="evenodd" d={svgPaths.p20287200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1273" />
          <path clipRule="evenodd" d={svgPaths.p530ae00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1274" />
          <path clipRule="evenodd" d={svgPaths.p3958280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1275" />
          <path clipRule="evenodd" d={svgPaths.paf94700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1276" />
          <path clipRule="evenodd" d={svgPaths.pbb2f100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1277" />
          <path clipRule="evenodd" d={svgPaths.pec5d200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1278" />
          <path clipRule="evenodd" d={svgPaths.p1fd4f880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1279" />
          <path clipRule="evenodd" d={svgPaths.p2ee94780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1280" />
          <path clipRule="evenodd" d={svgPaths.p1e0c5c90} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1281" />
          <path clipRule="evenodd" d={svgPaths.pfc2d700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1282" />
          <path clipRule="evenodd" d={svgPaths.p21f56c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1283" />
          <path clipRule="evenodd" d={svgPaths.p2d968800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1284" />
          <path clipRule="evenodd" d={svgPaths.p2d3d8300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1285" />
          <path clipRule="evenodd" d={svgPaths.p2aea5e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1286" />
          <path clipRule="evenodd" d={svgPaths.p1bb53300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1287" />
          <path clipRule="evenodd" d={svgPaths.p3943d600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1288" />
          <path clipRule="evenodd" d={svgPaths.pb04a500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1289" />
          <path clipRule="evenodd" d={svgPaths.p328e75e0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1290" />
          <path clipRule="evenodd" d={svgPaths.p42cb980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1291" />
          <path clipRule="evenodd" d={svgPaths.p1f42fe80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1292" />
          <path clipRule="evenodd" d={svgPaths.p1cefa880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1293" />
          <path clipRule="evenodd" d={svgPaths.p24325a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1294" />
          <path clipRule="evenodd" d={svgPaths.p26925e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1295" />
          <path clipRule="evenodd" d={svgPaths.p2257bd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1296" />
          <path clipRule="evenodd" d={svgPaths.p26e8f380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1297" />
          <path clipRule="evenodd" d={svgPaths.p1d202b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1298" />
          <path clipRule="evenodd" d={svgPaths.pc154a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1299" />
          <path clipRule="evenodd" d={svgPaths.p32bcd200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1300" />
          <path clipRule="evenodd" d={svgPaths.p2a779400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1301" />
          <path clipRule="evenodd" d={svgPaths.p224c9a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1302" />
          <path clipRule="evenodd" d={svgPaths.p29f6d980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1303" />
          <path clipRule="evenodd" d={svgPaths.p273d2d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1304" />
          <path clipRule="evenodd" d={svgPaths.pa7bf500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1305" />
          <path clipRule="evenodd" d={svgPaths.p1ce90040} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1306" />
          <path clipRule="evenodd" d={svgPaths.p12d5aa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1307" />
          <path clipRule="evenodd" d={svgPaths.p14277400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1308" />
          <path clipRule="evenodd" d={svgPaths.p2da8b300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1309" />
          <path clipRule="evenodd" d={svgPaths.p151d7900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1310" />
          <path clipRule="evenodd" d={svgPaths.p125553f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1311" />
          <path clipRule="evenodd" d={svgPaths.p394a700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1312" />
          <path clipRule="evenodd" d={svgPaths.p21d39300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1313" />
          <path clipRule="evenodd" d={svgPaths.p2c85d830} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1314" />
          <path clipRule="evenodd" d={svgPaths.p3b691300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1315" />
          <path clipRule="evenodd" d={svgPaths.p3b754000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1316" />
          <path clipRule="evenodd" d={svgPaths.p5307400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1317" />
          <path clipRule="evenodd" d={svgPaths.p17937000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1318" />
          <path clipRule="evenodd" d={svgPaths.p1b08e200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1319" />
          <path clipRule="evenodd" d={svgPaths.pc7f9200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1320" />
          <path clipRule="evenodd" d={svgPaths.pa2b1200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1321" />
          <path clipRule="evenodd" d={svgPaths.p545fb71} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1322" />
          <path clipRule="evenodd" d={svgPaths.p108e3780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1323" />
          <path clipRule="evenodd" d={svgPaths.p1d482080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1324" />
          <path clipRule="evenodd" d={svgPaths.p3e72670} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1325" />
          <path clipRule="evenodd" d={svgPaths.p3507fc80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1326" />
          <path clipRule="evenodd" d={svgPaths.p3c88e140} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1327" />
          <path clipRule="evenodd" d={svgPaths.p3a30da00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1328" />
          <path clipRule="evenodd" d={svgPaths.p1509080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1329" />
          <path clipRule="evenodd" d={svgPaths.p32755200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1330" />
          <path clipRule="evenodd" d={svgPaths.p4d45200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1331" />
          <path clipRule="evenodd" d={svgPaths.p12d74b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1332" />
          <path clipRule="evenodd" d={svgPaths.p1205be00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1333" />
          <path clipRule="evenodd" d={svgPaths.p273c9f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1334" />
          <path clipRule="evenodd" d={svgPaths.p1bde880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1335" />
          <path clipRule="evenodd" d={svgPaths.p381fe400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1336" />
          <path clipRule="evenodd" d={svgPaths.p226a6670} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1337" />
          <path clipRule="evenodd" d={svgPaths.p1af05300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1338" />
          <path clipRule="evenodd" d={svgPaths.p2555af70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1339" />
          <path clipRule="evenodd" d={svgPaths.p35ff8300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1340" />
          <path clipRule="evenodd" d={svgPaths.p30410200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1341" />
          <path clipRule="evenodd" d={svgPaths.p18a54280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1342" />
          <path clipRule="evenodd" d={svgPaths.p1151a200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1343" />
          <path clipRule="evenodd" d={svgPaths.p2ca6f200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1344" />
          <path clipRule="evenodd" d={svgPaths.p3a609f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1345" />
          <path clipRule="evenodd" d={svgPaths.p220fe400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1346" />
          <path clipRule="evenodd" d={svgPaths.p16ad80f2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1347" />
          <path clipRule="evenodd" d={svgPaths.p3102e600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1348" />
          <path clipRule="evenodd" d={svgPaths.pcfe2e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1349" />
          <path clipRule="evenodd" d={svgPaths.p734f800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1350" />
          <path clipRule="evenodd" d={svgPaths.p2219e5c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1351" />
          <path clipRule="evenodd" d={svgPaths.p2e6ccc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1352" />
          <path clipRule="evenodd" d={svgPaths.p1a666430} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1353" />
          <path clipRule="evenodd" d={svgPaths.p366c6b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1354" />
          <path clipRule="evenodd" d={svgPaths.p4445a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1355" />
          <path clipRule="evenodd" d={svgPaths.p2f24c200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1356" />
          <path clipRule="evenodd" d={svgPaths.p142cf700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1357" />
          <path clipRule="evenodd" d={svgPaths.p20865240} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1358" />
          <path clipRule="evenodd" d={svgPaths.p3b5d1180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1359" />
          <path clipRule="evenodd" d={svgPaths.p3a63300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1360" />
          <path clipRule="evenodd" d={svgPaths.p3bf87880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1361" />
          <path clipRule="evenodd" d={svgPaths.p2c2917a0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1362" />
          <path clipRule="evenodd" d={svgPaths.p4b16000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1363" />
          <path clipRule="evenodd" d={svgPaths.p3b206800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1364" />
          <path clipRule="evenodd" d={svgPaths.p239ae900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1365" />
          <path clipRule="evenodd" d={svgPaths.p23a63000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1366" />
          <path clipRule="evenodd" d={svgPaths.p26744a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1367" />
          <path clipRule="evenodd" d={svgPaths.p980af2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1368" />
          <path clipRule="evenodd" d={svgPaths.p2563b780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1369" />
          <path clipRule="evenodd" d={svgPaths.p52b4400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1370" />
          <path clipRule="evenodd" d={svgPaths.pddf9600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1371" />
          <path clipRule="evenodd" d={svgPaths.p1a223d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1372" />
          <path clipRule="evenodd" d={svgPaths.p1bc72100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1373" />
          <path clipRule="evenodd" d={svgPaths.p1972b000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1374" />
          <path clipRule="evenodd" d={svgPaths.p1fdfab00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1375" />
          <path clipRule="evenodd" d={svgPaths.p252e3e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1376" />
          <path clipRule="evenodd" d={svgPaths.p3873f900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1377" />
          <path clipRule="evenodd" d={svgPaths.p9345a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1378" />
          <path clipRule="evenodd" d={svgPaths.p3b4c4d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1379" />
          <path clipRule="evenodd" d={svgPaths.p239d800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1380" />
          <path clipRule="evenodd" d={svgPaths.p257b4700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1381" />
          <path clipRule="evenodd" d={svgPaths.p24be8580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1382" />
          <path clipRule="evenodd" d={svgPaths.pf517b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1383" />
          <path clipRule="evenodd" d={svgPaths.p22b42500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1384" />
          <path clipRule="evenodd" d={svgPaths.p2178d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1385" />
          <path clipRule="evenodd" d={svgPaths.p152d3840} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1386" />
          <path clipRule="evenodd" d={svgPaths.pa8d2d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1387" />
          <path clipRule="evenodd" d={svgPaths.p3147a000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1388" />
          <path clipRule="evenodd" d={svgPaths.p11f8b900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1389" />
          <path clipRule="evenodd" d={svgPaths.p35ad7060} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1390" />
          <path clipRule="evenodd" d={svgPaths.p38f2f000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1391" />
          <path clipRule="evenodd" d={svgPaths.p1071a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1392" />
          <path clipRule="evenodd" d={svgPaths.p878b100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1393" />
          <path clipRule="evenodd" d={svgPaths.p215fd180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1394" />
          <path clipRule="evenodd" d={svgPaths.p167cbb70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1395" />
          <path clipRule="evenodd" d={svgPaths.p1ba24000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1396" />
          <path clipRule="evenodd" d={svgPaths.p1d8b2f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1397" />
          <path clipRule="evenodd" d={svgPaths.p130ce00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1398" />
          <path clipRule="evenodd" d={svgPaths.p2127f680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1399" />
          <path clipRule="evenodd" d={svgPaths.p1fe07d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1400" />
          <path clipRule="evenodd" d={svgPaths.p33037a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1401" />
          <path clipRule="evenodd" d={svgPaths.p3721ec70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1402" />
          <path clipRule="evenodd" d={svgPaths.p2babaf00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1403" />
          <path clipRule="evenodd" d={svgPaths.p28c75030} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1404" />
          <path clipRule="evenodd" d={svgPaths.p62d6ef0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1405" />
          <path clipRule="evenodd" d={svgPaths.p20c5c500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1406" />
          <path clipRule="evenodd" d={svgPaths.p304ff580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1407" />
          <path clipRule="evenodd" d={svgPaths.p165b6900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1408" />
          <path clipRule="evenodd" d={svgPaths.p1c99f400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1409" />
          <path clipRule="evenodd" d={svgPaths.p3b353880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1410" />
          <path clipRule="evenodd" d={svgPaths.p35f71d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1411" />
          <path clipRule="evenodd" d={svgPaths.p2b5994f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1412" />
          <path clipRule="evenodd" d={svgPaths.p3959ed00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1413" />
          <path clipRule="evenodd" d={svgPaths.pc4ef000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1414" />
          <path clipRule="evenodd" d={svgPaths.p2dfa200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1415" />
          <path clipRule="evenodd" d={svgPaths.p3e4ca100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1416" />
          <path clipRule="evenodd" d={svgPaths.p1447f2f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1417" />
          <path clipRule="evenodd" d={svgPaths.p30cdb300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1418" />
          <path clipRule="evenodd" d={svgPaths.p1ecee980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1419" />
          <path clipRule="evenodd" d={svgPaths.p11840a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1420" />
          <path clipRule="evenodd" d={svgPaths.p2e183600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1421" />
          <path clipRule="evenodd" d={svgPaths.p21081900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1422" />
          <path clipRule="evenodd" d={svgPaths.p2978cd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1423" />
          <path clipRule="evenodd" d={svgPaths.p20108800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1424" />
          <path clipRule="evenodd" d={svgPaths.p2354a400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1425" />
          <path clipRule="evenodd" d={svgPaths.p18b13700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1426" />
          <path clipRule="evenodd" d={svgPaths.p270c500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1427" />
          <path clipRule="evenodd" d={svgPaths.p1c0b2a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1428" />
          <path clipRule="evenodd" d={svgPaths.p18b39ba0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1429" />
          <path clipRule="evenodd" d={svgPaths.p1662a300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1430" />
          <path clipRule="evenodd" d={svgPaths.p2e1b1b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1431" />
          <path clipRule="evenodd" d={svgPaths.pd197200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1432" />
          <path clipRule="evenodd" d={svgPaths.p3e959c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1433" />
          <path clipRule="evenodd" d={svgPaths.p3dac7680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1434" />
          <path clipRule="evenodd" d={svgPaths.p1028dd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1435" />
          <path clipRule="evenodd" d={svgPaths.p18310380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1436" />
          <path clipRule="evenodd" d={svgPaths.pac9d000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1437" />
          <path clipRule="evenodd" d={svgPaths.p206d2e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1438" />
          <path clipRule="evenodd" d={svgPaths.p2000c800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1439" />
          <path clipRule="evenodd" d={svgPaths.p28e7b880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1440" />
          <path clipRule="evenodd" d={svgPaths.pce3f4b0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1441" />
          <path clipRule="evenodd" d={svgPaths.p2c1bb4f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1442" />
          <path clipRule="evenodd" d={svgPaths.p2c89b800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1443" />
          <path clipRule="evenodd" d={svgPaths.p3d89c580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1444" />
          <path clipRule="evenodd" d={svgPaths.pbb893b0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1445" />
          <path clipRule="evenodd" d={svgPaths.pe95cb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1446" />
          <path clipRule="evenodd" d={svgPaths.p29bd7900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1447" />
          <path clipRule="evenodd" d={svgPaths.p28ae5180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1448" />
          <path clipRule="evenodd" d={svgPaths.p1a448080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1449" />
          <path clipRule="evenodd" d={svgPaths.p27f7d580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1450" />
          <path clipRule="evenodd" d={svgPaths.p3e3ede00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1451" />
          <path clipRule="evenodd" d={svgPaths.p3d1423f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1452" />
          <path clipRule="evenodd" d={svgPaths.pec96400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1453" />
          <path clipRule="evenodd" d={svgPaths.pc8ed640} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1454" />
          <path clipRule="evenodd" d={svgPaths.p3bdf8300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1455" />
          <path clipRule="evenodd" d={svgPaths.p38cb9a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1456" />
          <path clipRule="evenodd" d={svgPaths.p3cd37580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1457" />
          <path clipRule="evenodd" d={svgPaths.p18064a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1458" />
          <path clipRule="evenodd" d={svgPaths.p295d2400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1459" />
          <path clipRule="evenodd" d={svgPaths.p1312b280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1460" />
          <path clipRule="evenodd" d={svgPaths.p13373d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1461" />
          <path clipRule="evenodd" d={svgPaths.p2a284e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1462" />
          <path clipRule="evenodd" d={svgPaths.p31d402f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1463" />
          <path clipRule="evenodd" d={svgPaths.p7c80640} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1464" />
          <path clipRule="evenodd" d={svgPaths.p2637bd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1465" />
          <path clipRule="evenodd" d={svgPaths.p188abf00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1466" />
          <path clipRule="evenodd" d={svgPaths.p21ff3500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1467" />
          <path clipRule="evenodd" d={svgPaths.p2c379f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1468" />
          <path clipRule="evenodd" d={svgPaths.p2a931900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1469" />
          <path clipRule="evenodd" d={svgPaths.p15980700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1470" />
          <path clipRule="evenodd" d={svgPaths.p11750b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1471" />
          <path clipRule="evenodd" d={svgPaths.p283c6a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1472" />
          <path clipRule="evenodd" d={svgPaths.p3f7b300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1473" />
          <path clipRule="evenodd" d={svgPaths.p17bbfa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1474" />
          <path clipRule="evenodd" d={svgPaths.p1d740600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1475" />
          <path clipRule="evenodd" d={svgPaths.p3d40ae00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1476" />
          <path clipRule="evenodd" d={svgPaths.p7e18700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1477" />
          <path clipRule="evenodd" d={svgPaths.pc0bf100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1478" />
          <path clipRule="evenodd" d={svgPaths.p51f0a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1479" />
          <path clipRule="evenodd" d={svgPaths.p27f1a280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1480" />
          <path clipRule="evenodd" d={svgPaths.p1a944f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1481" />
          <path clipRule="evenodd" d={svgPaths.p1e256f30} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1482" />
          <path clipRule="evenodd" d={svgPaths.p1c017b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1483" />
          <path clipRule="evenodd" d={svgPaths.p3b270100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1484" />
          <path clipRule="evenodd" d={svgPaths.p95c5580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1485" />
          <path clipRule="evenodd" d={svgPaths.p28226e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1486" />
          <path clipRule="evenodd" d={svgPaths.p38d3d780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1487" />
          <path clipRule="evenodd" d={svgPaths.p39ceb580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1488" />
          <path clipRule="evenodd" d={svgPaths.p28851380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1489" />
          <path clipRule="evenodd" d={svgPaths.p20378d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1490" />
          <path clipRule="evenodd" d={svgPaths.p183277f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1491" />
          <path clipRule="evenodd" d={svgPaths.p2dd31400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1492" />
          <path clipRule="evenodd" d={svgPaths.p30835140} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1493" />
          <path clipRule="evenodd" d={svgPaths.p1b915900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1494" />
          <path clipRule="evenodd" d={svgPaths.p1fc06e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1495" />
          <path clipRule="evenodd" d={svgPaths.p2246f100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1496" />
          <path clipRule="evenodd" d={svgPaths.p1df52c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1497" />
          <path clipRule="evenodd" d={svgPaths.p2b35b900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1498" />
          <path clipRule="evenodd" d={svgPaths.p11e96b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1499" />
          <path clipRule="evenodd" d={svgPaths.pb8d8200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1500" />
          <path clipRule="evenodd" d={svgPaths.p1be67300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1501" />
          <path clipRule="evenodd" d={svgPaths.pd82fb80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1502" />
          <path clipRule="evenodd" d={svgPaths.p13a756c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1503" />
          <path clipRule="evenodd" d={svgPaths.p20dd1d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1504" />
          <path clipRule="evenodd" d={svgPaths.p21d840b0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1505" />
          <path clipRule="evenodd" d={svgPaths.p2e8d6680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1506" />
          <path clipRule="evenodd" d={svgPaths.p33754700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1507" />
          <path clipRule="evenodd" d={svgPaths.p2684b580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1508" />
          <path clipRule="evenodd" d={svgPaths.p18800f40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1509" />
          <path clipRule="evenodd" d={svgPaths.pc9d770} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1510" />
          <path clipRule="evenodd" d={svgPaths.p109bfc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1511" />
          <path clipRule="evenodd" d={svgPaths.p3b9c7520} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1512" />
          <path clipRule="evenodd" d={svgPaths.p1d68b500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1513" />
          <path clipRule="evenodd" d={svgPaths.p11f56900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1514" />
          <path clipRule="evenodd" d={svgPaths.p1d103b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1515" />
          <path clipRule="evenodd" d={svgPaths.pc9eba00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1516" />
          <path clipRule="evenodd" d={svgPaths.p3a8cef00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1517" />
          <path clipRule="evenodd" d={svgPaths.p1ab32780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1518" />
          <path clipRule="evenodd" d={svgPaths.p32e14700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1519" />
          <path clipRule="evenodd" d={svgPaths.p35d7c000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1520" />
          <path clipRule="evenodd" d={svgPaths.p3107480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1521" />
          <path clipRule="evenodd" d={svgPaths.p940edf2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1522" />
          <path clipRule="evenodd" d={svgPaths.p4871700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1523" />
          <path clipRule="evenodd" d={svgPaths.p39bb3780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1524" />
          <path clipRule="evenodd" d={svgPaths.p29a129f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1525" />
          <path clipRule="evenodd" d={svgPaths.p3508e180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1526" />
          <path clipRule="evenodd" d={svgPaths.p28552d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1527" />
          <path clipRule="evenodd" d={svgPaths.p30afe100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1528" />
          <path clipRule="evenodd" d={svgPaths.ped87c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1529" />
          <path clipRule="evenodd" d={svgPaths.p3d73db00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1530" />
          <path clipRule="evenodd" d={svgPaths.p1b878300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1531" />
          <path clipRule="evenodd" d={svgPaths.p1f1e5400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1532" />
          <path clipRule="evenodd" d={svgPaths.p1b7c5900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1533" />
          <path clipRule="evenodd" d={svgPaths.p16b739f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1534" />
          <path clipRule="evenodd" d={svgPaths.p18a200f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1535" />
          <path clipRule="evenodd" d={svgPaths.p1e00af00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1536" />
          <path clipRule="evenodd" d={svgPaths.p379dab00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1537" />
          <path clipRule="evenodd" d={svgPaths.p3320ed00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1538" />
          <path clipRule="evenodd" d={svgPaths.p17e3c580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1539" />
          <path clipRule="evenodd" d={svgPaths.p3d269d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1540" />
          <path clipRule="evenodd" d={svgPaths.p2c328600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1541" />
          <path clipRule="evenodd" d={svgPaths.p18f4ef80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1542" />
          <path clipRule="evenodd" d={svgPaths.p8467fc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1543" />
          <path clipRule="evenodd" d={svgPaths.p368f3e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1544" />
          <path clipRule="evenodd" d={svgPaths.p3da25c40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1545" />
          <path clipRule="evenodd" d={svgPaths.p153b5e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1546" />
          <path clipRule="evenodd" d={svgPaths.p163eee80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1547" />
          <path clipRule="evenodd" d={svgPaths.p1aaab700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1548" />
          <path clipRule="evenodd" d={svgPaths.p32e8d500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1549" />
          <path clipRule="evenodd" d={svgPaths.p368b8300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1550" />
          <path clipRule="evenodd" d={svgPaths.p12d71c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1551" />
          <path clipRule="evenodd" d={svgPaths.p3a2e900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1552" />
          <path clipRule="evenodd" d={svgPaths.p179aa400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1553" />
          <path clipRule="evenodd" d={svgPaths.p2ab04d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1554" />
          <path clipRule="evenodd" d={svgPaths.p3b824700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1555" />
          <path clipRule="evenodd" d={svgPaths.p35b75b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1556" />
          <path clipRule="evenodd" d={svgPaths.p1bad9a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1557" />
          <path clipRule="evenodd" d={svgPaths.p13b58700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1558" />
          <path clipRule="evenodd" d={svgPaths.p34de6b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1559" />
          <path clipRule="evenodd" d={svgPaths.pfeaf300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1560" />
          <path clipRule="evenodd" d={svgPaths.p2f640f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1561" />
          <path clipRule="evenodd" d={svgPaths.p3a1ed200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1562" />
          <path clipRule="evenodd" d={svgPaths.p116d6500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1563" />
          <path clipRule="evenodd" d={svgPaths.p2d6096f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1564" />
          <path clipRule="evenodd" d={svgPaths.p2a674730} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1565" />
          <path clipRule="evenodd" d={svgPaths.p8918c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1566" />
          <path clipRule="evenodd" d={svgPaths.p1d729400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1567" />
          <path clipRule="evenodd" d={svgPaths.p3060b000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1568" />
          <path clipRule="evenodd" d={svgPaths.p302f5600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1569" />
          <path clipRule="evenodd" d={svgPaths.p76ee300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1570" />
          <path clipRule="evenodd" d={svgPaths.p23263d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1571" />
          <path clipRule="evenodd" d={svgPaths.p9a47280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1572" />
          <path clipRule="evenodd" d={svgPaths.p35c2c300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1573" />
          <path clipRule="evenodd" d={svgPaths.p187c5200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1574" />
          <path clipRule="evenodd" d={svgPaths.p2a33e500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1575" />
          <path clipRule="evenodd" d={svgPaths.p8ef8800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1576" />
          <path clipRule="evenodd" d={svgPaths.p30ce7500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1577" />
          <path clipRule="evenodd" d={svgPaths.p2a558af2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1578" />
          <path clipRule="evenodd" d={svgPaths.p2db82600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1579" />
          <path clipRule="evenodd" d={svgPaths.p124a6700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1580" />
          <path clipRule="evenodd" d={svgPaths.pc44dd20} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1581" />
          <path clipRule="evenodd" d={svgPaths.p2a2e4940} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1582" />
          <path clipRule="evenodd" d={svgPaths.p3c419bf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1583" />
          <path clipRule="evenodd" d={svgPaths.p2fc9e5f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1584" />
          <path clipRule="evenodd" d={svgPaths.p14662600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1585" />
          <path clipRule="evenodd" d={svgPaths.p20a4ef80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1586" />
          <path clipRule="evenodd" d={svgPaths.p3f54ca80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1587" />
          <path clipRule="evenodd" d={svgPaths.p32343a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1588" />
          <path clipRule="evenodd" d={svgPaths.p32ec97f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1589" />
          <path clipRule="evenodd" d={svgPaths.p37323d70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1590" />
          <path clipRule="evenodd" d={svgPaths.p8488200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1591" />
          <path clipRule="evenodd" d={svgPaths.p38bc46f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1592" />
          <path clipRule="evenodd" d={svgPaths.p2abc2a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1593" />
          <path clipRule="evenodd" d={svgPaths.p216c0200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1594" />
          <path clipRule="evenodd" d={svgPaths.p1d508800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1595" />
          <path clipRule="evenodd" d={svgPaths.p28cc8540} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1596" />
          <path clipRule="evenodd" d={svgPaths.p3d703600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1597" />
          <path clipRule="evenodd" d={svgPaths.p3bac0c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1598" />
          <path clipRule="evenodd" d={svgPaths.p1e2dc900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1599" />
          <path clipRule="evenodd" d={svgPaths.p223f2d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1600" />
          <path clipRule="evenodd" d={svgPaths.p3878fa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1601" />
          <path clipRule="evenodd" d={svgPaths.p1ea93f90} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1602" />
          <path clipRule="evenodd" d={svgPaths.p1a1b8380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1603" />
          <path clipRule="evenodd" d={svgPaths.p22db4e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1604" />
          <path clipRule="evenodd" d={svgPaths.p1056dbf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1605" />
          <path clipRule="evenodd" d={svgPaths.p2fe15c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1606" />
          <path clipRule="evenodd" d={svgPaths.p3503d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1607" />
          <path clipRule="evenodd" d={svgPaths.p28a83840} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1608" />
          <path clipRule="evenodd" d={svgPaths.p15444800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1609" />
          <path clipRule="evenodd" d={svgPaths.p20b6f540} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1610" />
          <path clipRule="evenodd" d={svgPaths.p1030c500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1611" />
          <path clipRule="evenodd" d={svgPaths.p2d1dfe00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1612" />
          <path clipRule="evenodd" d={svgPaths.pacf6ff0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1613" />
          <path clipRule="evenodd" d={svgPaths.p369d4a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1614" />
          <path clipRule="evenodd" d={svgPaths.p1f727b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1615" />
          <path clipRule="evenodd" d={svgPaths.p3f3e2700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1616" />
          <path clipRule="evenodd" d={svgPaths.p1e26800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1617" />
          <path clipRule="evenodd" d={svgPaths.p8efc400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1618" />
          <path clipRule="evenodd" d={svgPaths.p2c06b400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1619" />
          <path clipRule="evenodd" d={svgPaths.p31ca8600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1620" />
          <path clipRule="evenodd" d={svgPaths.p3092f210} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1621" />
          <path clipRule="evenodd" d={svgPaths.p32162400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1622" />
          <path clipRule="evenodd" d={svgPaths.pf2aa200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1623" />
          <path clipRule="evenodd" d={svgPaths.p3d75e300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1624" />
          <path clipRule="evenodd" d={svgPaths.p37035480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1625" />
          <path clipRule="evenodd" d={svgPaths.p11f7f500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1626" />
          <path clipRule="evenodd" d={svgPaths.p25720d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1627" />
          <path clipRule="evenodd" d={svgPaths.p13a03c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1628" />
          <path clipRule="evenodd" d={svgPaths.p34868200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1629" />
          <path clipRule="evenodd" d={svgPaths.p1d9d7500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1630" />
          <path clipRule="evenodd" d={svgPaths.p9961280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1631" />
          <path clipRule="evenodd" d={svgPaths.p15d9ec00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1632" />
          <path clipRule="evenodd" d={svgPaths.p3873fc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1633" />
          <path clipRule="evenodd" d={svgPaths.p15c83e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1634" />
          <path clipRule="evenodd" d={svgPaths.p811d800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1635" />
          <path clipRule="evenodd" d={svgPaths.p270dd700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1636" />
          <path clipRule="evenodd" d={svgPaths.p9916d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1637" />
          <path clipRule="evenodd" d={svgPaths.p1dd18100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1638" />
          <path clipRule="evenodd" d={svgPaths.p8ef000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1639" />
          <path clipRule="evenodd" d={svgPaths.pddb9f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1640" />
          <path clipRule="evenodd" d={svgPaths.p25b1e400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1641" />
          <path clipRule="evenodd" d={svgPaths.p285cd300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1642" />
          <path clipRule="evenodd" d={svgPaths.pde34080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1643" />
          <path clipRule="evenodd" d={svgPaths.p37668c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1644" />
          <path clipRule="evenodd" d={svgPaths.p4b1b400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1645" />
          <path clipRule="evenodd" d={svgPaths.p1b4849f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1646" />
          <path clipRule="evenodd" d={svgPaths.p3a3a1f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1647" />
          <path clipRule="evenodd" d={svgPaths.p6891c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1648" />
          <path clipRule="evenodd" d={svgPaths.p253b040} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1649" />
          <path clipRule="evenodd" d={svgPaths.p23467970} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1650" />
          <path clipRule="evenodd" d={svgPaths.p2130ee80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1651" />
          <path clipRule="evenodd" d={svgPaths.p126b2f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1652" />
          <path clipRule="evenodd" d={svgPaths.p34bfaf00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1653" />
          <path clipRule="evenodd" d={svgPaths.p2d9d1100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1654" />
          <path clipRule="evenodd" d={svgPaths.p6501a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1655" />
          <path clipRule="evenodd" d={svgPaths.p8ef5f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1656" />
          <path clipRule="evenodd" d={svgPaths.p3458e3c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1657" />
          <path clipRule="evenodd" d={svgPaths.p67b6c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1658" />
          <path clipRule="evenodd" d={svgPaths.p9324680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1659" />
          <path clipRule="evenodd" d={svgPaths.p30f64680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1660" />
          <path clipRule="evenodd" d={svgPaths.p21315200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1661" />
          <path clipRule="evenodd" d={svgPaths.p27128b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1662" />
          <path clipRule="evenodd" d={svgPaths.p2116d600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1663" />
          <path clipRule="evenodd" d={svgPaths.p18a4e8f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1664" />
          <path clipRule="evenodd" d={svgPaths.p383ab200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1665" />
          <path clipRule="evenodd" d={svgPaths.p3da38280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1666" />
          <path clipRule="evenodd" d={svgPaths.p304797b0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1667" />
          <path clipRule="evenodd" d={svgPaths.pbb35580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1668" />
          <path clipRule="evenodd" d={svgPaths.p262f4e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1669" />
          <path clipRule="evenodd" d={svgPaths.p373caf1} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1670" />
          <path clipRule="evenodd" d={svgPaths.pf0f4f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1671" />
          <path clipRule="evenodd" d={svgPaths.p233bb300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1672" />
          <path clipRule="evenodd" d={svgPaths.p2c1d8c28} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1673" />
          <path clipRule="evenodd" d={svgPaths.p1f8b0280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1674" />
          <path clipRule="evenodd" d={svgPaths.pbca3200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1675" />
          <path clipRule="evenodd" d={svgPaths.p181c8600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1676" />
          <path clipRule="evenodd" d={svgPaths.p313cb800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1677" />
          <path clipRule="evenodd" d={svgPaths.p2e1654f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1678" />
          <path clipRule="evenodd" d={svgPaths.p27940900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1679" />
          <path clipRule="evenodd" d={svgPaths.p122e7600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1680" />
          <path clipRule="evenodd" d={svgPaths.p1a73f500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1681" />
          <path clipRule="evenodd" d={svgPaths.p2f758380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1682" />
          <path clipRule="evenodd" d={svgPaths.p1ee5f300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1683" />
          <path clipRule="evenodd" d={svgPaths.p141a6200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1684" />
          <path clipRule="evenodd" d={svgPaths.p73e0f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1685" />
          <path clipRule="evenodd" d={svgPaths.p1fa80980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1686" />
          <path clipRule="evenodd" d={svgPaths.p1800eec0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1687" />
          <path clipRule="evenodd" d={svgPaths.p34600780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1688" />
          <path clipRule="evenodd" d={svgPaths.p16fb6900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1689" />
          <path clipRule="evenodd" d={svgPaths.p2c420680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1690" />
          <path clipRule="evenodd" d={svgPaths.p17682900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1691" />
          <path clipRule="evenodd" d={svgPaths.p27a61270} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1692" />
          <path clipRule="evenodd" d={svgPaths.p83c3a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1693" />
          <path clipRule="evenodd" d={svgPaths.p18246e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1694" />
          <path clipRule="evenodd" d={svgPaths.p2d5fcc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1695" />
          <path clipRule="evenodd" d={svgPaths.p3ebc8c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1696" />
          <path clipRule="evenodd" d={svgPaths.p1425fb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1697" />
          <path clipRule="evenodd" d={svgPaths.p3eac7a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1698" />
          <path clipRule="evenodd" d={svgPaths.p367b6e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1699" />
          <path clipRule="evenodd" d={svgPaths.p18b7300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1700" />
          <path clipRule="evenodd" d={svgPaths.p2b907b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1701" />
          <path clipRule="evenodd" d={svgPaths.p22926480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1702" />
          <path clipRule="evenodd" d={svgPaths.p1ef4c400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1703" />
          <path clipRule="evenodd" d={svgPaths.p2425b700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1704" />
          <path clipRule="evenodd" d={svgPaths.pb8cc700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1705" />
          <path clipRule="evenodd" d={svgPaths.p1d6a8500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1706" />
          <path clipRule="evenodd" d={svgPaths.p29f87d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1707" />
          <path clipRule="evenodd" d={svgPaths.p3a3af600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1708" />
          <path clipRule="evenodd" d={svgPaths.p34297980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1709" />
          <path clipRule="evenodd" d={svgPaths.p1939d800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1710" />
          <path clipRule="evenodd" d={svgPaths.p1895cc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1711" />
          <path clipRule="evenodd" d={svgPaths.p1c8b0780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1712" />
          <path clipRule="evenodd" d={svgPaths.p21660f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1713" />
          <path clipRule="evenodd" d={svgPaths.p8673d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1714" />
          <path clipRule="evenodd" d={svgPaths.p1f631b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1715" />
          <path clipRule="evenodd" d={svgPaths.p8584400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1716" />
          <path clipRule="evenodd" d={svgPaths.p132163c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1717" />
          <path clipRule="evenodd" d={svgPaths.p35eff700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1718" />
          <path clipRule="evenodd" d={svgPaths.p2a76ab80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1719" />
          <path clipRule="evenodd" d={svgPaths.p149acd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1720" />
          <path clipRule="evenodd" d={svgPaths.p1cb99230} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1721" />
          <path clipRule="evenodd" d={svgPaths.p30de6810} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1722" />
          <path clipRule="evenodd" d={svgPaths.p27ca6f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1723" />
          <path clipRule="evenodd" d={svgPaths.p2006da80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1724" />
          <path clipRule="evenodd" d={svgPaths.p374bf3c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1725" />
          <path clipRule="evenodd" d={svgPaths.p39998970} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1726" />
          <path clipRule="evenodd" d={svgPaths.p2ca17f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1727" />
          <path clipRule="evenodd" d={svgPaths.p148bf770} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1728" />
          <path clipRule="evenodd" d={svgPaths.p20960900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1729" />
          <path clipRule="evenodd" d={svgPaths.p17ee0e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1730" />
          <path clipRule="evenodd" d={svgPaths.p3c5800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1731" />
          <path clipRule="evenodd" d={svgPaths.pe796f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1732" />
          <path clipRule="evenodd" d={svgPaths.p3f1bde00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1733" />
          <path clipRule="evenodd" d={svgPaths.p208a8df0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1734" />
          <path clipRule="evenodd" d={svgPaths.p103e4080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1735" />
          <path clipRule="evenodd" d={svgPaths.p2c515380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1736" />
          <path clipRule="evenodd" d={svgPaths.p69c280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1737" />
          <path clipRule="evenodd" d={svgPaths.p22be7c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1738" />
          <path clipRule="evenodd" d={svgPaths.p5d60400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1739" />
          <path clipRule="evenodd" d={svgPaths.p2ae8ed00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1740" />
          <path clipRule="evenodd" d={svgPaths.p5cda100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1741" />
          <path clipRule="evenodd" d={svgPaths.pbf56200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1742" />
          <path clipRule="evenodd" d={svgPaths.p160fc470} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1743" />
          <path clipRule="evenodd" d={svgPaths.p3f174500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1744" />
          <path clipRule="evenodd" d={svgPaths.p36a4e280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1745" />
          <path clipRule="evenodd" d={svgPaths.p1475000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1746" />
          <path clipRule="evenodd" d={svgPaths.p2ac9a000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1747" />
          <path clipRule="evenodd" d={svgPaths.p25cf4300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1748" />
          <path clipRule="evenodd" d={svgPaths.p18142cc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1749" />
          <path clipRule="evenodd" d={svgPaths.p391b8c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1750" />
          <path clipRule="evenodd" d={svgPaths.p697b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1751" />
          <path clipRule="evenodd" d={svgPaths.p2e55e000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1752" />
          <path clipRule="evenodd" d={svgPaths.p37a7c600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1753" />
          <path clipRule="evenodd" d={svgPaths.pf88f700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1754" />
          <path clipRule="evenodd" d={svgPaths.p25ce1200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1755" />
          <path clipRule="evenodd" d={svgPaths.pa65ab00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1756" />
          <path clipRule="evenodd" d={svgPaths.p53db600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1757" />
          <path clipRule="evenodd" d={svgPaths.p2ee78100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1758" />
          <path clipRule="evenodd" d={svgPaths.p2cd08060} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1759" />
          <path clipRule="evenodd" d={svgPaths.p121cf000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1760" />
          <path clipRule="evenodd" d={svgPaths.p3b274800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1761" />
          <path clipRule="evenodd" d={svgPaths.pedbde80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1762" />
          <path clipRule="evenodd" d={svgPaths.p1942b930} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1763" />
          <path clipRule="evenodd" d={svgPaths.p2b844f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1764" />
          <path clipRule="evenodd" d={svgPaths.p7b98800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1765" />
          <path clipRule="evenodd" d={svgPaths.p27097600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1766" />
          <path clipRule="evenodd" d={svgPaths.pb8b4e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1767" />
          <path clipRule="evenodd" d={svgPaths.p8c0dd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1768" />
          <path clipRule="evenodd" d={svgPaths.p73a9d70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1769" />
          <path clipRule="evenodd" d={svgPaths.p394b7800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1770" />
          <path clipRule="evenodd" d={svgPaths.p20055a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1771" />
          <path clipRule="evenodd" d={svgPaths.p273b4880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1772" />
          <path clipRule="evenodd" d={svgPaths.p1eb8080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1773" />
          <path clipRule="evenodd" d={svgPaths.p7ef9d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1774" />
          <path clipRule="evenodd" d={svgPaths.p28d16900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1775" />
          <path clipRule="evenodd" d={svgPaths.p3e940a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1776" />
          <path clipRule="evenodd" d={svgPaths.p38410500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1777" />
          <path clipRule="evenodd" d={svgPaths.pb52e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1778" />
          <path clipRule="evenodd" d={svgPaths.p191a7700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1779" />
          <path clipRule="evenodd" d={svgPaths.p32ce8700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1780" />
          <path clipRule="evenodd" d={svgPaths.pf598900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1781" />
          <path clipRule="evenodd" d={svgPaths.p130e6a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1782" />
          <path clipRule="evenodd" d={svgPaths.p304c1500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1783" />
          <path clipRule="evenodd" d={svgPaths.p2e143f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1784" />
          <path clipRule="evenodd" d={svgPaths.p1345d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1785" />
          <path clipRule="evenodd" d={svgPaths.p88b900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1786" />
          <path clipRule="evenodd" d={svgPaths.p84a2c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1787" />
          <path clipRule="evenodd" d={svgPaths.pef82200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1788" />
          <path clipRule="evenodd" d={svgPaths.p39463380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1789" />
          <path clipRule="evenodd" d={svgPaths.p37b42200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1790" />
          <path clipRule="evenodd" d={svgPaths.p355a6380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1791" />
          <path clipRule="evenodd" d={svgPaths.p20c34d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1792" />
          <path clipRule="evenodd" d={svgPaths.p3c730e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1793" />
          <path clipRule="evenodd" d={svgPaths.p958680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1794" />
          <path clipRule="evenodd" d={svgPaths.p11bf0580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1795" />
          <path clipRule="evenodd" d={svgPaths.p6327200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1796" />
          <path clipRule="evenodd" d={svgPaths.pc07100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1797" />
          <path clipRule="evenodd" d={svgPaths.p37b20100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1798" />
          <path clipRule="evenodd" d={svgPaths.p3d1a91c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1799" />
          <path clipRule="evenodd" d={svgPaths.p15477970} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1800" />
          <path clipRule="evenodd" d={svgPaths.p412e000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1801" />
          <path clipRule="evenodd" d={svgPaths.p32fa8600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1802" />
          <path clipRule="evenodd" d={svgPaths.pc833000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1803" />
          <path clipRule="evenodd" d={svgPaths.p221e9c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1804" />
          <path clipRule="evenodd" d={svgPaths.p31f88100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1805" />
          <path clipRule="evenodd" d={svgPaths.p33a70c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1806" />
          <path clipRule="evenodd" d={svgPaths.pd729d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1807" />
          <path clipRule="evenodd" d={svgPaths.p3e9db180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1808" />
          <path clipRule="evenodd" d={svgPaths.p215e0e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1809" />
          <path clipRule="evenodd" d={svgPaths.p3f731140} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1810" />
          <path clipRule="evenodd" d={svgPaths.p3751fb80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1811" />
          <path clipRule="evenodd" d={svgPaths.pc123000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1812" />
          <path clipRule="evenodd" d={svgPaths.p2e579280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1813" />
          <path clipRule="evenodd" d={svgPaths.p2f9be280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1814" />
          <path clipRule="evenodd" d={svgPaths.p15e64400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1815" />
          <path clipRule="evenodd" d={svgPaths.p2cb0f380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1816" />
          <path clipRule="evenodd" d={svgPaths.p21353100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1817" />
          <path clipRule="evenodd" d={svgPaths.p2a44e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1818" />
          <path clipRule="evenodd" d={svgPaths.p2b629c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1819" />
          <path clipRule="evenodd" d={svgPaths.p9bcb9b0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1820" />
          <path clipRule="evenodd" d={svgPaths.p1ee7c600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1821" />
          <path clipRule="evenodd" d={svgPaths.p23ff8100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1822" />
          <path clipRule="evenodd" d={svgPaths.p70dd180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1823" />
          <path clipRule="evenodd" d={svgPaths.pcbb9980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1824" />
          <path clipRule="evenodd" d={svgPaths.p391fde00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1825" />
          <path clipRule="evenodd" d={svgPaths.p348ef500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1826" />
          <path clipRule="evenodd" d={svgPaths.p26ad3f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1827" />
          <path clipRule="evenodd" d={svgPaths.p2f0b6680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1828" />
          <path clipRule="evenodd" d={svgPaths.p1c570500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1829" />
          <path clipRule="evenodd" d={svgPaths.p26bf3370} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1830" />
          <path clipRule="evenodd" d={svgPaths.pf946d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1831" />
          <path clipRule="evenodd" d={svgPaths.p2c8e3000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1832" />
          <path clipRule="evenodd" d={svgPaths.p16f54c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1833" />
          <path clipRule="evenodd" d={svgPaths.p2add5080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1834" />
          <path clipRule="evenodd" d={svgPaths.p30688a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1835" />
          <path clipRule="evenodd" d={svgPaths.p288b8f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1836" />
          <path clipRule="evenodd" d={svgPaths.p1fdcb800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1837" />
          <path clipRule="evenodd" d={svgPaths.pc671b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1838" />
          <path clipRule="evenodd" d={svgPaths.p2676c780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1839" />
          <path clipRule="evenodd" d={svgPaths.p31138300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1840" />
          <path clipRule="evenodd" d={svgPaths.p57406f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1841" />
          <path clipRule="evenodd" d={svgPaths.p186de480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1842" />
          <path clipRule="evenodd" d={svgPaths.p2a318700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1843" />
          <path clipRule="evenodd" d={svgPaths.p240d4600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1844" />
          <path clipRule="evenodd" d={svgPaths.p61d7d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1845" />
          <path clipRule="evenodd" d={svgPaths.p2b590900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1846" />
          <path clipRule="evenodd" d={svgPaths.p3f59c680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1847" />
          <path clipRule="evenodd" d={svgPaths.p29976800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1848" />
          <path clipRule="evenodd" d={svgPaths.p3fb90700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1849" />
          <path clipRule="evenodd" d={svgPaths.p3f489080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1850" />
          <path clipRule="evenodd" d={svgPaths.p9a17180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1851" />
          <path clipRule="evenodd" d={svgPaths.pd050700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1852" />
          <path clipRule="evenodd" d={svgPaths.pdb14880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1853" />
          <path clipRule="evenodd" d={svgPaths.p2cdb3600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1854" />
          <path clipRule="evenodd" d={svgPaths.p39e41b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1855" />
          <path clipRule="evenodd" d={svgPaths.p35493580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1856" />
          <path clipRule="evenodd" d={svgPaths.p2d2a9f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1857" />
          <path clipRule="evenodd" d={svgPaths.p8c6c880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1858" />
          <path clipRule="evenodd" d={svgPaths.p22b7fc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1859" />
          <path clipRule="evenodd" d={svgPaths.p1c640500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1860" />
          <path clipRule="evenodd" d={svgPaths.p17935f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1861" />
          <path clipRule="evenodd" d={svgPaths.p3e484900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1862" />
          <path clipRule="evenodd" d={svgPaths.p1b06a600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1863" />
          <path clipRule="evenodd" d={svgPaths.p22880380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1864" />
          <path clipRule="evenodd" d={svgPaths.p1ba3e400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1865" />
          <path clipRule="evenodd" d={svgPaths.p15ba6100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1866" />
          <path clipRule="evenodd" d={svgPaths.p2cee9200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1867" />
          <path clipRule="evenodd" d={svgPaths.p33058700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1868" />
          <path clipRule="evenodd" d={svgPaths.p3067dd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1869" />
          <path clipRule="evenodd" d={svgPaths.p2d6c1600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1870" />
          <path clipRule="evenodd" d={svgPaths.p260fa300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1871" />
          <path clipRule="evenodd" d={svgPaths.p1254d900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1872" />
          <path clipRule="evenodd" d={svgPaths.p129d9f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1873" />
          <path clipRule="evenodd" d={svgPaths.p1b37300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1874" />
          <path clipRule="evenodd" d={svgPaths.p3b0707f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1875" />
          <path clipRule="evenodd" d={svgPaths.p17d71380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1876" />
          <path clipRule="evenodd" d={svgPaths.p18df4d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1877" />
          <path clipRule="evenodd" d={svgPaths.p27d29d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1878" />
          <path clipRule="evenodd" d={svgPaths.p22d73500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1879" />
          <path clipRule="evenodd" d={svgPaths.p3badff00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1880" />
          <path clipRule="evenodd" d={svgPaths.p1f3b9800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1881" />
          <path clipRule="evenodd" d={svgPaths.p2330bd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1882" />
          <path clipRule="evenodd" d={svgPaths.pfe9bb80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1883" />
          <path clipRule="evenodd" d={svgPaths.p21f51a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1884" />
          <path clipRule="evenodd" d={svgPaths.p762e380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1885" />
          <path clipRule="evenodd" d={svgPaths.p2a586c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1886" />
          <path clipRule="evenodd" d={svgPaths.ped19580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1887" />
          <path clipRule="evenodd" d={svgPaths.p1fb5f700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1888" />
          <path clipRule="evenodd" d={svgPaths.p351f2780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1889" />
          <path clipRule="evenodd" d={svgPaths.p784580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1890" />
          <path clipRule="evenodd" d={svgPaths.p34907580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1891" />
          <path clipRule="evenodd" d={svgPaths.p3528d170} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1892" />
          <path clipRule="evenodd" d={svgPaths.p3df47280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1893" />
          <path clipRule="evenodd" d={svgPaths.p2d4aa680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1894" />
          <path clipRule="evenodd" d={svgPaths.p2cd8d900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1895" />
          <path clipRule="evenodd" d={svgPaths.p1b44a000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1896" />
          <path clipRule="evenodd" d={svgPaths.p2948e100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1897" />
          <path clipRule="evenodd" d={svgPaths.p112dc400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1898" />
          <path clipRule="evenodd" d={svgPaths.p2b141200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1899" />
          <path clipRule="evenodd" d={svgPaths.p3020e9f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1900" />
          <path clipRule="evenodd" d={svgPaths.p2d4f8a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1901" />
          <path clipRule="evenodd" d={svgPaths.p327e6c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1902" />
          <path clipRule="evenodd" d={svgPaths.p1c55c100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1903" />
          <path clipRule="evenodd" d={svgPaths.pf67d680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1904" />
          <path clipRule="evenodd" d={svgPaths.p143ae400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1905" />
          <path clipRule="evenodd" d={svgPaths.p197fba00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1906" />
          <path clipRule="evenodd" d={svgPaths.p1569c180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1907" />
          <path clipRule="evenodd" d={svgPaths.p7492200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1908" />
          <path clipRule="evenodd" d={svgPaths.p2f425a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1909" />
          <path clipRule="evenodd" d={svgPaths.p3369c8f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1910" />
          <path clipRule="evenodd" d={svgPaths.p1bc1ec00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1911" />
          <path clipRule="evenodd" d={svgPaths.pe6b0f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1912" />
          <path clipRule="evenodd" d={svgPaths.p3d2fb700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1913" />
          <path clipRule="evenodd" d={svgPaths.p25a5ac00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1914" />
          <path clipRule="evenodd" d={svgPaths.p18dfd880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1915" />
          <path clipRule="evenodd" d={svgPaths.p73e6b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1916" />
          <path clipRule="evenodd" d={svgPaths.p31c67d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1917" />
          <path clipRule="evenodd" d={svgPaths.p28f8e400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1918" />
          <path clipRule="evenodd" d={svgPaths.p19a06a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1919" />
          <path clipRule="evenodd" d={svgPaths.p1dfd4000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1920" />
          <path clipRule="evenodd" d={svgPaths.p3cff0b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1921" />
          <path clipRule="evenodd" d={svgPaths.p2fa87000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1922" />
          <path clipRule="evenodd" d={svgPaths.pce84300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1923" />
          <path clipRule="evenodd" d={svgPaths.p1a9100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1924" />
          <path clipRule="evenodd" d={svgPaths.p5e7da00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1925" />
          <path clipRule="evenodd" d={svgPaths.p25efc400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1926" />
          <path clipRule="evenodd" d={svgPaths.p1fe5380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1927" />
          <path clipRule="evenodd" d={svgPaths.p3e535100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1928" />
          <path clipRule="evenodd" d={svgPaths.p35ba6600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1929" />
          <path clipRule="evenodd" d={svgPaths.p400d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1930" />
          <path clipRule="evenodd" d={svgPaths.pe8f1980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1931" />
          <path clipRule="evenodd" d={svgPaths.p7b39200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1932" />
          <path clipRule="evenodd" d={svgPaths.p2603ab00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1933" />
          <path clipRule="evenodd" d={svgPaths.p251f9300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1934" />
          <path clipRule="evenodd" d={svgPaths.pa2ce980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1935" />
          <path clipRule="evenodd" d={svgPaths.p1f58be80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1936" />
          <path clipRule="evenodd" d={svgPaths.p15fb4d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1937" />
          <path clipRule="evenodd" d={svgPaths.p20f5c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1938" />
          <path clipRule="evenodd" d={svgPaths.pad9ae80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1939" />
          <path clipRule="evenodd" d={svgPaths.p32622d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1940" />
          <path clipRule="evenodd" d={svgPaths.p3f7a76c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1941" />
          <path clipRule="evenodd" d={svgPaths.p31ec3a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1942" />
          <path clipRule="evenodd" d={svgPaths.p18778980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1943" />
          <path clipRule="evenodd" d={svgPaths.p64eeb80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1944" />
          <path clipRule="evenodd" d={svgPaths.p2593a400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1945" />
          <path clipRule="evenodd" d={svgPaths.p2bd47e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1946" />
          <path clipRule="evenodd" d={svgPaths.p2e971a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1947" />
          <path clipRule="evenodd" d={svgPaths.p2e2e6980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1948" />
          <path clipRule="evenodd" d={svgPaths.p24b76bc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1949" />
          <path clipRule="evenodd" d={svgPaths.p1d899930} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1950" />
          <path clipRule="evenodd" d={svgPaths.p12c77500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1951" />
          <path clipRule="evenodd" d={svgPaths.p34c9dd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1952" />
          <path clipRule="evenodd" d={svgPaths.p26519900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1953" />
          <path clipRule="evenodd" d={svgPaths.p25eb80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1954" />
          <path clipRule="evenodd" d={svgPaths.p1c1d91c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1955" />
          <path clipRule="evenodd" d={svgPaths.paee7400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1956" />
          <path clipRule="evenodd" d={svgPaths.p236f0f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1957" />
          <path clipRule="evenodd" d={svgPaths.p17d5a600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1958" />
          <path clipRule="evenodd" d={svgPaths.p2fc68400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1959" />
          <path clipRule="evenodd" d={svgPaths.p31817300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1960" />
          <path clipRule="evenodd" d={svgPaths.p28d69580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1961" />
          <path clipRule="evenodd" d={svgPaths.p102b8d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1962" />
          <path clipRule="evenodd" d={svgPaths.p29863600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1963" />
          <path clipRule="evenodd" d={svgPaths.p7920200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1964" />
          <path clipRule="evenodd" d={svgPaths.pe8db500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1965" />
          <path clipRule="evenodd" d={svgPaths.p14410ec0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1966" />
          <path clipRule="evenodd" d={svgPaths.p2c781580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1967" />
          <path clipRule="evenodd" d={svgPaths.p1bccf700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1968" />
          <path clipRule="evenodd" d={svgPaths.p19de4c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1969" />
          <path clipRule="evenodd" d={svgPaths.p1658e200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1970" />
          <path clipRule="evenodd" d={svgPaths.p5c57d40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1971" />
          <path clipRule="evenodd" d={svgPaths.p24985780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1972" />
          <path clipRule="evenodd" d={svgPaths.pd6e3780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1973" />
          <path clipRule="evenodd" d={svgPaths.p34292800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1974" />
          <path clipRule="evenodd" d={svgPaths.p2f966700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1975" />
          <path clipRule="evenodd" d={svgPaths.p3e5f4500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1976" />
          <path clipRule="evenodd" d={svgPaths.p1c2a6780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1977" />
          <path clipRule="evenodd" d={svgPaths.p2af5d200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1978" />
          <path clipRule="evenodd" d={svgPaths.p1ea47000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1979" />
          <path clipRule="evenodd" d={svgPaths.p2b0ea780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1980" />
          <path clipRule="evenodd" d={svgPaths.p24b313c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1981" />
          <path clipRule="evenodd" d={svgPaths.p3cd58b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1982" />
          <path clipRule="evenodd" d={svgPaths.p323dc000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1983" />
          <path clipRule="evenodd" d={svgPaths.p8fa4780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1984" />
          <path clipRule="evenodd" d={svgPaths.p1b077080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1985" />
          <path clipRule="evenodd" d={svgPaths.p25b7ea00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1986" />
          <path clipRule="evenodd" d={svgPaths.p18305800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1987" />
          <path clipRule="evenodd" d={svgPaths.p10389680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1988" />
          <path clipRule="evenodd" d={svgPaths.p1bf3df0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1989" />
          <path clipRule="evenodd" d={svgPaths.p2293a970} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1990" />
          <path clipRule="evenodd" d={svgPaths.pc5cee00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1991" />
          <path clipRule="evenodd" d={svgPaths.p992f800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1992" />
          <path clipRule="evenodd" d={svgPaths.p33bf9a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1993" />
          <path clipRule="evenodd" d={svgPaths.p1e67c880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1994" />
          <path clipRule="evenodd" d={svgPaths.p28541700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1995" />
          <path clipRule="evenodd" d={svgPaths.p39aa7c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1996" />
          <path clipRule="evenodd" d={svgPaths.p3caec300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1997" />
          <path clipRule="evenodd" d={svgPaths.p1883f580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1998" />
          <path clipRule="evenodd" d={svgPaths.p39d9a470} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_1999" />
          <path clipRule="evenodd" d={svgPaths.pab6ea00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2000" />
          <path clipRule="evenodd" d={svgPaths.p2ca61380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2001" />
          <path clipRule="evenodd" d={svgPaths.p20454370} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2002" />
          <path clipRule="evenodd" d={svgPaths.p3d7d4500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2003" />
          <path clipRule="evenodd" d={svgPaths.p26b69bc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2004" />
          <path clipRule="evenodd" d={svgPaths.p3b49b650} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2005" />
          <path clipRule="evenodd" d={svgPaths.p36ec3100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2006" />
          <path clipRule="evenodd" d={svgPaths.p1432a400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2007" />
          <path clipRule="evenodd" d={svgPaths.p22cf1df0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2008" />
          <path clipRule="evenodd" d={svgPaths.p3fd18f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2009" />
          <path clipRule="evenodd" d={svgPaths.p1ff82700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2010" />
          <path clipRule="evenodd" d={svgPaths.p2d8fca00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2011" />
          <path clipRule="evenodd" d={svgPaths.p212fcb80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2012" />
          <path clipRule="evenodd" d={svgPaths.p1940ab40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2013" />
          <path clipRule="evenodd" d={svgPaths.p2a5bf500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2014" />
          <path clipRule="evenodd" d={svgPaths.p12f76d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2015" />
          <path clipRule="evenodd" d={svgPaths.p20f56d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2016" />
          <path clipRule="evenodd" d={svgPaths.p367e34c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2017" />
          <path clipRule="evenodd" d={svgPaths.p12a6dd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2018" />
          <path clipRule="evenodd" d={svgPaths.p2b7df800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2019" />
          <path clipRule="evenodd" d={svgPaths.p2e3e9480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2020" />
          <path clipRule="evenodd" d={svgPaths.p3ec5f700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2021" />
          <path clipRule="evenodd" d={svgPaths.p3d7d8480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2022" />
          <path clipRule="evenodd" d={svgPaths.p3ad5a900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2023" />
          <path clipRule="evenodd" d={svgPaths.p358008f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2024" />
          <path clipRule="evenodd" d={svgPaths.p3f4bda00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2025" />
          <path clipRule="evenodd" d={svgPaths.p29e24f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2026" />
          <path clipRule="evenodd" d={svgPaths.p32337580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2027" />
          <path clipRule="evenodd" d={svgPaths.p3e233800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2028" />
          <path clipRule="evenodd" d={svgPaths.p8071400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2029" />
          <path clipRule="evenodd" d={svgPaths.p1f3ff000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2030" />
          <path clipRule="evenodd" d={svgPaths.pd094700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2031" />
          <path clipRule="evenodd" d={svgPaths.p1cb34080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2032" />
          <path clipRule="evenodd" d={svgPaths.p28a59400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2033" />
          <path clipRule="evenodd" d={svgPaths.p20dbcb40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2034" />
          <path clipRule="evenodd" d={svgPaths.p1f5b6800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2035" />
          <path clipRule="evenodd" d={svgPaths.p1d756800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2036" />
          <path clipRule="evenodd" d={svgPaths.p29f37580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2037" />
          <path clipRule="evenodd" d={svgPaths.p2f35bb80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2038" />
          <path clipRule="evenodd" d={svgPaths.p14d71800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2039" />
          <path clipRule="evenodd" d={svgPaths.p11a52600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2040" />
          <path clipRule="evenodd" d={svgPaths.p32174400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2041" />
          <path clipRule="evenodd" d={svgPaths.p25edfcf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2042" />
          <path clipRule="evenodd" d={svgPaths.p4314200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2043" />
          <path clipRule="evenodd" d={svgPaths.p3714e600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2044" />
          <path clipRule="evenodd" d={svgPaths.p339b3580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2045" />
          <path clipRule="evenodd" d={svgPaths.p6af0300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2046" />
          <path clipRule="evenodd" d={svgPaths.p3a355f70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2047" />
          <path clipRule="evenodd" d={svgPaths.p3d396500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2048" />
          <path clipRule="evenodd" d={svgPaths.p3f381000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2049" />
          <path clipRule="evenodd" d={svgPaths.p27202f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2050" />
          <path clipRule="evenodd" d={svgPaths.p3c6a780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2051" />
          <path clipRule="evenodd" d={svgPaths.p24b27b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2052" />
          <path clipRule="evenodd" d={svgPaths.p244c6100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2053" />
          <path clipRule="evenodd" d={svgPaths.p2df1b300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2054" />
          <path clipRule="evenodd" d={svgPaths.p11692980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2055" />
          <path clipRule="evenodd" d={svgPaths.p2a2a3b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2056" />
          <path clipRule="evenodd" d={svgPaths.p3340f900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2057" />
          <path clipRule="evenodd" d={svgPaths.p25f2f000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2058" />
          <path clipRule="evenodd" d={svgPaths.pc003900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2059" />
          <path clipRule="evenodd" d={svgPaths.p1370fa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2060" />
          <path clipRule="evenodd" d={svgPaths.p1780a080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2061" />
          <path clipRule="evenodd" d={svgPaths.p2c6c7900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2062" />
          <path clipRule="evenodd" d={svgPaths.p1f1d4780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2063" />
          <path clipRule="evenodd" d={svgPaths.p32a40880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2064" />
          <path clipRule="evenodd" d={svgPaths.p3a678440} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2065" />
          <path clipRule="evenodd" d={svgPaths.p2ff53170} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2066" />
          <path clipRule="evenodd" d={svgPaths.p12194980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2067" />
          <path clipRule="evenodd" d={svgPaths.pfedd100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2068" />
          <path clipRule="evenodd" d={svgPaths.pde60000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2069" />
          <path clipRule="evenodd" d={svgPaths.p3e5efc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2070" />
          <path clipRule="evenodd" d={svgPaths.pdcdeb80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2071" />
          <path clipRule="evenodd" d={svgPaths.p3ccfd480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2072" />
          <path clipRule="evenodd" d={svgPaths.pd8aba00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2073" />
          <path clipRule="evenodd" d={svgPaths.p149cd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2074" />
          <path clipRule="evenodd" d={svgPaths.p37268400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2075" />
          <path clipRule="evenodd" d={svgPaths.p68d8b0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2076" />
          <path clipRule="evenodd" d={svgPaths.p151a900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2077" />
          <path clipRule="evenodd" d={svgPaths.p4a10500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2078" />
          <path clipRule="evenodd" d={svgPaths.pa30cc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2079" />
          <path clipRule="evenodd" d={svgPaths.p24560900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2080" />
          <path clipRule="evenodd" d={svgPaths.p13bab30} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2081" />
          <path clipRule="evenodd" d={svgPaths.p11b8880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2082" />
          <path clipRule="evenodd" d={svgPaths.pf9f7c71} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2083" />
          <path clipRule="evenodd" d={svgPaths.p1523b780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2084" />
          <path clipRule="evenodd" d={svgPaths.p3fe1200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2085" />
          <path clipRule="evenodd" d={svgPaths.p4f4faf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2086" />
          <path clipRule="evenodd" d={svgPaths.p1bdf7c30} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2087" />
          <path clipRule="evenodd" d={svgPaths.p8f95780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2088" />
          <path clipRule="evenodd" d={svgPaths.p1be3a900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2089" />
          <path clipRule="evenodd" d={svgPaths.p6aa700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2090" />
          <path clipRule="evenodd" d={svgPaths.p3ce58c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2091" />
          <path clipRule="evenodd" d={svgPaths.p3b169020} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2092" />
          <path clipRule="evenodd" d={svgPaths.p23f18800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2093" />
          <path clipRule="evenodd" d={svgPaths.p23c51540} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2094" />
          <path clipRule="evenodd" d={svgPaths.p7e8a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2095" />
          <path clipRule="evenodd" d={svgPaths.p391ddc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2096" />
          <path clipRule="evenodd" d={svgPaths.p24019580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2097" />
          <path clipRule="evenodd" d={svgPaths.p2baa8100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2098" />
          <path clipRule="evenodd" d={svgPaths.p5c0c600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2099" />
          <path clipRule="evenodd" d={svgPaths.p14403a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2100" />
          <path clipRule="evenodd" d={svgPaths.p6ceadf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2101" />
          <path clipRule="evenodd" d={svgPaths.p354b0130} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2102" />
          <path clipRule="evenodd" d={svgPaths.p377ec300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2103" />
          <path clipRule="evenodd" d={svgPaths.p1f00fa80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2104" />
          <path clipRule="evenodd" d={svgPaths.p25230900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2105" />
          <path clipRule="evenodd" d={svgPaths.p3bf9de00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2106" />
          <path clipRule="evenodd" d={svgPaths.p35f91a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2107" />
          <path clipRule="evenodd" d={svgPaths.p27adfb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2108" />
          <path clipRule="evenodd" d={svgPaths.p3bc4b572} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2109" />
          <path clipRule="evenodd" d={svgPaths.p3fedda00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2110" />
          <path clipRule="evenodd" d={svgPaths.p29fa6200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2111" />
          <path clipRule="evenodd" d={svgPaths.p19804900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2112" />
          <path clipRule="evenodd" d={svgPaths.p1148700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2113" />
          <path clipRule="evenodd" d={svgPaths.p329d4680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2114" />
          <path clipRule="evenodd" d={svgPaths.p1bd1f480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2115" />
          <path clipRule="evenodd" d={svgPaths.p10ce1100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2116" />
          <path clipRule="evenodd" d={svgPaths.p164dd40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2117" />
          <path clipRule="evenodd" d={svgPaths.p3f9f3700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2118" />
          <path clipRule="evenodd" d={svgPaths.p1e1d1e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2119" />
          <path clipRule="evenodd" d={svgPaths.p1a2ad180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2120" />
          <path clipRule="evenodd" d={svgPaths.p25e63c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2121" />
          <path clipRule="evenodd" d={svgPaths.p297765c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2122" />
          <path clipRule="evenodd" d={svgPaths.pe676700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2123" />
          <path clipRule="evenodd" d={svgPaths.p3e8f8f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2124" />
          <path clipRule="evenodd" d={svgPaths.p27a6bf00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2125" />
          <path clipRule="evenodd" d={svgPaths.p71d3200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2126" />
          <path clipRule="evenodd" d={svgPaths.p3fc38780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2127" />
          <path clipRule="evenodd" d={svgPaths.p16b5ce00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2128" />
          <path clipRule="evenodd" d={svgPaths.p1e05af00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2129" />
          <path clipRule="evenodd" d={svgPaths.p1b5cee00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2130" />
          <path clipRule="evenodd" d={svgPaths.p698e780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2131" />
          <path clipRule="evenodd" d={svgPaths.p4fd1980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2132" />
          <path clipRule="evenodd" d={svgPaths.p3f86f200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2133" />
          <path clipRule="evenodd" d={svgPaths.p2c4ca380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2134" />
          <path clipRule="evenodd" d={svgPaths.pbcfb600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2135" />
          <path clipRule="evenodd" d={svgPaths.p2d617b70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2136" />
          <path clipRule="evenodd" d={svgPaths.p3833ad80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2137" />
          <path clipRule="evenodd" d={svgPaths.p25d53500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2138" />
          <path clipRule="evenodd" d={svgPaths.p38968c70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2139" />
          <path clipRule="evenodd" d={svgPaths.p33b33900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2140" />
          <path clipRule="evenodd" d={svgPaths.p2b9f77c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2141" />
          <path clipRule="evenodd" d={svgPaths.p16c5da00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2142" />
          <path clipRule="evenodd" d={svgPaths.p6527680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2143" />
          <path clipRule="evenodd" d={svgPaths.p38134300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2144" />
          <path clipRule="evenodd" d={svgPaths.p37d0bd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2145" />
          <path clipRule="evenodd" d={svgPaths.p30d58800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2146" />
          <path clipRule="evenodd" d={svgPaths.p283d3500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2147" />
          <path clipRule="evenodd" d={svgPaths.p3751eb80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2148" />
          <path clipRule="evenodd" d={svgPaths.p1f0a6300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2149" />
          <path clipRule="evenodd" d={svgPaths.p1e297a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2150" />
          <path clipRule="evenodd" d={svgPaths.p7713100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2151" />
          <path clipRule="evenodd" d={svgPaths.p7e4a600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2152" />
          <path clipRule="evenodd" d={svgPaths.p3fa04c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2153" />
          <path clipRule="evenodd" d={svgPaths.p14418200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2154" />
          <path clipRule="evenodd" d={svgPaths.p9d44b70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2155" />
          <path clipRule="evenodd" d={svgPaths.p376fae00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2156" />
          <path clipRule="evenodd" d={svgPaths.p32e53e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2157" />
          <path clipRule="evenodd" d={svgPaths.p34dac9f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2158" />
          <path clipRule="evenodd" d={svgPaths.p37260a0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2159" />
          <path clipRule="evenodd" d={svgPaths.pb91ff80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2160" />
          <path clipRule="evenodd" d={svgPaths.p1a06180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2161" />
          <path clipRule="evenodd" d={svgPaths.p1159ea72} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2162" />
          <path clipRule="evenodd" d={svgPaths.p32f04500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2163" />
          <path clipRule="evenodd" d={svgPaths.p29f4a100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2164" />
          <path clipRule="evenodd" d={svgPaths.p97c7c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2165" />
          <path clipRule="evenodd" d={svgPaths.peb45c40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2166" />
          <path clipRule="evenodd" d={svgPaths.p35203580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2167" />
          <path clipRule="evenodd" d={svgPaths.p1a18a480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2168" />
          <path clipRule="evenodd" d={svgPaths.p3727de80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2169" />
          <path clipRule="evenodd" d={svgPaths.p20959300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2170" />
          <path clipRule="evenodd" d={svgPaths.p29e02c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2171" />
          <path clipRule="evenodd" d={svgPaths.p3b819b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2172" />
          <path clipRule="evenodd" d={svgPaths.p2b4f5200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2173" />
          <path clipRule="evenodd" d={svgPaths.p26c35d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2174" />
          <path clipRule="evenodd" d={svgPaths.p2ba66800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2175" />
          <path clipRule="evenodd" d={svgPaths.p2a901480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2176" />
          <path clipRule="evenodd" d={svgPaths.p3d0cf0a0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2177" />
          <path clipRule="evenodd" d={svgPaths.p3b021600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2178" />
          <path clipRule="evenodd" d={svgPaths.p3a18c000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2179" />
          <path clipRule="evenodd" d={svgPaths.pdcbac00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2180" />
          <path clipRule="evenodd" d={svgPaths.p1f522300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2181" />
          <path clipRule="evenodd" d={svgPaths.p3c40ec80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2182" />
          <path clipRule="evenodd" d={svgPaths.p1a632d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2183" />
          <path clipRule="evenodd" d={svgPaths.p1eb76080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2184" />
          <path clipRule="evenodd" d={svgPaths.p9210e70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2185" />
          <path clipRule="evenodd" d={svgPaths.p663ae00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2186" />
          <path clipRule="evenodd" d={svgPaths.p12dcaac0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2187" />
          <path clipRule="evenodd" d={svgPaths.p20a6d700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2188" />
          <path clipRule="evenodd" d={svgPaths.p1953d900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2189" />
          <path clipRule="evenodd" d={svgPaths.p247fdf00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2190" />
          <path clipRule="evenodd" d={svgPaths.p13bcb800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2191" />
          <path clipRule="evenodd" d={svgPaths.pa5db840} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2192" />
          <path clipRule="evenodd" d={svgPaths.p20fa6a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2193" />
          <path clipRule="evenodd" d={svgPaths.p2311aa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2194" />
          <path clipRule="evenodd" d={svgPaths.peef2580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2195" />
          <path clipRule="evenodd" d={svgPaths.p2a717e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2196" />
          <path clipRule="evenodd" d={svgPaths.pd556900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2197" />
          <path clipRule="evenodd" d={svgPaths.pc047780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2198" />
          <path clipRule="evenodd" d={svgPaths.p6059f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2199" />
          <path clipRule="evenodd" d={svgPaths.pf2cb480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2200" />
          <path clipRule="evenodd" d={svgPaths.p2429d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2201" />
          <path clipRule="evenodd" d={svgPaths.p1f7dbb80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2202" />
          <path clipRule="evenodd" d={svgPaths.p19f53840} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2203" />
          <path clipRule="evenodd" d={svgPaths.p146cdd30} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2204" />
          <path clipRule="evenodd" d={svgPaths.p63620f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2205" />
          <path clipRule="evenodd" d={svgPaths.p2741900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2206" />
          <path clipRule="evenodd" d={svgPaths.p1fb63070} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2207" />
          <path clipRule="evenodd" d={svgPaths.p2c224170} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2208" />
          <path clipRule="evenodd" d={svgPaths.p331a2080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2209" />
          <path clipRule="evenodd" d={svgPaths.p32ff9e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2210" />
          <path clipRule="evenodd" d={svgPaths.p355bff00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2211" />
          <path clipRule="evenodd" d={svgPaths.p17409880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2212" />
          <path clipRule="evenodd" d={svgPaths.p784c400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2213" />
          <path clipRule="evenodd" d={svgPaths.p3802400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2214" />
          <path clipRule="evenodd" d={svgPaths.p12525e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2215" />
          <path clipRule="evenodd" d={svgPaths.pd8d8900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2216" />
          <path clipRule="evenodd" d={svgPaths.p1eadcc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2217" />
          <path clipRule="evenodd" d={svgPaths.p9a4dcf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2218" />
          <path clipRule="evenodd" d={svgPaths.p3abf6f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2219" />
          <path clipRule="evenodd" d={svgPaths.pbd5d080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2220" />
          <path clipRule="evenodd" d={svgPaths.p2f234080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2221" />
          <path clipRule="evenodd" d={svgPaths.p9071e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2222" />
          <path clipRule="evenodd" d={svgPaths.pe1dd500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2223" />
          <path clipRule="evenodd" d={svgPaths.p270fe700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2224" />
          <path clipRule="evenodd" d={svgPaths.p35432500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2225" />
          <path clipRule="evenodd" d={svgPaths.p11b9f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2226" />
          <path clipRule="evenodd" d={svgPaths.p4ac22f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2227" />
          <path clipRule="evenodd" d={svgPaths.p1d68cc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2228" />
          <path clipRule="evenodd" d={svgPaths.p29160bf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2229" />
          <path clipRule="evenodd" d={svgPaths.p3061ce00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2230" />
          <path clipRule="evenodd" d={svgPaths.p109a8e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2231" />
          <path clipRule="evenodd" d={svgPaths.p17d9c600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2232" />
          <path clipRule="evenodd" d={svgPaths.p1b895900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2233" />
          <path clipRule="evenodd" d={svgPaths.p2c50ce80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2234" />
          <path clipRule="evenodd" d={svgPaths.pef39800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2235" />
          <path clipRule="evenodd" d={svgPaths.p1e8b2570} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2236" />
          <path clipRule="evenodd" d={svgPaths.p36f12600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2237" />
          <path clipRule="evenodd" d={svgPaths.p392c50b0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2238" />
          <path clipRule="evenodd" d={svgPaths.p3c68b6b0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2239" />
          <path clipRule="evenodd" d={svgPaths.p3a079e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2240" />
          <path clipRule="evenodd" d={svgPaths.p2a780400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2241" />
          <path clipRule="evenodd" d={svgPaths.p23010200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2242" />
          <path clipRule="evenodd" d={svgPaths.p1d7d8f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2243" />
          <path clipRule="evenodd" d={svgPaths.p3cb76680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2244" />
          <path clipRule="evenodd" d={svgPaths.p4bf6c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2245" />
          <path clipRule="evenodd" d={svgPaths.p37fd86f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2246" />
          <path clipRule="evenodd" d={svgPaths.p6ae1600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2247" />
          <path clipRule="evenodd" d={svgPaths.p1ac14b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2248" />
          <path clipRule="evenodd" d={svgPaths.p9aa9580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2249" />
          <path clipRule="evenodd" d={svgPaths.pbc44a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2250" />
          <path clipRule="evenodd" d={svgPaths.p19436c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2251" />
          <path clipRule="evenodd" d={svgPaths.p276f9280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2252" />
          <path clipRule="evenodd" d={svgPaths.p3d4fb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2253" />
          <path clipRule="evenodd" d={svgPaths.p391ab300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2254" />
          <path clipRule="evenodd" d={svgPaths.p33749200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2255" />
          <path clipRule="evenodd" d={svgPaths.p2e7aac80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2256" />
          <path clipRule="evenodd" d={svgPaths.p3d287700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2257" />
          <path clipRule="evenodd" d={svgPaths.p3e9b9900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2258" />
          <path clipRule="evenodd" d={svgPaths.p2355a600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2259" />
          <path clipRule="evenodd" d={svgPaths.p154f9880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2260" />
          <path clipRule="evenodd" d={svgPaths.p38b77190} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2261" />
          <path clipRule="evenodd" d={svgPaths.p283f33f2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2262" />
          <path clipRule="evenodd" d={svgPaths.p3c9e5580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2263" />
          <path clipRule="evenodd" d={svgPaths.p30745100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2264" />
          <path clipRule="evenodd" d={svgPaths.pa73e800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2265" />
          <path clipRule="evenodd" d={svgPaths.p15da60c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2266" />
          <path clipRule="evenodd" d={svgPaths.p2fed810} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2267" />
          <path clipRule="evenodd" d={svgPaths.p3a47a900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2268" />
          <path clipRule="evenodd" d={svgPaths.p1919c700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2269" />
          <path clipRule="evenodd" d={svgPaths.p3c3fa900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2270" />
          <path clipRule="evenodd" d={svgPaths.p84be8f1} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2271" />
          <path clipRule="evenodd" d={svgPaths.p105e5500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2272" />
          <path clipRule="evenodd" d={svgPaths.p1e233980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2273" />
          <path clipRule="evenodd" d={svgPaths.p1cf7ea80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2274" />
          <path clipRule="evenodd" d={svgPaths.p18681d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2275" />
          <path clipRule="evenodd" d={svgPaths.p160ec700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2276" />
          <path clipRule="evenodd" d={svgPaths.p335b5df0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2277" />
          <path clipRule="evenodd" d={svgPaths.p5561e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2278" />
          <path clipRule="evenodd" d={svgPaths.p21669180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2279" />
          <path clipRule="evenodd" d={svgPaths.p1d311f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2280" />
          <path clipRule="evenodd" d={svgPaths.p1d880c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2281" />
          <path clipRule="evenodd" d={svgPaths.p1fb1c700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2282" />
          <path clipRule="evenodd" d={svgPaths.p243b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2283" />
          <path clipRule="evenodd" d={svgPaths.p2e5e1700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2284" />
          <path clipRule="evenodd" d={svgPaths.p3a3cc980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2285" />
          <path clipRule="evenodd" d={svgPaths.pde91e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2286" />
          <path clipRule="evenodd" d={svgPaths.p14c1d680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2287" />
          <path clipRule="evenodd" d={svgPaths.p36e53500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2288" />
          <path clipRule="evenodd" d={svgPaths.p1e7a3d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2289" />
          <path clipRule="evenodd" d={svgPaths.p14999d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2290" />
          <path clipRule="evenodd" d={svgPaths.p31317df0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2291" />
          <path clipRule="evenodd" d={svgPaths.p23286d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2292" />
          <path clipRule="evenodd" d={svgPaths.pdf10040} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2293" />
          <path clipRule="evenodd" d={svgPaths.p31117140} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2294" />
          <path clipRule="evenodd" d={svgPaths.p1b46780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2295" />
          <path clipRule="evenodd" d={svgPaths.p386d5d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2296" />
          <path clipRule="evenodd" d={svgPaths.p31ab4600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2297" />
          <path clipRule="evenodd" d={svgPaths.p3e8f7000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2298" />
          <path clipRule="evenodd" d={svgPaths.p10c2b9a0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2299" />
          <path clipRule="evenodd" d={svgPaths.p16865080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2300" />
          <path clipRule="evenodd" d={svgPaths.p3b754600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2301" />
          <path clipRule="evenodd" d={svgPaths.p954f800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2302" />
          <path clipRule="evenodd" d={svgPaths.p2f182400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2303" />
          <path clipRule="evenodd" d={svgPaths.pefbfb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2304" />
          <path clipRule="evenodd" d={svgPaths.p184c3dc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2305" />
          <path clipRule="evenodd" d={svgPaths.p35164980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2306" />
          <path clipRule="evenodd" d={svgPaths.p3085a000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2307" />
          <path clipRule="evenodd" d={svgPaths.p24f5c100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2308" />
          <path clipRule="evenodd" d={svgPaths.p3a90a500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2309" />
          <path clipRule="evenodd" d={svgPaths.p30e47700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2310" />
          <path clipRule="evenodd" d={svgPaths.p2b18fd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2311" />
          <path clipRule="evenodd" d={svgPaths.p12929080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2312" />
          <path clipRule="evenodd" d={svgPaths.p230f7f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2313" />
          <path clipRule="evenodd" d={svgPaths.p39729d40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2314" />
          <path clipRule="evenodd" d={svgPaths.pdf9db00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2315" />
          <path clipRule="evenodd" d={svgPaths.p313f09f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2316" />
          <path clipRule="evenodd" d={svgPaths.p2007e000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2317" />
          <path clipRule="evenodd" d={svgPaths.p687b200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2318" />
          <path clipRule="evenodd" d={svgPaths.p10e60c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2319" />
          <path clipRule="evenodd" d={svgPaths.p1f482500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2320" />
          <path clipRule="evenodd" d={svgPaths.p3ac3c900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2321" />
          <path clipRule="evenodd" d={svgPaths.pa8aa5c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2322" />
          <path clipRule="evenodd" d={svgPaths.p3ffe4740} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2323" />
          <path clipRule="evenodd" d={svgPaths.p18aace40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2324" />
          <path clipRule="evenodd" d={svgPaths.p325e2180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2325" />
          <path clipRule="evenodd" d={svgPaths.p360b4100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2326" />
          <path clipRule="evenodd" d={svgPaths.p14accfb0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2327" />
          <path clipRule="evenodd" d={svgPaths.pbeab00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2328" />
          <path clipRule="evenodd" d={svgPaths.p10c9a100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2329" />
          <path clipRule="evenodd" d={svgPaths.p131b9700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2330" />
          <path clipRule="evenodd" d={svgPaths.pcad000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2331" />
          <path clipRule="evenodd" d={svgPaths.p1f3c1900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2332" />
          <path clipRule="evenodd" d={svgPaths.pf336c40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2333" />
          <path clipRule="evenodd" d={svgPaths.pb7fb580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2334" />
          <path clipRule="evenodd" d={svgPaths.p3d7d9100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2335" />
          <path clipRule="evenodd" d={svgPaths.p3327f1c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2336" />
          <path clipRule="evenodd" d={svgPaths.p1910a0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2337" />
          <path clipRule="evenodd" d={svgPaths.pae98e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2338" />
          <path clipRule="evenodd" d={svgPaths.p6444d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2339" />
          <path clipRule="evenodd" d={svgPaths.p24e304f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2340" />
          <path clipRule="evenodd" d={svgPaths.p168e0b40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2341" />
          <path clipRule="evenodd" d={svgPaths.p180ae300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2342" />
          <path clipRule="evenodd" d={svgPaths.p1da6780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2343" />
          <path clipRule="evenodd" d={svgPaths.p15e88500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2344" />
          <path clipRule="evenodd" d={svgPaths.p1c8cf48} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2345" />
          <path clipRule="evenodd" d={svgPaths.p30abddc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2346" />
          <path clipRule="evenodd" d={svgPaths.pb362600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2347" />
          <path clipRule="evenodd" d={svgPaths.p2d4ea800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2348" />
          <path clipRule="evenodd" d={svgPaths.p15cdb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2349" />
          <path clipRule="evenodd" d={svgPaths.p9535380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2350" />
          <path clipRule="evenodd" d={svgPaths.p3f030300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2351" />
          <path clipRule="evenodd" d={svgPaths.p118ae780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2352" />
          <path clipRule="evenodd" d={svgPaths.p15179880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2353" />
          <path clipRule="evenodd" d={svgPaths.p3db9dba0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2354" />
          <path clipRule="evenodd" d={svgPaths.p15da8e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2355" />
          <path clipRule="evenodd" d={svgPaths.p23004080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2356" />
          <path clipRule="evenodd" d={svgPaths.p13a94300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2357" />
          <path clipRule="evenodd" d={svgPaths.p156b7e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2358" />
          <path clipRule="evenodd" d={svgPaths.p36051900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2359" />
          <path clipRule="evenodd" d={svgPaths.p3268b180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2360" />
          <path clipRule="evenodd" d={svgPaths.p3066200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2361" />
          <path clipRule="evenodd" d={svgPaths.p1d353f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2362" />
          <path clipRule="evenodd" d={svgPaths.p2d673f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2363" />
          <path clipRule="evenodd" d={svgPaths.p36122880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2364" />
          <path clipRule="evenodd" d={svgPaths.p2d91e800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2365" />
          <path clipRule="evenodd" d={svgPaths.p2e2b2800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2366" />
          <path clipRule="evenodd" d={svgPaths.p17f8d480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2367" />
          <path clipRule="evenodd" d={svgPaths.p9249500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2368" />
          <path clipRule="evenodd" d={svgPaths.p1616ad80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2369" />
          <path clipRule="evenodd" d={svgPaths.p85cf880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2370" />
          <path clipRule="evenodd" d={svgPaths.p1ca02700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2371" />
          <path clipRule="evenodd" d={svgPaths.pe576980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2372" />
          <path clipRule="evenodd" d={svgPaths.p6d67180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2373" />
          <path clipRule="evenodd" d={svgPaths.p356e0000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2374" />
          <path clipRule="evenodd" d={svgPaths.p10bb5280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2375" />
          <path clipRule="evenodd" d={svgPaths.p1a32ff00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2376" />
          <path clipRule="evenodd" d={svgPaths.p1e90c980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2377" />
          <path clipRule="evenodd" d={svgPaths.p3e80b110} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2378" />
          <path clipRule="evenodd" d={svgPaths.p21cd4d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2379" />
          <path clipRule="evenodd" d={svgPaths.pf56a080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2380" />
          <path clipRule="evenodd" d={svgPaths.pb722680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2381" />
          <path clipRule="evenodd" d={svgPaths.p1a70500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2382" />
          <path clipRule="evenodd" d={svgPaths.pe5cbf20} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2383" />
          <path clipRule="evenodd" d={svgPaths.p62be180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2384" />
          <path clipRule="evenodd" d={svgPaths.p242b0800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2385" />
          <path clipRule="evenodd" d={svgPaths.p10e779c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2386" />
          <path clipRule="evenodd" d={svgPaths.p567e970} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2387" />
          <path clipRule="evenodd" d={svgPaths.p34563400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2388" />
          <path clipRule="evenodd" d={svgPaths.p3a80b000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2389" />
          <path clipRule="evenodd" d={svgPaths.p1814c580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2390" />
          <path clipRule="evenodd" d={svgPaths.p2294cd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2391" />
          <path clipRule="evenodd" d={svgPaths.p15bb3490} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2392" />
          <path clipRule="evenodd" d={svgPaths.p1a1c8f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2393" />
          <path clipRule="evenodd" d={svgPaths.p3172a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2394" />
          <path clipRule="evenodd" d={svgPaths.p3b49de00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2395" />
          <path clipRule="evenodd" d={svgPaths.p3fb8a800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2396" />
          <path clipRule="evenodd" d={svgPaths.p12adb8a0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2397" />
          <path clipRule="evenodd" d={svgPaths.p100cde80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2398" />
          <path clipRule="evenodd" d={svgPaths.p23ce18c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2399" />
          <path clipRule="evenodd" d={svgPaths.p1e7080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2400" />
          <path clipRule="evenodd" d={svgPaths.p1bc23f40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2401" />
          <path clipRule="evenodd" d={svgPaths.p17009a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2402" />
          <path clipRule="evenodd" d={svgPaths.pc134f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2403" />
          <path clipRule="evenodd" d={svgPaths.pfdb9200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2404" />
          <path clipRule="evenodd" d={svgPaths.p3545a100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2405" />
          <path clipRule="evenodd" d={svgPaths.p39177880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2406" />
          <path clipRule="evenodd" d={svgPaths.p22367d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2407" />
          <path clipRule="evenodd" d={svgPaths.p16b68b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2408" />
          <path clipRule="evenodd" d={svgPaths.p233cd980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2409" />
          <path clipRule="evenodd" d={svgPaths.p3985d780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2410" />
          <path clipRule="evenodd" d={svgPaths.p25bf4280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2411" />
          <path clipRule="evenodd" d={svgPaths.p2f3f1a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2412" />
          <path clipRule="evenodd" d={svgPaths.p30831200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2413" />
          <path clipRule="evenodd" d={svgPaths.p35c30300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2414" />
          <path clipRule="evenodd" d={svgPaths.p116b5580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2415" />
          <path clipRule="evenodd" d={svgPaths.p29d39380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2416" />
          <path clipRule="evenodd" d={svgPaths.p2281480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2417" />
          <path clipRule="evenodd" d={svgPaths.p2fb88400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2418" />
          <path clipRule="evenodd" d={svgPaths.p199b0200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2419" />
          <path clipRule="evenodd" d={svgPaths.p200e9cf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2420" />
          <path clipRule="evenodd" d={svgPaths.p19aa18c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2421" />
          <path clipRule="evenodd" d={svgPaths.p38174900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2422" />
          <path clipRule="evenodd" d={svgPaths.p2f65100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2423" />
          <path clipRule="evenodd" d={svgPaths.p17415670} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2424" />
          <path clipRule="evenodd" d={svgPaths.pa102540} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2425" />
          <path clipRule="evenodd" d={svgPaths.p9ef5d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2426" />
          <path clipRule="evenodd" d={svgPaths.p1f704900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2427" />
          <path clipRule="evenodd" d={svgPaths.p903a900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2428" />
          <path clipRule="evenodd" d={svgPaths.p3e79f980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2429" />
          <path clipRule="evenodd" d={svgPaths.p30cf6f70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2430" />
          <path clipRule="evenodd" d={svgPaths.p3175eb80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2431" />
          <path clipRule="evenodd" d={svgPaths.p8b4e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2432" />
          <path clipRule="evenodd" d={svgPaths.p166b5380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2433" />
          <path clipRule="evenodd" d={svgPaths.p3d2f5580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2434" />
          <path clipRule="evenodd" d={svgPaths.p34c84f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2435" />
          <path clipRule="evenodd" d={svgPaths.p34df3cf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2436" />
          <path clipRule="evenodd" d={svgPaths.pe886e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2437" />
          <path clipRule="evenodd" d={svgPaths.p27ec5380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2438" />
          <path clipRule="evenodd" d={svgPaths.pd7fd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2439" />
          <path clipRule="evenodd" d={svgPaths.p36e3900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2440" />
          <path clipRule="evenodd" d={svgPaths.p1569b000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2441" />
          <path clipRule="evenodd" d={svgPaths.p151c69c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2442" />
          <path clipRule="evenodd" d={svgPaths.p366a47f1} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2443" />
          <path clipRule="evenodd" d={svgPaths.p3c9ead80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2444" />
          <path clipRule="evenodd" d={svgPaths.pfe5aa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2445" />
          <path clipRule="evenodd" d={svgPaths.p24985b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2446" />
          <path clipRule="evenodd" d={svgPaths.p1c647100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2447" />
          <path clipRule="evenodd" d={svgPaths.p361a9700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2448" />
          <path clipRule="evenodd" d={svgPaths.p3de274c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2449" />
          <path clipRule="evenodd" d={svgPaths.pade8800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2450" />
          <path clipRule="evenodd" d={svgPaths.p1439f400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2451" />
          <path clipRule="evenodd" d={svgPaths.p20af8b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2452" />
          <path clipRule="evenodd" d={svgPaths.p11112200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2453" />
          <path clipRule="evenodd" d={svgPaths.p7547600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2454" />
          <path clipRule="evenodd" d={svgPaths.p385a6140} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2455" />
          <path clipRule="evenodd" d={svgPaths.p30a4f400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2456" />
          <path clipRule="evenodd" d={svgPaths.p790a8b0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2457" />
          <path clipRule="evenodd" d={svgPaths.p115a2400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2458" />
          <path clipRule="evenodd" d={svgPaths.p6827300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2459" />
          <path clipRule="evenodd" d={svgPaths.p3d99d600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2460" />
          <path clipRule="evenodd" d={svgPaths.p4061800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2461" />
          <path clipRule="evenodd" d={svgPaths.p3de3cc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2462" />
          <path clipRule="evenodd" d={svgPaths.p106f2f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2463" />
          <path clipRule="evenodd" d={svgPaths.p1d410540} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2464" />
          <path clipRule="evenodd" d={svgPaths.p36978b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2465" />
          <path clipRule="evenodd" d={svgPaths.p3314b500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2466" />
          <path clipRule="evenodd" d={svgPaths.p16637280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2467" />
          <path clipRule="evenodd" d={svgPaths.p1a4a4780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2468" />
          <path clipRule="evenodd" d={svgPaths.p393a9f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2469" />
          <path clipRule="evenodd" d={svgPaths.p1ef2f000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2470" />
          <path clipRule="evenodd" d={svgPaths.p829d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2471" />
          <path clipRule="evenodd" d={svgPaths.p39083200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2472" />
          <path clipRule="evenodd" d={svgPaths.pe82a200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2473" />
          <path clipRule="evenodd" d={svgPaths.p1e8ba000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2474" />
          <path clipRule="evenodd" d={svgPaths.pa765d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2475" />
          <path clipRule="evenodd" d={svgPaths.p4145680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2476" />
          <path clipRule="evenodd" d={svgPaths.p22254700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2477" />
          <path clipRule="evenodd" d={svgPaths.p265cde00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2478" />
          <path clipRule="evenodd" d={svgPaths.p346e2a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2479" />
          <path clipRule="evenodd" d={svgPaths.p150b2480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2480" />
          <path clipRule="evenodd" d={svgPaths.p2707fc80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2481" />
          <path clipRule="evenodd" d={svgPaths.p278ebe00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2482" />
          <path clipRule="evenodd" d={svgPaths.p32286180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2483" />
          <path clipRule="evenodd" d={svgPaths.p27d72600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2484" />
          <path clipRule="evenodd" d={svgPaths.p314c0c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2485" />
          <path clipRule="evenodd" d={svgPaths.p3817ba00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2486" />
          <path clipRule="evenodd" d={svgPaths.p23401b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2487" />
          <path clipRule="evenodd" d={svgPaths.p5ebdaf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2488" />
          <path clipRule="evenodd" d={svgPaths.p22bbb80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2489" />
          <path clipRule="evenodd" d={svgPaths.p1bfebc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2490" />
          <path clipRule="evenodd" d={svgPaths.p2bd2700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2491" />
          <path clipRule="evenodd" d={svgPaths.p21b7b200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2492" />
          <path clipRule="evenodd" d={svgPaths.p11e30900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2493" />
          <path clipRule="evenodd" d={svgPaths.p2056d480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2494" />
          <path clipRule="evenodd" d={svgPaths.p2667c280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2495" />
          <path clipRule="evenodd" d={svgPaths.p1732c180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2496" />
          <path clipRule="evenodd" d={svgPaths.p7d93500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2497" />
          <path clipRule="evenodd" d={svgPaths.p3be96480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2498" />
          <path clipRule="evenodd" d={svgPaths.p13d3e500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2499" />
          <path clipRule="evenodd" d={svgPaths.p1cf28100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2500" />
          <path clipRule="evenodd" d={svgPaths.pc2897f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2501" />
          <path clipRule="evenodd" d={svgPaths.p1fc867f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2502" />
          <path clipRule="evenodd" d={svgPaths.p4577900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2503" />
          <path clipRule="evenodd" d={svgPaths.p2ebd9f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2504" />
          <path clipRule="evenodd" d={svgPaths.p13c39d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2505" />
          <path clipRule="evenodd" d={svgPaths.p29276700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2506" />
          <path clipRule="evenodd" d={svgPaths.p968a800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2507" />
          <path clipRule="evenodd" d={svgPaths.p203c0900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2508" />
          <path clipRule="evenodd" d={svgPaths.p20fc0e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2509" />
          <path clipRule="evenodd" d={svgPaths.p23e95000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2510" />
          <path clipRule="evenodd" d={svgPaths.p34fbc400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2511" />
          <path clipRule="evenodd" d={svgPaths.p3a784a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2512" />
          <path clipRule="evenodd" d={svgPaths.pec6480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2513" />
          <path clipRule="evenodd" d={svgPaths.p3b220f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2514" />
          <path clipRule="evenodd" d={svgPaths.p35b55380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2515" />
          <path clipRule="evenodd" d={svgPaths.p2c294480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2516" />
          <path clipRule="evenodd" d={svgPaths.p7f14480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2517" />
          <path clipRule="evenodd" d={svgPaths.p25579d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2518" />
          <path clipRule="evenodd" d={svgPaths.p98d6f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2519" />
          <path clipRule="evenodd" d={svgPaths.p2908d900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2520" />
          <path clipRule="evenodd" d={svgPaths.p14f6f800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2521" />
          <path clipRule="evenodd" d={svgPaths.pd2a580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2522" />
          <path clipRule="evenodd" d={svgPaths.p5592580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2523" />
          <path clipRule="evenodd" d={svgPaths.p6bdc500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2524" />
          <path clipRule="evenodd" d={svgPaths.p2b48ae80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2525" />
          <path clipRule="evenodd" d={svgPaths.p4697d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2526" />
          <path clipRule="evenodd" d={svgPaths.p881c480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2527" />
          <path clipRule="evenodd" d={svgPaths.p1eb7c480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2528" />
          <path clipRule="evenodd" d={svgPaths.p3bd2bc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2529" />
          <path clipRule="evenodd" d={svgPaths.p288fc300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2530" />
          <path clipRule="evenodd" d={svgPaths.p2270c900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2531" />
          <path clipRule="evenodd" d={svgPaths.p1df2bd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2532" />
          <path clipRule="evenodd" d={svgPaths.p1f5c380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2533" />
          <path clipRule="evenodd" d={svgPaths.p6417180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2534" />
          <path clipRule="evenodd" d={svgPaths.p7d5dd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2535" />
          <path clipRule="evenodd" d={svgPaths.p36406000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2536" />
          <path clipRule="evenodd" d={svgPaths.p1c616680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2537" />
          <path clipRule="evenodd" d={svgPaths.p256bed00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2538" />
          <path clipRule="evenodd" d={svgPaths.pe83cec0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2539" />
          <path clipRule="evenodd" d={svgPaths.p28cbdd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2540" />
          <path clipRule="evenodd" d={svgPaths.p86c9300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2541" />
          <path clipRule="evenodd" d={svgPaths.p228bc700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2542" />
          <path clipRule="evenodd" d={svgPaths.p263bac00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2543" />
          <path clipRule="evenodd" d={svgPaths.p5621c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2544" />
          <path clipRule="evenodd" d={svgPaths.p7d10e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2545" />
          <path clipRule="evenodd" d={svgPaths.p3e47cb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2546" />
          <path clipRule="evenodd" d={svgPaths.p15c98a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2547" />
          <path clipRule="evenodd" d={svgPaths.p2ee90580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2548" />
          <path clipRule="evenodd" d={svgPaths.p237086c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2549" />
          <path clipRule="evenodd" d={svgPaths.pdf52800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2550" />
          <path clipRule="evenodd" d={svgPaths.p14fb8180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2551" />
          <path clipRule="evenodd" d={svgPaths.p43c1c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2552" />
          <path clipRule="evenodd" d={svgPaths.p2863e000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2553" />
          <path clipRule="evenodd" d={svgPaths.p2e115200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2554" />
          <path clipRule="evenodd" d={svgPaths.p55cfbc9} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2555" />
          <path clipRule="evenodd" d={svgPaths.p1f52440} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2556" />
          <path clipRule="evenodd" d={svgPaths.p2714a000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2557" />
          <path clipRule="evenodd" d={svgPaths.p1186fb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2558" />
          <path clipRule="evenodd" d={svgPaths.p1f96fb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2559" />
          <path clipRule="evenodd" d={svgPaths.p369b3200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2560" />
          <path clipRule="evenodd" d={svgPaths.p2c6a0e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2561" />
          <path clipRule="evenodd" d={svgPaths.p1aa88700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2562" />
          <path clipRule="evenodd" d={svgPaths.p11f20800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2563" />
          <path clipRule="evenodd" d={svgPaths.p285bdf00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2564" />
          <path clipRule="evenodd" d={svgPaths.p2b0ee800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2565" />
          <path clipRule="evenodd" d={svgPaths.paf89100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2566" />
          <path clipRule="evenodd" d={svgPaths.p66d6f40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2567" />
          <path clipRule="evenodd" d={svgPaths.pe269000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2568" />
          <path clipRule="evenodd" d={svgPaths.p30ca5680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2569" />
          <path clipRule="evenodd" d={svgPaths.p7d588f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2570" />
          <path clipRule="evenodd" d={svgPaths.p1237faf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2571" />
          <path clipRule="evenodd" d={svgPaths.p28c27100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2572" />
          <path clipRule="evenodd" d={svgPaths.p33280a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2573" />
          <path clipRule="evenodd" d={svgPaths.p98ba300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2574" />
          <path clipRule="evenodd" d={svgPaths.p20806e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2575" />
          <path clipRule="evenodd" d={svgPaths.p27968100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2576" />
          <path clipRule="evenodd" d={svgPaths.p2e727c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2577" />
          <path clipRule="evenodd" d={svgPaths.p37350c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2578" />
          <path clipRule="evenodd" d={svgPaths.p60813e0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2579" />
          <path clipRule="evenodd" d={svgPaths.p34b8e770} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2580" />
          <path clipRule="evenodd" d={svgPaths.p5357900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2581" />
          <path clipRule="evenodd" d={svgPaths.p2beb9980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2582" />
          <path clipRule="evenodd" d={svgPaths.p23caf480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2583" />
          <path clipRule="evenodd" d={svgPaths.p2d80600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2584" />
          <path clipRule="evenodd" d={svgPaths.p2af8800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2585" />
          <path clipRule="evenodd" d={svgPaths.p3c322a70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2586" />
          <path clipRule="evenodd" d={svgPaths.p20a7c500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2587" />
          <path clipRule="evenodd" d={svgPaths.pc3dde00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2588" />
          <path clipRule="evenodd" d={svgPaths.p3aa5bbf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2589" />
          <path clipRule="evenodd" d={svgPaths.p3e540b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2590" />
          <path clipRule="evenodd" d={svgPaths.p1cf4d700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2591" />
          <path clipRule="evenodd" d={svgPaths.p3e4a78f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2592" />
          <path clipRule="evenodd" d={svgPaths.p32993b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2593" />
          <path clipRule="evenodd" d={svgPaths.p2a046100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2594" />
          <path clipRule="evenodd" d={svgPaths.pf073bc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2595" />
          <path clipRule="evenodd" d={svgPaths.p7166b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2596" />
          <path clipRule="evenodd" d={svgPaths.p25362e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2597" />
          <path clipRule="evenodd" d={svgPaths.p1504d100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2598" />
          <path clipRule="evenodd" d={svgPaths.p2cb7a700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2599" />
          <path clipRule="evenodd" d={svgPaths.p1b19adc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2600" />
          <path clipRule="evenodd" d={svgPaths.p346d9c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2601" />
          <path clipRule="evenodd" d={svgPaths.p2e7923c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2602" />
          <path clipRule="evenodd" d={svgPaths.p19c06740} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2603" />
          <path clipRule="evenodd" d={svgPaths.p3cac7b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2604" />
          <path clipRule="evenodd" d={svgPaths.p16966470} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2605" />
          <path clipRule="evenodd" d={svgPaths.p3600700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2606" />
          <path clipRule="evenodd" d={svgPaths.p31984100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2607" />
          <path clipRule="evenodd" d={svgPaths.p1cd7df80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2608" />
          <path clipRule="evenodd" d={svgPaths.pdadca00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2609" />
          <path clipRule="evenodd" d={svgPaths.p2f669a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2610" />
          <path clipRule="evenodd" d={svgPaths.p17daf070} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2611" />
          <path clipRule="evenodd" d={svgPaths.p110afa80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2612" />
          <path clipRule="evenodd" d={svgPaths.p136fb100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2613" />
          <path clipRule="evenodd" d={svgPaths.p36142e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2614" />
          <path clipRule="evenodd" d={svgPaths.p26434b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2615" />
          <path clipRule="evenodd" d={svgPaths.p1541b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2616" />
          <path clipRule="evenodd" d={svgPaths.p125ce540} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2617" />
          <path clipRule="evenodd" d={svgPaths.p399c2300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2618" />
          <path clipRule="evenodd" d={svgPaths.p2a5ff940} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2619" />
          <path clipRule="evenodd" d={svgPaths.pbe68d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2620" />
          <path clipRule="evenodd" d={svgPaths.p38116900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2621" />
          <path clipRule="evenodd" d={svgPaths.p311f12f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2622" />
          <path clipRule="evenodd" d={svgPaths.p2b075e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2623" />
          <path clipRule="evenodd" d={svgPaths.pdc59e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2624" />
          <path clipRule="evenodd" d={svgPaths.p2e8f16c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2625" />
          <path clipRule="evenodd" d={svgPaths.pf776400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2626" />
          <path clipRule="evenodd" d={svgPaths.p1ca7fb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2627" />
          <path clipRule="evenodd" d={svgPaths.p32c5c600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2628" />
          <path clipRule="evenodd" d={svgPaths.p2e83d800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2629" />
          <path clipRule="evenodd" d={svgPaths.p3ab40600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2630" />
          <path clipRule="evenodd" d={svgPaths.p3baa8e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2631" />
          <path clipRule="evenodd" d={svgPaths.p352e00f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2632" />
          <path clipRule="evenodd" d={svgPaths.p14211f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2633" />
          <path clipRule="evenodd" d={svgPaths.p1d820700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2634" />
          <path clipRule="evenodd" d={svgPaths.p24d10400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2635" />
          <path clipRule="evenodd" d={svgPaths.p3026af00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2636" />
          <path clipRule="evenodd" d={svgPaths.p3ec1d200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2637" />
          <path clipRule="evenodd" d={svgPaths.p3bf5d8c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2638" />
          <path clipRule="evenodd" d={svgPaths.p12f48100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2639" />
          <path clipRule="evenodd" d={svgPaths.p1ab5dfb0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2640" />
          <path clipRule="evenodd" d={svgPaths.p113b4b70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2641" />
          <path clipRule="evenodd" d={svgPaths.p35b3100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2642" />
          <path clipRule="evenodd" d={svgPaths.p93976f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2643" />
          <path clipRule="evenodd" d={svgPaths.p37824700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2644" />
          <path clipRule="evenodd" d={svgPaths.p33631f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2645" />
          <path clipRule="evenodd" d={svgPaths.p2dd90e40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2646" />
          <path clipRule="evenodd" d={svgPaths.p31f70d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2647" />
          <path clipRule="evenodd" d={svgPaths.p3fa5c800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2648" />
          <path clipRule="evenodd" d={svgPaths.paec5500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2649" />
          <path clipRule="evenodd" d={svgPaths.pf694f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2650" />
          <path clipRule="evenodd" d={svgPaths.p12b89b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2651" />
          <path clipRule="evenodd" d={svgPaths.p4c32100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2652" />
          <path clipRule="evenodd" d={svgPaths.p133cfa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2653" />
          <path clipRule="evenodd" d={svgPaths.p296c2600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2654" />
          <path clipRule="evenodd" d={svgPaths.p177c41f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2655" />
          <path clipRule="evenodd" d={svgPaths.pfe9ee00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2656" />
          <path clipRule="evenodd" d={svgPaths.p2ea1bc80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2657" />
          <path clipRule="evenodd" d={svgPaths.p22c2e3f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2658" />
          <path clipRule="evenodd" d={svgPaths.pfcc6980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2659" />
          <path clipRule="evenodd" d={svgPaths.p29554d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2660" />
          <path clipRule="evenodd" d={svgPaths.p3cffa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2661" />
          <path clipRule="evenodd" d={svgPaths.p4ac7d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2662" />
          <path clipRule="evenodd" d={svgPaths.p16642f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2663" />
          <path clipRule="evenodd" d={svgPaths.p2d7e0e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2664" />
          <path clipRule="evenodd" d={svgPaths.p25efbf80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2665" />
          <path clipRule="evenodd" d={svgPaths.p219f8400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2666" />
          <path clipRule="evenodd" d={svgPaths.p3802b180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2667" />
          <path clipRule="evenodd" d={svgPaths.p14cbf500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2668" />
          <path clipRule="evenodd" d={svgPaths.p6736b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2669" />
          <path clipRule="evenodd" d={svgPaths.p2dfa0452} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2670" />
          <path clipRule="evenodd" d={svgPaths.p19ebcdc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2671" />
          <path clipRule="evenodd" d={svgPaths.p35f7e380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2672" />
          <path clipRule="evenodd" d={svgPaths.p19d780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2673" />
          <path clipRule="evenodd" d={svgPaths.p6914800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2674" />
          <path clipRule="evenodd" d={svgPaths.p11b53880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2675" />
          <path clipRule="evenodd" d={svgPaths.p5af4e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2676" />
          <path clipRule="evenodd" d={svgPaths.p1c989b40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2677" />
          <path clipRule="evenodd" d={svgPaths.p33948c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2678" />
          <path clipRule="evenodd" d={svgPaths.p2d54e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2679" />
          <path clipRule="evenodd" d={svgPaths.pc0cf080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2680" />
          <path clipRule="evenodd" d={svgPaths.p23bc9e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2681" />
          <path clipRule="evenodd" d={svgPaths.p10decd72} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2682" />
          <path clipRule="evenodd" d={svgPaths.p4ea2580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2683" />
          <path clipRule="evenodd" d={svgPaths.pc310b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2684" />
          <path clipRule="evenodd" d={svgPaths.pfa6e900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2685" />
          <path clipRule="evenodd" d={svgPaths.pc7e28e0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2686" />
          <path clipRule="evenodd" d={svgPaths.p1634f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2687" />
          <path clipRule="evenodd" d={svgPaths.p1385c900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2688" />
          <path clipRule="evenodd" d={svgPaths.p19c0700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2689" />
          <path clipRule="evenodd" d={svgPaths.p32917d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2690" />
          <path clipRule="evenodd" d={svgPaths.pac07400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2691" />
          <path clipRule="evenodd" d={svgPaths.p1db1a200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2692" />
          <path clipRule="evenodd" d={svgPaths.p3bb2e880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2693" />
          <path clipRule="evenodd" d={svgPaths.p268d1800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2694" />
          <path clipRule="evenodd" d={svgPaths.p134309f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2695" />
          <path clipRule="evenodd" d={svgPaths.pfd50a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2696" />
          <path clipRule="evenodd" d={svgPaths.p29240e40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2697" />
          <path clipRule="evenodd" d={svgPaths.p1ba01700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2698" />
          <path clipRule="evenodd" d={svgPaths.p9cd4000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2699" />
          <path clipRule="evenodd" d={svgPaths.p217dd200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2700" />
          <path clipRule="evenodd" d={svgPaths.pc99100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2701" />
          <path clipRule="evenodd" d={svgPaths.p1fc9dd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2702" />
          <path clipRule="evenodd" d={svgPaths.pf41fc80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2703" />
          <path clipRule="evenodd" d={svgPaths.p24f73e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2704" />
          <path clipRule="evenodd" d={svgPaths.pf082a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2705" />
          <path clipRule="evenodd" d={svgPaths.p26363f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2706" />
          <path clipRule="evenodd" d={svgPaths.p224b1200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2707" />
          <path clipRule="evenodd" d={svgPaths.p418af80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2708" />
          <path clipRule="evenodd" d={svgPaths.p1a1f4d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2709" />
          <path clipRule="evenodd" d={svgPaths.p19b2ef00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2710" />
          <path clipRule="evenodd" d={svgPaths.p2f767a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2711" />
          <path clipRule="evenodd" d={svgPaths.p22b01500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2712" />
          <path clipRule="evenodd" d={svgPaths.p23b800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2713" />
          <path clipRule="evenodd" d={svgPaths.p2fab4600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2714" />
          <path clipRule="evenodd" d={svgPaths.p35d67270} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2715" />
          <path clipRule="evenodd" d={svgPaths.p38ca3c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2716" />
          <path clipRule="evenodd" d={svgPaths.p2ed38e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2717" />
          <path clipRule="evenodd" d={svgPaths.p335fea40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2718" />
          <path clipRule="evenodd" d={svgPaths.pd7ce330} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2719" />
          <path clipRule="evenodd" d={svgPaths.p13b08d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2720" />
          <path clipRule="evenodd" d={svgPaths.p6d99c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2721" />
          <path clipRule="evenodd" d={svgPaths.p1c1a3c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2722" />
          <path clipRule="evenodd" d={svgPaths.p2421de00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2723" />
          <path clipRule="evenodd" d={svgPaths.p2f678800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2724" />
          <path clipRule="evenodd" d={svgPaths.pde42e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2725" />
          <path clipRule="evenodd" d={svgPaths.p349f60f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2726" />
          <path clipRule="evenodd" d={svgPaths.p168be540} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2727" />
          <path clipRule="evenodd" d={svgPaths.pa4d8b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2728" />
          <path clipRule="evenodd" d={svgPaths.p3c514800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2729" />
          <path clipRule="evenodd" d={svgPaths.p343c7500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2730" />
          <path clipRule="evenodd" d={svgPaths.pe54d000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2731" />
          <path clipRule="evenodd" d={svgPaths.p8b4b800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2732" />
          <path clipRule="evenodd" d={svgPaths.pc7cd40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2733" />
          <path clipRule="evenodd" d={svgPaths.p119f56f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2734" />
          <path clipRule="evenodd" d={svgPaths.pf41c580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2735" />
          <path clipRule="evenodd" d={svgPaths.p95d8ff0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2736" />
          <path clipRule="evenodd" d={svgPaths.p205cd780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2737" />
          <path clipRule="evenodd" d={svgPaths.p3395d100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2738" />
          <path clipRule="evenodd" d={svgPaths.p4981980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2739" />
          <path clipRule="evenodd" d={svgPaths.p27f1d080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2740" />
          <path clipRule="evenodd" d={svgPaths.p1de6f480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2741" />
          <path clipRule="evenodd" d={svgPaths.p3d1b04c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2742" />
          <path clipRule="evenodd" d={svgPaths.p2c44e700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2743" />
          <path clipRule="evenodd" d={svgPaths.p1fe03a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2744" />
          <path clipRule="evenodd" d={svgPaths.pac13600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2745" />
          <path clipRule="evenodd" d={svgPaths.p30630100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2746" />
          <path clipRule="evenodd" d={svgPaths.p2c008580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2747" />
          <path clipRule="evenodd" d={svgPaths.p32ac2172} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2748" />
          <path clipRule="evenodd" d={svgPaths.p226fbd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2749" />
          <path clipRule="evenodd" d={svgPaths.p3742fc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2750" />
          <path clipRule="evenodd" d={svgPaths.p32f22e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2751" />
          <path clipRule="evenodd" d={svgPaths.p2e71fc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2752" />
          <path clipRule="evenodd" d={svgPaths.p201c64b0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2753" />
          <path clipRule="evenodd" d={svgPaths.pb0cfd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2754" />
          <path clipRule="evenodd" d={svgPaths.p13dd7b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2755" />
          <path clipRule="evenodd" d={svgPaths.p18077670} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2756" />
          <path clipRule="evenodd" d={svgPaths.p12623e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2757" />
          <path clipRule="evenodd" d={svgPaths.p13cbff00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2758" />
          <path clipRule="evenodd" d={svgPaths.p29650d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2759" />
          <path clipRule="evenodd" d={svgPaths.p246e0000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2760" />
          <path clipRule="evenodd" d={svgPaths.p1b7fb100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2761" />
          <path clipRule="evenodd" d={svgPaths.p6f03c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2762" />
          <path clipRule="evenodd" d={svgPaths.p20a78c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2763" />
          <path clipRule="evenodd" d={svgPaths.p2fd49c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2764" />
          <path clipRule="evenodd" d={svgPaths.p9420300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2765" />
          <path clipRule="evenodd" d={svgPaths.pefdb080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2766" />
          <path clipRule="evenodd" d={svgPaths.p24e0c580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2767" />
          <path clipRule="evenodd" d={svgPaths.p6eeb980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2768" />
          <path clipRule="evenodd" d={svgPaths.p37969a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2769" />
          <path clipRule="evenodd" d={svgPaths.p15bff400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2770" />
          <path clipRule="evenodd" d={svgPaths.p3d1aac80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2771" />
          <path clipRule="evenodd" d={svgPaths.p3e0aa700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2772" />
          <path clipRule="evenodd" d={svgPaths.p2f7ee780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2773" />
          <path clipRule="evenodd" d={svgPaths.p17613072} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2774" />
          <path clipRule="evenodd" d={svgPaths.p16ef5ff0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2775" />
          <path clipRule="evenodd" d={svgPaths.p26b23d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2776" />
          <path clipRule="evenodd" d={svgPaths.p36e26000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2777" />
          <path clipRule="evenodd" d={svgPaths.p279f46f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2778" />
          <path clipRule="evenodd" d={svgPaths.p1094ed00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2779" />
          <path clipRule="evenodd" d={svgPaths.p22742ec0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2780" />
          <path clipRule="evenodd" d={svgPaths.p26b65d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2781" />
          <path clipRule="evenodd" d={svgPaths.p21f7b000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2782" />
          <path clipRule="evenodd" d={svgPaths.p2d888500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2783" />
          <path clipRule="evenodd" d={svgPaths.p242c2d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2784" />
          <path clipRule="evenodd" d={svgPaths.pa484b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2785" />
          <path clipRule="evenodd" d={svgPaths.p6521400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2786" />
          <path clipRule="evenodd" d={svgPaths.p1da54880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2787" />
          <path clipRule="evenodd" d={svgPaths.p1812ec00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2788" />
          <path clipRule="evenodd" d={svgPaths.p3a9e4a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2789" />
          <path clipRule="evenodd" d={svgPaths.p1c320600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2790" />
          <path clipRule="evenodd" d={svgPaths.p3bd95d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2791" />
          <path clipRule="evenodd" d={svgPaths.p2f708480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2792" />
          <path clipRule="evenodd" d={svgPaths.p1a598900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2793" />
          <path clipRule="evenodd" d={svgPaths.pe8a4700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2794" />
          <path clipRule="evenodd" d={svgPaths.p342fc280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2795" />
          <path clipRule="evenodd" d={svgPaths.p1cdd4f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2796" />
          <path clipRule="evenodd" d={svgPaths.p3f4d7200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2797" />
          <path clipRule="evenodd" d={svgPaths.p131c9400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2798" />
          <path clipRule="evenodd" d={svgPaths.p3ba6e470} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2799" />
          <path clipRule="evenodd" d={svgPaths.p3e3f5700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2800" />
          <path clipRule="evenodd" d={svgPaths.p3c951100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2801" />
          <path clipRule="evenodd" d={svgPaths.pd558000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2802" />
          <path clipRule="evenodd" d={svgPaths.p15dd1a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2803" />
          <path clipRule="evenodd" d={svgPaths.p9e15600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2804" />
          <path clipRule="evenodd" d={svgPaths.p2c55eb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2805" />
          <path clipRule="evenodd" d={svgPaths.p834a200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2806" />
          <path clipRule="evenodd" d={svgPaths.p31dbcf80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2807" />
          <path clipRule="evenodd" d={svgPaths.p1b392a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2808" />
          <path clipRule="evenodd" d={svgPaths.p1c6dc200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2809" />
          <path clipRule="evenodd" d={svgPaths.p1a41e480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2810" />
          <path clipRule="evenodd" d={svgPaths.p2625fe00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2811" />
          <path clipRule="evenodd" d={svgPaths.p61f1800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2812" />
          <path clipRule="evenodd" d={svgPaths.p1839d200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2813" />
          <path clipRule="evenodd" d={svgPaths.p24d3d500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2814" />
          <path clipRule="evenodd" d={svgPaths.p3e0de480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2815" />
          <path clipRule="evenodd" d={svgPaths.p27a1b800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2816" />
          <path clipRule="evenodd" d={svgPaths.pb491200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2817" />
          <path clipRule="evenodd" d={svgPaths.p130d2b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2818" />
          <path clipRule="evenodd" d={svgPaths.p27b0c700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2819" />
          <path clipRule="evenodd" d={svgPaths.p18814a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2820" />
          <path clipRule="evenodd" d={svgPaths.p1bbb7100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2821" />
          <path clipRule="evenodd" d={svgPaths.p2da3ca00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2822" />
          <path clipRule="evenodd" d={svgPaths.p2eefcb80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2823" />
          <path clipRule="evenodd" d={svgPaths.p2b9f3300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2824" />
          <path clipRule="evenodd" d={svgPaths.p3fed8400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2825" />
          <path clipRule="evenodd" d={svgPaths.p3f0c000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2826" />
          <path clipRule="evenodd" d={svgPaths.p17039000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2827" />
          <path clipRule="evenodd" d={svgPaths.p41c6d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2828" />
          <path clipRule="evenodd" d={svgPaths.p7afa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2829" />
          <path clipRule="evenodd" d={svgPaths.p3f7fe00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2830" />
          <path clipRule="evenodd" d={svgPaths.p1c905bc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2831" />
          <path clipRule="evenodd" d={svgPaths.p3fa98600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2832" />
          <path clipRule="evenodd" d={svgPaths.p127f0780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2833" />
          <path clipRule="evenodd" d={svgPaths.p16b00f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2834" />
          <path clipRule="evenodd" d={svgPaths.p31f03300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2835" />
          <path clipRule="evenodd" d={svgPaths.p1ccd6a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2836" />
          <path clipRule="evenodd" d={svgPaths.p15ca3a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2837" />
          <path clipRule="evenodd" d={svgPaths.p3dbae380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2838" />
          <path clipRule="evenodd" d={svgPaths.p1dfb6b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2839" />
          <path clipRule="evenodd" d={svgPaths.p129ed770} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2840" />
          <path clipRule="evenodd" d={svgPaths.p3f0fb100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2841" />
          <path clipRule="evenodd" d={svgPaths.p2f350300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2842" />
          <path clipRule="evenodd" d={svgPaths.pf074100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2843" />
          <path clipRule="evenodd" d={svgPaths.p2ddc14f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2844" />
          <path clipRule="evenodd" d={svgPaths.p70118c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2845" />
          <path clipRule="evenodd" d={svgPaths.p84cef00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2846" />
          <path clipRule="evenodd" d={svgPaths.p39752f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2847" />
          <path clipRule="evenodd" d={svgPaths.p1e214800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2848" />
          <path clipRule="evenodd" d={svgPaths.p3fbf0080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2849" />
          <path clipRule="evenodd" d={svgPaths.p31a0800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2850" />
          <path clipRule="evenodd" d={svgPaths.p34198b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2851" />
          <path clipRule="evenodd" d={svgPaths.p2cf72900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2852" />
          <path clipRule="evenodd" d={svgPaths.p3edcd4f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2853" />
          <path clipRule="evenodd" d={svgPaths.pcedb600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2854" />
          <path clipRule="evenodd" d={svgPaths.p2448f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2855" />
          <path clipRule="evenodd" d={svgPaths.p6f77f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2856" />
          <path clipRule="evenodd" d={svgPaths.p322c50c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2857" />
          <path clipRule="evenodd" d={svgPaths.p1d1fcb80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2858" />
          <path clipRule="evenodd" d={svgPaths.p188bfb80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2859" />
          <path clipRule="evenodd" d={svgPaths.p5a66400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2860" />
          <path clipRule="evenodd" d={svgPaths.p2d42a000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2861" />
          <path clipRule="evenodd" d={svgPaths.p228a6300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2862" />
          <path clipRule="evenodd" d={svgPaths.p2543ae00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2863" />
          <path clipRule="evenodd" d={svgPaths.p1876cb80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2864" />
          <path clipRule="evenodd" d={svgPaths.p1792a880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2865" />
          <path clipRule="evenodd" d={svgPaths.p294c4f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2866" />
          <path clipRule="evenodd" d={svgPaths.p1e641b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2867" />
          <path clipRule="evenodd" d={svgPaths.p15df2f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2868" />
          <path clipRule="evenodd" d={svgPaths.p21077472} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2869" />
          <path clipRule="evenodd" d={svgPaths.p1295ab80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2870" />
          <path clipRule="evenodd" d={svgPaths.p258b6800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2871" />
          <path clipRule="evenodd" d={svgPaths.p33384dc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2872" />
          <path clipRule="evenodd" d={svgPaths.p30b04c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2873" />
          <path clipRule="evenodd" d={svgPaths.p136b0700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2874" />
          <path clipRule="evenodd" d={svgPaths.p2e19d520} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2875" />
          <path clipRule="evenodd" d={svgPaths.p13d0800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2876" />
          <path clipRule="evenodd" d={svgPaths.p1bda2f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2877" />
          <path clipRule="evenodd" d={svgPaths.p9b03600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2878" />
          <path clipRule="evenodd" d={svgPaths.p1eeb5100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2879" />
          <path clipRule="evenodd" d={svgPaths.p3e6e6480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2880" />
          <path clipRule="evenodd" d={svgPaths.p6fcc480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2881" />
          <path clipRule="evenodd" d={svgPaths.p351e9420} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2882" />
          <path clipRule="evenodd" d={svgPaths.pead3c20} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2883" />
          <path clipRule="evenodd" d={svgPaths.p18e1ea40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2884" />
          <path clipRule="evenodd" d={svgPaths.p1dbf7b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2885" />
          <path clipRule="evenodd" d={svgPaths.p2dc80d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2886" />
          <path clipRule="evenodd" d={svgPaths.p2aa72100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2887" />
          <path clipRule="evenodd" d={svgPaths.p39466700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2888" />
          <path clipRule="evenodd" d={svgPaths.p16c08200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2889" />
          <path clipRule="evenodd" d={svgPaths.p3f29a400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2890" />
          <path clipRule="evenodd" d={svgPaths.p1b9eff00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2891" />
          <path clipRule="evenodd" d={svgPaths.p1e2e7500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2892" />
          <path clipRule="evenodd" d={svgPaths.p3e563230} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2893" />
          <path clipRule="evenodd" d={svgPaths.p38467b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2894" />
          <path clipRule="evenodd" d={svgPaths.p2b1f3000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2895" />
          <path clipRule="evenodd" d={svgPaths.p270e2152} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2896" />
          <path clipRule="evenodd" d={svgPaths.p19f8e0f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2897" />
          <path clipRule="evenodd" d={svgPaths.p1e0d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2898" />
          <path clipRule="evenodd" d={svgPaths.p8b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2899" />
          <path clipRule="evenodd" d={svgPaths.p19bedc80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2900" />
          <path clipRule="evenodd" d={svgPaths.p2bea3600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2901" />
          <path clipRule="evenodd" d={svgPaths.p2785c500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2902" />
          <path clipRule="evenodd" d={svgPaths.p3da5d880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2903" />
          <path clipRule="evenodd" d={svgPaths.p1af66980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2904" />
          <path clipRule="evenodd" d={svgPaths.p33469d30} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2905" />
          <path clipRule="evenodd" d={svgPaths.p27345e70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2906" />
          <path clipRule="evenodd" d={svgPaths.p26edcb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2907" />
          <path clipRule="evenodd" d={svgPaths.p34463c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2908" />
          <path clipRule="evenodd" d={svgPaths.p23f11c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2909" />
          <path clipRule="evenodd" d={svgPaths.p13461700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2910" />
          <path clipRule="evenodd" d={svgPaths.p5bd0e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2911" />
          <path clipRule="evenodd" d={svgPaths.pfa9c300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2912" />
          <path clipRule="evenodd" d={svgPaths.p143d7d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2913" />
          <path clipRule="evenodd" d={svgPaths.p2039bf00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2914" />
          <path clipRule="evenodd" d={svgPaths.p30e58180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2915" />
          <path clipRule="evenodd" d={svgPaths.p14bc5e30} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2916" />
          <path clipRule="evenodd" d={svgPaths.p396bd200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2917" />
          <path clipRule="evenodd" d={svgPaths.p24a99630} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2918" />
          <path clipRule="evenodd" d={svgPaths.p2dc89100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2919" />
          <path clipRule="evenodd" d={svgPaths.p1266d7c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2920" />
          <path clipRule="evenodd" d={svgPaths.p2c190880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2921" />
          <path clipRule="evenodd" d={svgPaths.p20edc800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2922" />
          <path clipRule="evenodd" d={svgPaths.pee22900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2923" />
          <path clipRule="evenodd" d={svgPaths.pf192a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2924" />
          <path clipRule="evenodd" d={svgPaths.p33c93d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2925" />
          <path clipRule="evenodd" d={svgPaths.p27d57700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2926" />
          <path clipRule="evenodd" d={svgPaths.p1700fcf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2927" />
          <path clipRule="evenodd" d={svgPaths.p46d5600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2928" />
          <path clipRule="evenodd" d={svgPaths.p80ad00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2929" />
          <path clipRule="evenodd" d={svgPaths.p2d246d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2930" />
          <path clipRule="evenodd" d={svgPaths.pdf0da80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2931" />
          <path clipRule="evenodd" d={svgPaths.pec80600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2932" />
          <path clipRule="evenodd" d={svgPaths.p3d003800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2933" />
          <path clipRule="evenodd" d={svgPaths.p8236800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2934" />
          <path clipRule="evenodd" d={svgPaths.p18001600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2935" />
          <path clipRule="evenodd" d={svgPaths.p2a7e7f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2936" />
          <path clipRule="evenodd" d={svgPaths.p34129e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2937" />
          <path clipRule="evenodd" d={svgPaths.p33911300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2938" />
          <path clipRule="evenodd" d={svgPaths.p6f7b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2939" />
          <path clipRule="evenodd" d={svgPaths.p11097d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2940" />
          <path clipRule="evenodd" d={svgPaths.p1dfa1180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2941" />
          <path clipRule="evenodd" d={svgPaths.p9babad0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2942" />
          <path clipRule="evenodd" d={svgPaths.p3b5f9400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2943" />
          <path clipRule="evenodd" d={svgPaths.p3481af00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2944" />
          <path clipRule="evenodd" d={svgPaths.p7e6c480} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2945" />
          <path clipRule="evenodd" d={svgPaths.p985c5f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2946" />
          <path clipRule="evenodd" d={svgPaths.pa84f000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2947" />
          <path clipRule="evenodd" d={svgPaths.p12be1580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2948" />
          <path clipRule="evenodd" d={svgPaths.pde04180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2949" />
          <path clipRule="evenodd" d={svgPaths.p3b066400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2950" />
          <path clipRule="evenodd" d={svgPaths.p16f1af00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2951" />
          <path clipRule="evenodd" d={svgPaths.p3caa2100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2952" />
          <path clipRule="evenodd" d={svgPaths.p3891100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2953" />
          <path clipRule="evenodd" d={svgPaths.pa3c9a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2954" />
          <path clipRule="evenodd" d={svgPaths.p3e1c3580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2955" />
          <path clipRule="evenodd" d={svgPaths.p35aa9d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2956" />
          <path clipRule="evenodd" d={svgPaths.p14e2ecb0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2957" />
          <path clipRule="evenodd" d={svgPaths.pf6f5900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2958" />
          <path clipRule="evenodd" d={svgPaths.p3829ac70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2959" />
          <path clipRule="evenodd" d={svgPaths.p3b5d0b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2960" />
          <path clipRule="evenodd" d={svgPaths.p216dcc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2961" />
          <path clipRule="evenodd" d={svgPaths.pb1b4700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2962" />
          <path clipRule="evenodd" d={svgPaths.p2af32000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2963" />
          <path clipRule="evenodd" d={svgPaths.p18fe4980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2964" />
          <path clipRule="evenodd" d={svgPaths.p857fa80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2965" />
          <path clipRule="evenodd" d={svgPaths.p22f77100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2966" />
          <path clipRule="evenodd" d={svgPaths.p3c7f9800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2967" />
          <path clipRule="evenodd" d={svgPaths.p205f000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2968" />
          <path clipRule="evenodd" d={svgPaths.p3dd8a600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2969" />
          <path clipRule="evenodd" d={svgPaths.p12f6e980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2970" />
          <path clipRule="evenodd" d={svgPaths.pa230c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2971" />
          <path clipRule="evenodd" d={svgPaths.p1e73a000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2972" />
          <path clipRule="evenodd" d={svgPaths.p115fd500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2973" />
          <path clipRule="evenodd" d={svgPaths.pe814080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2974" />
          <path clipRule="evenodd" d={svgPaths.p3d759f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2975" />
          <path clipRule="evenodd" d={svgPaths.p30d93900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2976" />
          <path clipRule="evenodd" d={svgPaths.p5b86780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2977" />
          <path clipRule="evenodd" d={svgPaths.p22660800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2978" />
          <path clipRule="evenodd" d={svgPaths.p150f2980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2979" />
          <path clipRule="evenodd" d={svgPaths.p3e822a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2980" />
          <path clipRule="evenodd" d={svgPaths.p26289e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2981" />
          <path clipRule="evenodd" d={svgPaths.p26590700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2982" />
          <path clipRule="evenodd" d={svgPaths.p1d6a6400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2983" />
          <path clipRule="evenodd" d={svgPaths.p3f1fd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2984" />
          <path clipRule="evenodd" d={svgPaths.p558bf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2985" />
          <path clipRule="evenodd" d={svgPaths.pd4c2f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2986" />
          <path clipRule="evenodd" d={svgPaths.p152f6c70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2987" />
          <path clipRule="evenodd" d={svgPaths.pa596b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2988" />
          <path clipRule="evenodd" d={svgPaths.pa6219c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2989" />
          <path clipRule="evenodd" d={svgPaths.p32d00b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2990" />
          <path clipRule="evenodd" d={svgPaths.p57b6580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2991" />
          <path clipRule="evenodd" d={svgPaths.p1d6aa740} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2992" />
          <path clipRule="evenodd" d={svgPaths.pcfce280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2993" />
          <path clipRule="evenodd" d={svgPaths.p1745f300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2994" />
          <path clipRule="evenodd" d={svgPaths.p309d1200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2995" />
          <path clipRule="evenodd" d={svgPaths.pf11e210} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2996" />
          <path clipRule="evenodd" d={svgPaths.p14b5f430} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2997" />
          <path clipRule="evenodd" d={svgPaths.p1361c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2998" />
          <path clipRule="evenodd" d={svgPaths.paf6e370} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_2999" />
          <path clipRule="evenodd" d={svgPaths.p207e6e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3000" />
          <path clipRule="evenodd" d={svgPaths.p13421cc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3001" />
          <path clipRule="evenodd" d={svgPaths.p141f40c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3002" />
          <path clipRule="evenodd" d={svgPaths.p13e46af0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3003" />
          <path clipRule="evenodd" d={svgPaths.p3b13a30} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3004" />
          <path clipRule="evenodd" d={svgPaths.p291acef2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3005" />
          <path clipRule="evenodd" d={svgPaths.p19e0bc80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3006" />
          <path clipRule="evenodd" d={svgPaths.p6e4b000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3007" />
          <path clipRule="evenodd" d={svgPaths.p201a8500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3008" />
          <path clipRule="evenodd" d={svgPaths.p24293c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3009" />
          <path clipRule="evenodd" d={svgPaths.p25706180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3010" />
          <path clipRule="evenodd" d={svgPaths.p24da7080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3011" />
          <path clipRule="evenodd" d={svgPaths.p5410580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3012" />
          <path clipRule="evenodd" d={svgPaths.p9888980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3013" />
          <path clipRule="evenodd" d={svgPaths.p3d7dbe00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3014" />
          <path clipRule="evenodd" d={svgPaths.p39db1f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3015" />
          <path clipRule="evenodd" d={svgPaths.p1f1c8f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3016" />
          <path clipRule="evenodd" d={svgPaths.p36b200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3017" />
          <path clipRule="evenodd" d={svgPaths.p30f74d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3018" />
          <path clipRule="evenodd" d={svgPaths.p14a7f2f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3019" />
          <path clipRule="evenodd" d={svgPaths.p213f5d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3020" />
          <path clipRule="evenodd" d={svgPaths.p2ee63100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3021" />
          <path clipRule="evenodd" d={svgPaths.p35eb3700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3022" />
          <path clipRule="evenodd" d={svgPaths.p24f062f2} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3023" />
          <path clipRule="evenodd" d={svgPaths.p1c93e580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3024" />
          <path clipRule="evenodd" d={svgPaths.p1a094500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3025" />
          <path clipRule="evenodd" d={svgPaths.p231f2380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3026" />
          <path clipRule="evenodd" d={svgPaths.p10c28580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3027" />
          <path clipRule="evenodd" d={svgPaths.p39c0d980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3028" />
          <path clipRule="evenodd" d={svgPaths.p2ce69980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3029" />
          <path clipRule="evenodd" d={svgPaths.p4785000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3030" />
          <path clipRule="evenodd" d={svgPaths.p12c6fc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3031" />
          <path clipRule="evenodd" d={svgPaths.p1d4cff00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3032" />
          <path clipRule="evenodd" d={svgPaths.pf9dfe00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3033" />
          <path clipRule="evenodd" d={svgPaths.p8d84e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3034" />
          <path clipRule="evenodd" d={svgPaths.p11884500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3035" />
          <path clipRule="evenodd" d={svgPaths.p35116b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3036" />
          <path clipRule="evenodd" d={svgPaths.p1c774b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3037" />
          <path clipRule="evenodd" d={svgPaths.p11f97900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3038" />
          <path clipRule="evenodd" d={svgPaths.p8064100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3039" />
          <path clipRule="evenodd" d={svgPaths.p12557e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3040" />
          <path clipRule="evenodd" d={svgPaths.p18b48870} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3041" />
          <path clipRule="evenodd" d={svgPaths.p37e25e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3042" />
          <path clipRule="evenodd" d={svgPaths.p1b105f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3043" />
          <path clipRule="evenodd" d={svgPaths.p27fbc400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3044" />
          <path clipRule="evenodd" d={svgPaths.p8960e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3045" />
          <path clipRule="evenodd" d={svgPaths.p25b95200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3046" />
          <path clipRule="evenodd" d={svgPaths.p1c4bb500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3047" />
          <path clipRule="evenodd" d={svgPaths.p22448500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3048" />
          <path clipRule="evenodd" d={svgPaths.p1f22c000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3049" />
          <path clipRule="evenodd" d={svgPaths.p9b7eb00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3050" />
          <path clipRule="evenodd" d={svgPaths.p10fae9c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3051" />
          <path clipRule="evenodd" d={svgPaths.p2799faf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3052" />
          <path clipRule="evenodd" d={svgPaths.p37f9da00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3053" />
          <path clipRule="evenodd" d={svgPaths.p13f4b280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3054" />
          <path clipRule="evenodd" d={svgPaths.p3991dc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3055" />
          <path clipRule="evenodd" d={svgPaths.p7efe030} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3056" />
          <path clipRule="evenodd" d={svgPaths.p2231e200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3057" />
          <path clipRule="evenodd" d={svgPaths.p3e380700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3058" />
          <path clipRule="evenodd" d={svgPaths.p25fa8900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3059" />
          <path clipRule="evenodd" d={svgPaths.p191d1880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3060" />
          <path clipRule="evenodd" d={svgPaths.p183e3000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3061" />
          <path clipRule="evenodd" d={svgPaths.p137e3780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3062" />
          <path clipRule="evenodd" d={svgPaths.p18c5b580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3063" />
          <path clipRule="evenodd" d={svgPaths.p3ea1ba00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3064" />
          <path clipRule="evenodd" d={svgPaths.p326cbc10} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3065" />
          <path clipRule="evenodd" d={svgPaths.p309dd000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3066" />
          <path clipRule="evenodd" d={svgPaths.p16a0bf00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3067" />
          <path clipRule="evenodd" d={svgPaths.p2d79f400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3068" />
          <path clipRule="evenodd" d={svgPaths.p159a6180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3069" />
          <path clipRule="evenodd" d={svgPaths.p14c4ad80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3070" />
          <path clipRule="evenodd" d={svgPaths.p296c1f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3071" />
          <path clipRule="evenodd" d={svgPaths.p4e250f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3072" />
          <path clipRule="evenodd" d={svgPaths.p251e8c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3073" />
          <path clipRule="evenodd" d={svgPaths.pb1f9380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3074" />
          <path clipRule="evenodd" d={svgPaths.p2224c500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3075" />
          <path clipRule="evenodd" d={svgPaths.p236b0300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3076" />
          <path clipRule="evenodd" d={svgPaths.p29f858b0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3077" />
          <path clipRule="evenodd" d={svgPaths.p325685f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3078" />
          <path clipRule="evenodd" d={svgPaths.p326f2200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3079" />
          <path clipRule="evenodd" d={svgPaths.p142ceb40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3080" />
          <path clipRule="evenodd" d={svgPaths.p1da17b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3081" />
          <path clipRule="evenodd" d={svgPaths.pa0a5580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3082" />
          <path clipRule="evenodd" d={svgPaths.p2ffc5700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3083" />
          <path clipRule="evenodd" d={svgPaths.p1f25cc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3084" />
          <path clipRule="evenodd" d={svgPaths.p31e2180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3085" />
          <path clipRule="evenodd" d={svgPaths.p2c23af80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3086" />
          <path clipRule="evenodd" d={svgPaths.pb392d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3087" />
          <path clipRule="evenodd" d={svgPaths.p2371f400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3088" />
          <path clipRule="evenodd" d={svgPaths.p617570} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3089" />
          <path clipRule="evenodd" d={svgPaths.p369f0df0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3090" />
          <path clipRule="evenodd" d={svgPaths.p1c7f5400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3091" />
          <path clipRule="evenodd" d={svgPaths.p31a76500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3092" />
          <path clipRule="evenodd" d={svgPaths.pfb902f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3093" />
          <path clipRule="evenodd" d={svgPaths.p24cc6980} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3094" />
          <path clipRule="evenodd" d={svgPaths.p1fb77a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3095" />
          <path clipRule="evenodd" d={svgPaths.pf7df1c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3096" />
          <path clipRule="evenodd" d={svgPaths.pc25d400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3097" />
          <path clipRule="evenodd" d={svgPaths.p3219ea00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3098" />
          <path clipRule="evenodd" d={svgPaths.p2210f880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3099" />
          <path clipRule="evenodd" d={svgPaths.p9024c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3100" />
          <path clipRule="evenodd" d={svgPaths.p4f21a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3101" />
          <path clipRule="evenodd" d={svgPaths.p315ff100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3102" />
          <path clipRule="evenodd" d={svgPaths.p11ebfa80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3103" />
          <path clipRule="evenodd" d={svgPaths.p12b2fd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3104" />
          <path clipRule="evenodd" d={svgPaths.p37334880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3105" />
          <path clipRule="evenodd" d={svgPaths.p3e41cd00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3106" />
          <path clipRule="evenodd" d={svgPaths.p15207c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3107" />
          <path clipRule="evenodd" d={svgPaths.p185aa200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3108" />
          <path clipRule="evenodd" d={svgPaths.p116cd600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3109" />
          <path clipRule="evenodd" d={svgPaths.p36edaf80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3110" />
          <path clipRule="evenodd" d={svgPaths.p1f4e1700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3111" />
          <path clipRule="evenodd" d={svgPaths.p39487400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3112" />
          <path clipRule="evenodd" d={svgPaths.p33270c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3113" />
          <path clipRule="evenodd" d={svgPaths.p2545fa80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3114" />
          <path clipRule="evenodd" d={svgPaths.p3120d900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3115" />
          <path clipRule="evenodd" d={svgPaths.p2868e300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3116" />
          <path clipRule="evenodd" d={svgPaths.p36e04500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3117" />
          <path clipRule="evenodd" d={svgPaths.p62a0a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3118" />
          <path clipRule="evenodd" d={svgPaths.p5e0adf0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3119" />
          <path clipRule="evenodd" d={svgPaths.p1fed3680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3120" />
          <path clipRule="evenodd" d={svgPaths.p2248000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3121" />
          <path clipRule="evenodd" d={svgPaths.p1bc8c810} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3122" />
          <path clipRule="evenodd" d={svgPaths.p37053a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3123" />
          <path clipRule="evenodd" d={svgPaths.p2ab4ca80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3124" />
          <path clipRule="evenodd" d={svgPaths.p5bad180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3125" />
          <path clipRule="evenodd" d={svgPaths.p394b6b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3126" />
          <path clipRule="evenodd" d={svgPaths.p23eb1f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3127" />
          <path clipRule="evenodd" d={svgPaths.p324f8f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3128" />
          <path clipRule="evenodd" d={svgPaths.p2ab1d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3129" />
          <path clipRule="evenodd" d={svgPaths.p5c5f380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3130" />
          <path clipRule="evenodd" d={svgPaths.peb19a80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3131" />
          <path clipRule="evenodd" d={svgPaths.p37a13400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3132" />
          <path clipRule="evenodd" d={svgPaths.p31514f00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3133" />
          <path clipRule="evenodd" d={svgPaths.p9c37a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3134" />
          <path clipRule="evenodd" d={svgPaths.p34322180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3135" />
          <path clipRule="evenodd" d={svgPaths.p33a6c800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3136" />
          <path clipRule="evenodd" d={svgPaths.pf040a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3137" />
          <path clipRule="evenodd" d={svgPaths.p5772b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3138" />
          <path clipRule="evenodd" d={svgPaths.p2f64c080} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3139" />
          <path clipRule="evenodd" d={svgPaths.p3269c000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3140" />
          <path clipRule="evenodd" d={svgPaths.p11b3ba00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3141" />
          <path clipRule="evenodd" d={svgPaths.p19ea0700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3142" />
          <path clipRule="evenodd" d={svgPaths.p1f0daa80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3143" />
          <path clipRule="evenodd" d={svgPaths.p20ebae00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3144" />
          <path clipRule="evenodd" d={svgPaths.p1de8c800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3145" />
          <path clipRule="evenodd" d={svgPaths.pb2c1a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3146" />
          <path clipRule="evenodd" d={svgPaths.p1639c880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3147" />
          <path clipRule="evenodd" d={svgPaths.p331c5780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3148" />
          <path clipRule="evenodd" d={svgPaths.p19680000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3149" />
          <path clipRule="evenodd" d={svgPaths.p9b22900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3150" />
          <path clipRule="evenodd" d={svgPaths.p31fee300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3151" />
          <path clipRule="evenodd" d={svgPaths.p3524880} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3152" />
          <path clipRule="evenodd" d={svgPaths.p3f685d40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3153" />
          <path clipRule="evenodd" d={svgPaths.p1ef7c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3154" />
          <path clipRule="evenodd" d={svgPaths.p39d6ec80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3155" />
          <path clipRule="evenodd" d={svgPaths.p60f8000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3156" />
          <path clipRule="evenodd" d={svgPaths.p22767800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3157" />
          <path clipRule="evenodd" d={svgPaths.p6881c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3158" />
          <path clipRule="evenodd" d={svgPaths.p20f85200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3159" />
          <path clipRule="evenodd" d={svgPaths.p2ac34500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3160" />
          <path clipRule="evenodd" d={svgPaths.p3b00a500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3161" />
          <path clipRule="evenodd" d={svgPaths.p1c74e500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3162" />
          <path clipRule="evenodd" d={svgPaths.p3277bd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3163" />
          <path clipRule="evenodd" d={svgPaths.p2bff8380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3164" />
          <path clipRule="evenodd" d={svgPaths.p3df48700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3165" />
          <path clipRule="evenodd" d={svgPaths.p12d85900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3166" />
          <path clipRule="evenodd" d={svgPaths.p165ecd80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3167" />
          <path clipRule="evenodd" d={svgPaths.p3eaa3b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3168" />
          <path clipRule="evenodd" d={svgPaths.p293b8d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3169" />
          <path clipRule="evenodd" d={svgPaths.p20fef800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3170" />
          <path clipRule="evenodd" d={svgPaths.p156a3af0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3171" />
          <path clipRule="evenodd" d={svgPaths.p3bc0f300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3172" />
          <path clipRule="evenodd" d={svgPaths.p3238a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3173" />
          <path clipRule="evenodd" d={svgPaths.pae7d100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3174" />
          <path clipRule="evenodd" d={svgPaths.p1ba77180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3175" />
          <path clipRule="evenodd" d={svgPaths.p132d9000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3176" />
          <path clipRule="evenodd" d={svgPaths.p23969c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3177" />
          <path clipRule="evenodd" d={svgPaths.p3875d2f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3178" />
          <path clipRule="evenodd" d={svgPaths.p1b5ad000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3179" />
          <path clipRule="evenodd" d={svgPaths.p34584780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3180" />
          <path clipRule="evenodd" d={svgPaths.p3c7c2c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3181" />
          <path clipRule="evenodd" d={svgPaths.p3107e300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3182" />
          <path clipRule="evenodd" d={svgPaths.p31ee7800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3183" />
          <path clipRule="evenodd" d={svgPaths.p3ca70e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3184" />
          <path clipRule="evenodd" d={svgPaths.p2f723800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3185" />
          <path clipRule="evenodd" d={svgPaths.p1c0bed00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3186" />
          <path clipRule="evenodd" d={svgPaths.p82b0c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3187" />
          <path clipRule="evenodd" d={svgPaths.p251aaf00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3188" />
          <path clipRule="evenodd" d={svgPaths.p2176a600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3189" />
          <path clipRule="evenodd" d={svgPaths.p12648580} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3190" />
          <path clipRule="evenodd" d={svgPaths.p54ba180} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3191" />
          <path clipRule="evenodd" d={svgPaths.p26e73c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3192" />
          <path clipRule="evenodd" d={svgPaths.p2e4c02c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3193" />
          <path clipRule="evenodd" d={svgPaths.p23a44d80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3194" />
          <path clipRule="evenodd" d={svgPaths.p36914680} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3195" />
          <path clipRule="evenodd" d={svgPaths.p30417f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3196" />
          <path clipRule="evenodd" d={svgPaths.p1b99ee00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3197" />
          <path clipRule="evenodd" d={svgPaths.pecd9b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3198" />
          <path clipRule="evenodd" d={svgPaths.p681c000} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3199" />
          <path clipRule="evenodd" d={svgPaths.p18d27280} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3200" />
          <path clipRule="evenodd" d={svgPaths.p18007500} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3201" />
          <path clipRule="evenodd" d={svgPaths.p3afa2e80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3202" />
          <path clipRule="evenodd" d={svgPaths.pff76400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3203" />
          <path clipRule="evenodd" d={svgPaths.p31580e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3204" />
          <path clipRule="evenodd" d={svgPaths.p2f483c00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3205" />
          <path clipRule="evenodd" d={svgPaths.p24b92d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3206" />
          <path clipRule="evenodd" d={svgPaths.p10413f80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3207" />
          <path clipRule="evenodd" d={svgPaths.p3c2b8900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3208" />
          <path clipRule="evenodd" d={svgPaths.p5e4400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3209" />
          <path clipRule="evenodd" d={svgPaths.p2c23d300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3210" />
          <path clipRule="evenodd" d={svgPaths.p1010efc0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3211" />
          <path clipRule="evenodd" d={svgPaths.p38af5700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3212" />
          <path clipRule="evenodd" d={svgPaths.p35b24200} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3213" />
          <path clipRule="evenodd" d={svgPaths.p10c49a00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3214" />
          <path clipRule="evenodd" d={svgPaths.p2e99d970} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3215" />
          <path clipRule="evenodd" d={svgPaths.p1bd9d440} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3216" />
          <path clipRule="evenodd" d={svgPaths.p349638c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3217" />
          <path clipRule="evenodd" d={svgPaths.p1c49e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3218" />
          <path clipRule="evenodd" d={svgPaths.pf2b8d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3219" />
          <path clipRule="evenodd" d={svgPaths.p267e3640} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3220" />
          <path clipRule="evenodd" d={svgPaths.p2612cc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3221" />
          <path clipRule="evenodd" d={svgPaths.p4069300} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3222" />
          <path clipRule="evenodd" d={svgPaths.p32b42d00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3223" />
          <path clipRule="evenodd" d={svgPaths.p3fb78100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3224" />
          <path clipRule="evenodd" d={svgPaths.p195be800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3225" />
          <path clipRule="evenodd" d={svgPaths.p1b1e6b80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3226" />
          <path clipRule="evenodd" d={svgPaths.pe1ea100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3227" />
          <path clipRule="evenodd" d={svgPaths.p10005900} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3228" />
          <path clipRule="evenodd" d={svgPaths.pccb7c80} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3229" />
          <path clipRule="evenodd" d={svgPaths.p168bd800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3230" />
          <path clipRule="evenodd" d={svgPaths.p396e2800} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3231" />
          <path clipRule="evenodd" d={svgPaths.pb707600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3232" />
          <path clipRule="evenodd" d={svgPaths.pc2fee00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3233" />
          <path clipRule="evenodd" d={svgPaths.p1ef47e00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3234" />
          <path clipRule="evenodd" d={svgPaths.pd9b2b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3235" />
          <path clipRule="evenodd" d={svgPaths.p30a6b400} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3236" />
          <path clipRule="evenodd" d={svgPaths.pdfcbf00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3237" />
          <path clipRule="evenodd" d={svgPaths.p391f1780} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3238" />
          <path clipRule="evenodd" d={svgPaths.pfa1c100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3239" />
          <path clipRule="evenodd" d={svgPaths.p3546ed70} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3240" />
          <path clipRule="evenodd" d={svgPaths.p32ad5600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3241" />
          <path clipRule="evenodd" d={svgPaths.p151f4600} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3242" />
          <path clipRule="evenodd" d={svgPaths.pb3de0f0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3243" />
          <path clipRule="evenodd" d={svgPaths.p1f6adc00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3244" />
          <path clipRule="evenodd" d={svgPaths.p11c1d380} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3245" />
          <path clipRule="evenodd" d={svgPaths.p172f6b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3246" />
          <path clipRule="evenodd" d={svgPaths.p3925aa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3247" />
          <path clipRule="evenodd" d={svgPaths.p1cff6b00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3248" />
          <path clipRule="evenodd" d={svgPaths.p2608f1c0} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3249" />
          <path clipRule="evenodd" d={svgPaths.p147efa00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3250" />
          <path clipRule="evenodd" d={svgPaths.p36d21d40} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3251" />
          <path clipRule="evenodd" d={svgPaths.p2f1ecf00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3252" />
          <path clipRule="evenodd" d={svgPaths.p347eec00} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3253" />
          <path clipRule="evenodd" d={svgPaths.pdbd7700} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3254" />
          <path clipRule="evenodd" d={svgPaths.p3ed68100} fill="var(--fill-0, #23262F)" fillRule="evenodd" id="Vector_3255" />
        </g>
      </svg>
    </div>);

}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col gap-[18px] items-center relative shrink-0" data-name="Heading">
      <div className="inline-flex items-center rounded-full border border-white/5 bg-[#1F2128] px-[12px] py-[4px] text-[13px] font-medium text-[#b1b5c3] w-fit">
        Platform Stats
      </div>
      <p className="capitalize font-['DM_Sans:Bold',sans-serif] font-bold leading-[56px] relative shrink-0 text-[48px] text-white tracking-[-0.96px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        The numbers don’t lie
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[28px] relative shrink-0 text-[#b1b5c3] text-[20px] text-center tracking-[-0.2px] w-[708px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Real performance from real master traders — every lot mirrored, every pip tracked, every payout settled on schedule.
      </p>
    </div>);

}

function Group() {
  return (
    <div className="absolute inset-[16.73%_16.67%]" data-name="Group">
      <div className="absolute inset-[-4.7%_-4.69%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5002 17.4704">
          <g id="Group">
            <path d={svgPaths.p25fa4b38} id="Vector" stroke="var(--stroke-0, #B1B5C3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p2011f448} id="Vector_2" stroke="var(--stroke-0, #B1B5C3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </div>);

}

function LineReverse() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Line/Reverse">
      <Group />
    </div>);

}

function Frame49() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <LineReverse />
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[28px] relative shrink-0 text-[#b1b5c3] text-[20px] text-center tracking-[-0.2px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Copied volume
      </p>
    </div>);

}

function Traders() {
  return (
    <div className="content-stretch drop-shadow-[0px_14px_32px_rgba(15,15,15,0.1)] flex flex-col gap-[4px] items-start relative rounded-[12px] shrink-0" data-name="Traders">
      <Frame49 />
      <p className="capitalize font-['DM_Sans:Bold',sans-serif] font-bold leading-[56px] relative shrink-0 text-[48px] text-white tracking-[-0.96px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        $120M+
      </p>
    </div>);

}

function Codesandbox() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="codesandbox">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="codesandbox">
          <path d={svgPaths.p247ac2b1} id="Vector" stroke="var(--stroke-0, #B1B5C3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M7.5 4.21L12 6.81L16.5 4.21" id="Vector_2" stroke="var(--stroke-0, #B1B5C3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M7.5 19.79V14.6L3 12" id="Vector_3" stroke="var(--stroke-0, #B1B5C3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M21 12L16.5 14.6V19.79" id="Vector_4" stroke="var(--stroke-0, #B1B5C3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p255bcec0} id="Vector_5" stroke="var(--stroke-0, #B1B5C3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M12 22.08V12" id="Vector_6" stroke="var(--stroke-0, #B1B5C3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>);

}

function Frame50() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <Codesandbox />
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[28px] relative shrink-0 text-[#b1b5c3] text-[20px] text-center tracking-[-0.2px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Master strategies
      </p>
    </div>);

}

function Traders1() {
  return (
    <div className="content-stretch drop-shadow-[0px_14px_32px_rgba(15,15,15,0.1)] flex flex-col gap-[4px] items-start relative rounded-[12px] shrink-0" data-name="Traders">
      <Frame50 />
      <p className="capitalize font-['DM_Sans:Bold',sans-serif] font-bold leading-[56px] relative shrink-0 text-[48px] text-white tracking-[-0.96px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        220+
      </p>
    </div>);

}

function AddUser() {
  return (
    <div className="absolute inset-[11.46%_11.46%_12.31%_11.46%]" data-name="Add User">
      <div className="absolute inset-[-4.1%_-4.05%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9996 19.7952">
          <g id="Add User">
            <path clipRule="evenodd" d={svgPaths.p4d66600} fillRule="evenodd" id="Stroke 1" stroke="var(--stroke-0, #B1B5C3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path clipRule="evenodd" d={svgPaths.p30c5d680} fillRule="evenodd" id="Stroke 3" stroke="var(--stroke-0, #B1B5C3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d="M17.2037 6.66881V10.6788" id="Stroke 5" stroke="var(--stroke-0, #B1B5C3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d="M19.2496 8.67383H15.1596" id="Stroke 7" stroke="var(--stroke-0, #B1B5C3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </div>);

}

function LineAddUser() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Line/Add User">
      <AddUser />
    </div>);

}

function Frame51() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <LineAddUser />
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[28px] relative shrink-0 text-[#b1b5c3] text-[20px] text-center tracking-[-0.2px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Active traders
      </p>
    </div>);

}

function Traders2() {
  return (
    <div className="content-stretch drop-shadow-[0px_14px_32px_rgba(15,15,15,0.1)] flex flex-col gap-[4px] items-start relative rounded-[12px] shrink-0" data-name="Traders">
      <Frame51 />
      <p className="capitalize font-['DM_Sans:Bold',sans-serif] font-bold leading-[56px] relative shrink-0 text-[48px] text-white tracking-[-0.96px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        18K+
      </p>
    </div>);

}

function Numbers1() {
  return (
    <div className="bg-[#222630] content-stretch flex gap-[40px] items-start px-[80px] py-[40px] relative rounded-[20px] shrink-0 w-[808px] scale-125 origin-top" data-name="Numbers">
      <Traders />
      <div className="flex items-center justify-center relative self-stretch shrink-0 w-0" style={{ containerType: "size", "--transform-inner-width": "1185", "--transform-inner-height": "21" }}>
        <div className="flex-none rotate-90 w-[100cqh]">
          <div className="h-0 relative w-full" data-name="Divider">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88 1">
                <line id="Divider" stroke="var(--stroke-0, #E5E5E5)" x2="88" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Traders1 />
      <div className="flex items-center justify-center relative self-stretch shrink-0 w-0" style={{ containerType: "size", "--transform-inner-width": "1185", "--transform-inner-height": "21" }}>
        <div className="flex-none rotate-90 w-[100cqh]">
          <div className="h-0 relative w-full" data-name="Divider">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88 1">
                <line id="Divider" stroke="var(--stroke-0, #E5E5E5)" x2="88" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Traders2 />
    </div>);

}

function Content1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[44px] items-center left-[528px] top-[100px]" data-name="Content">
      <Heading4 />
      <Numbers1 />
    </div>);

}

export function Numbers() {
  return (
    <div className="relative top-0 left-0 h-[552px] w-[1920px] max-w-full overflow-clip bg-[#18191d]" data-name="NUMBERS">
      <Img2 />
      <Content1 />
    </div>);

}

function Frame38() {
  return (
    <div className="content-stretch flex flex-col gap-[18px] items-start relative shrink-0">
      <div className="inline-flex items-center rounded-full border border-white/5 bg-[#1F2128] px-[12px] py-[4px] text-[13px] font-medium text-[#b1b5c3] w-fit">
        How It Works
      </div>
      <p className="capitalize font-['DM_Sans:Bold',sans-serif] font-bold leading-[56px] relative shrink-0 text-[48px] text-white tracking-[-0.96px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        3 steps easy trading
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[28px] relative shrink-0 text-[#b1b5c3] text-[20px] tracking-[-0.2px] w-[421px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Millionaire Cap has a variety of features that make it the best place to start trading
      </p>
    </div>);

}

function Object() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="Connector" />
    </div>);

}

function Connector() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Connector">
      <Object />
    </div>);

}

function Object1() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="Balls">
        
      </div>
      {/* TODO(merge): evaluate remaining icon */}
<div className="bg-[#8c91af] col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[112px_112px] mix-blend-overlay ml-0 mt-0 relative row-1 size-[112px]" style={{ maskImage: `url('${imgEditColor1}')` }} data-name="Edit Color" />
    </div>);

}

function Balls() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Balls">
      <Object1 />
    </div>);

}

function Object2() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="Cloud">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgCloud} />
      </div>
      <div className="bg-[#a09f9f] col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[112px_112px] mix-blend-overlay ml-0 mt-0 relative row-1 size-[112px]" style={{ maskImage: `url('${imgCloud1}')` }} data-name="Cloud" />
    </div>);

}

function Cloud() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Cloud">
      <Object2 />
    </div>);

}

function Object3() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="Ring" />
    </div>);

}

function Ring() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Ring">
      <Object3 />
    </div>);

}

function Object4() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="Body">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBody} />
      </div>
      {/* TODO(merge): evaluate remaining icon */}
<div className="bg-[#777e90] col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[112px_112px] mix-blend-overlay ml-0 mt-0 relative row-1 size-[112px]" style={{ maskImage: `url('${imgEditColor3}')` }} data-name="Edit Color" />
    </div>);

}

function Body() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Body">
      <Object4 />
    </div>);

}

function Object5() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="Forex Coin">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgForexCoin} />
      </div>
      {/* TODO(merge): evaluate remaining icon */}
<div className="bg-[#a09f9f] col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[112px_112px] mix-blend-overlay ml-0 mt-0 relative row-1 size-[112px]" style={{ maskImage: `url('${imgEditColor4}')` }} data-name="Edit Color" />
    </div>);

}

function ForexCoin() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Forex Coin">
      <Object5 />
    </div>);

}

function ForexCloud() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Forex Cloud">
      <Connector />
      <Balls />
      <Cloud />
      <Ring />
      <Body />
      <ForexCoin />
    </div>);

}

function Heading5() {
  return (
    <div className="capitalize content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Heading">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[20px] text-white w-[256px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Download
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#b1b5c3] text-[16px] w-[423px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Stacks is a production-ready
        <br aria-hidden="true" />
        library of stackable content blocks built in React Native.
      </p>
    </div>);

}

function Title() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="Title">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[#b1b5c3] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Step 1
      </p>
      <Heading5 />
    </div>);

}

function Step1() {
  return (
    <div className="content-stretch flex gap-[20px] items-start relative rounded-[12px] shrink-0" data-name="Step 1">
      <ForexCloud />
      <Title />
    </div>);

}

function Object6() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="Body">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBody1} />
      </div>
      {/* TODO(merge): evaluate remaining icon */}
<div className="bg-[#8c91af] col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[112px_112px] mix-blend-overlay ml-0 mt-0 relative row-1 size-[112px]" style={{ maskImage: `url('${imgEditColor5}')` }} data-name="Edit Color" />
    </div>);

}

function Body1() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Body">
      <Object6 />
    </div>);

}

function Object7() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="Front Belt">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFrontBelt} />
      </div>
      {/* TODO(merge): evaluate remaining icon */}
<div className="bg-[#777e90] col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[112px_112px] mix-blend-overlay ml-0 mt-0 relative row-1 size-[112px]" style={{ maskImage: `url('${imgEditColor6}')` }} data-name="Edit Color" />
    </div>);

}

function FrontBelt() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Front Belt">
      <Object7 />
    </div>);

}

function Object8() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="Bracket">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBracket} />
      </div>
      {/* TODO(merge): evaluate remaining icon */}
<div className="bg-[#777e90] col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[112px_112px] mix-blend-overlay ml-0 mt-0 relative row-1 size-[112px]" style={{ maskImage: `url('${imgEditColor7}')` }} data-name="Edit Color" />
    </div>);

}

function Bracket() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Bracket">
      <Object8 />
    </div>);

}

function Object9() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="Small Nuts" />
    </div>);

}

function SmallNuts() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Small Nuts">
      <Object9 />
    </div>);

}

function Object10() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="Large Nut">
        
      </div>
      {/* TODO(merge): evaluate remaining icon */}
<div className="bg-[#34a5bd] col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[112px_112px] mix-blend-overlay ml-0 mt-0 relative row-1 size-[112px]" style={{ maskImage: `url('${imgEditColor9}')` }} data-name="Edit Color" />
    </div>);

}

function LargeNut() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Large Nut">
      <Object10 />
    </div>);

}

function Object11() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="BG Arrow Down" />
    </div>);

}

function BgArrowDown() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="BG Arrow Down">
      <Object11 />
    </div>);

}

function Object12() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="BG Arrow Up">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBgArrowUp} />
      </div>
      {/* TODO(merge): evaluate remaining icon */}
<div className="bg-[#34a5bd] col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[112px_112px] mix-blend-overlay ml-0 mt-0 relative row-1 size-[112px]" style={{ maskImage: `url('${imgEditColor11}')` }} data-name="Edit Color" />
    </div>);

}

function BgArrowUp() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="BG Arrow Up">
      <Object12 />
    </div>);

}

function Object13() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="Arrow" />
    </div>);

}

function Arrow() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Arrow">
      <Object13 />
    </div>);

}

function Object14() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="Forex Coin">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgForexCoin1} />
      </div>
      {/* TODO(merge): evaluate remaining icon */}
<div className="bg-[#777e90] col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[112px_112px] mix-blend-overlay ml-0 mt-0 relative row-1 size-[112px]" style={{ maskImage: `url('${imgEditColor13}')` }} data-name="Edit Color" />
    </div>);

}

function ForexCoin1() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Forex Coin">
      <Object14 />
    </div>);

}

function Object15() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="Coins">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgCoins} />
      </div>
      {/* TODO(merge): evaluate remaining icon */}
<div className="bg-[#b59374] col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[112px_112px] mix-blend-overlay ml-0 mt-0 relative row-1 size-[112px]" style={{ maskImage: `url('${imgEditColor14}')` }} data-name="Edit Color" />
    </div>);

}

function Coins() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Coins">
      <Object15 />
    </div>);

}

function MT5Connect() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="MT5 Connect">
      <Body1 />
      <FrontBelt />
      <Bracket />
      <SmallNuts />
      <LargeNut />
      <BgArrowDown />
      <BgArrowUp />
      <Arrow />
      <ForexCoin1 />
      <Coins />
    </div>);

}

function Heading6() {
  return (
    <div className="capitalize content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Heading">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[20px] text-white w-[256px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Connect MT5
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#b1b5c3] text-[16px] w-[423px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Stacks is a production-ready
        <br aria-hidden="true" />
        library of stackable content blocks built in React Native.
      </p>
    </div>);

}

function Title1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="Title">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[#b1b5c3] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Step 2
      </p>
      <Heading6 />
    </div>);

}

function Step2() {
  return (
    <div className="content-stretch flex gap-[20px] items-start relative rounded-[12px] shrink-0" data-name="Step 2">
      <MT5Connect />
      <Title1 />
    </div>);

}

function Object16() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="Tracking Body">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMiningToolsBody} />
      </div>
      {/* TODO(merge): evaluate remaining icon */}
<div className="bg-[#34a5bd] col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[112px_112px] mix-blend-overlay ml-0 mt-0 relative row-1 size-[112px]" style={{ maskImage: `url('${imgEditColor15}')` }} data-name="Edit Color" />
    </div>);

}

function MiningToolsBody() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Tracking Body">
      <Object16 />
    </div>);

}

function Object17() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="Tracking Head">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMiningToolsHead} />
      </div>
      {/* TODO(merge): evaluate remaining icon */}
<div className="bg-[#8c91af] col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[112px_112px] mix-blend-overlay ml-0 mt-0 relative row-1 size-[112px]" style={{ maskImage: `url('${imgEditColor16}')` }} data-name="Edit Color" />
    </div>);

}

function MiningToolsHead() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Tracking Head">
      <Object17 />
    </div>);

}

function Object18() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="Small Coins">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgSmallCoins} />
      </div>
      {/* TODO(merge): evaluate remaining icon */}
<div className="bg-[#777e90] col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[112px_112px] mix-blend-overlay ml-0 mt-0 relative row-1 size-[112px]" style={{ maskImage: `url('${imgEditColor17}')` }} data-name="Edit Color" />
    </div>);

}

function SmallCoins() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Small Coins">
      <Object18 />
    </div>);

}

function Object19() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Object">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[112px]" data-name="Large Coins">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLargeCoins} />
      </div>
      {/* TODO(merge): evaluate remaining icon */}
<div className="bg-[#777e90] col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[112px_112px] mix-blend-overlay ml-0 mt-0 relative row-1 size-[112px]" style={{ maskImage: `url('${imgEditColor18}')` }} data-name="Edit Color" />
    </div>);

}

function LargeCoins() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Large Coins">
      <Object19 />
    </div>);

}

function ForexTracking() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Forex Tracking">
      <MiningToolsBody />
      <MiningToolsHead />
      <SmallCoins />
      <LargeCoins />
    </div>);

}

function Heading7() {
  return (
    <div className="capitalize content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Heading">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[20px] text-white w-[256px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Start trading
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#b1b5c3] text-[16px] w-[376px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Stacks is a production-ready Library of stackable content blocks built in React Native.
      </p>
    </div>);

}

function Title2() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="Title">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[#b1b5c3] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Step 3
      </p>
      <Heading7 />
    </div>);

}

function Step3() {
  return (
    <div className="content-stretch flex gap-[20px] items-start relative rounded-[12px] shrink-0" data-name="Step 3">
      <ForexTracking />
      <Title2 />
    </div>);

}

function Step() {
  return (
    <div className="content-stretch flex flex-col gap-[36px] items-start relative shrink-0" data-name="Step">
      <Step1 />
      <Step2 />
      <Step3 />
    </div>);

}

function Content2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[44px] items-start left-[834px] top-0" data-name="Content">
      <Frame38 />
      <Step />
    </div>);

}

function Bar() {
  return (
    <div className="absolute capitalize contents font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] left-[515px] text-[16px] top-[168px] whitespace-nowrap" data-name="Bar">
      <p className="absolute left-[515px] text-[#43f8d3] top-[168px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        1m
      </p>
      <p className="absolute left-[574px] text-[#b1b5c3] top-[169px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        1h
      </p>
      <p className="absolute left-[629px] text-[#b1b5c3] top-[169px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        1d
      </p>
    </div>);

}

function Heading8() {
  return (
    <div className="absolute contents left-[155px] top-[167px]" data-name="Heading">
      <p className="absolute capitalize font-['Rubik:Medium',sans-serif] font-medium leading-[28px] left-[187px] text-[20px] text-white top-[167px] whitespace-nowrap">EUR/USD</p>
      <div className="absolute bg-[#3c404b] left-[155px] rounded-[12px] size-[24px] top-[169px]" data-name="forex 1" />
    </div>);

}

function Chart2() {
  return (
    <div className="absolute h-[250px] left-[215px] top-[238px] w-[430px]" data-name="Chart">
      <div className="absolute inset-[-0.2%_-0.12%_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 430.5 250.5">
          <g id="Chart">
            <path d={svgPaths.p121b0700} fill="url(#paint0_linear_1_7858)" id="Vector" />
            <path d={svgPaths.p35123c00} id="Vector_2" stroke="var(--stroke-0, #58BD7D)" strokeLinecap="round" />
          </g>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_7858" x1="217.529" x2="208.734" y1="-457.047" y2="250.422">
              <stop stopColor="#45B36B" />
              <stop offset="1" stopColor="#45B36B" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>);

}

function Group33() {
  return (
    <div className="absolute h-[5px] left-[215px] top-[492px] w-[430px]">
      <div className="absolute inset-[-20%_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 430 6">
          <g id="Group 11100">
            <line id="Line 16" stroke="var(--stroke-0, #23262F)" x1="4.37114e-08" x2="430" y1="0.5" y2="0.500038" />
            <path d="M48 1L48 6" id="Line 17" stroke="var(--stroke-0, #23262F)" />
            <path d="M383 1L383 6" id="Line 18" stroke="var(--stroke-0, #23262F)" />
            <path d="M115 1L115 6" id="Line 19" stroke="var(--stroke-0, #23262F)" />
            <path d="M182 1L182 6" id="Line 20" stroke="var(--stroke-0, #23262F)" />
            <path d="M249 1L249 6" id="Line 21" stroke="var(--stroke-0, #23262F)" />
            <path d="M316 1L316 6" id="Line 22" stroke="var(--stroke-0, #23262F)" />
          </g>
        </svg>
      </div>
    </div>);

}

function Time() {
  return (
    <div className="absolute contents font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] left-[245px] text-[#b1b5c3] text-[14px] top-[509px] whitespace-nowrap" data-name="Time">
      <p className="absolute left-[245px] top-[509px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        15:00
      </p>
      <p className="absolute left-[312px] top-[509px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        15:10
      </p>
      <p className="absolute left-[380px] top-[509px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        15:20
      </p>
      <p className="absolute left-[446px] top-[509px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        15:30
      </p>
      <p className="absolute left-[513px] top-[509px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        15:40
      </p>
      <p className="absolute left-[580px] top-[509px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        15:50
      </p>
    </div>);

}

function Chart1() {
  return (
    <div className="absolute contents left-[155px] top-[227px]" data-name="Chart">
      <p className="absolute font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] left-[155px] text-[#b1b5c3] text-[14px] top-[477px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        61,300
      </p>
      <p className="absolute font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] left-[155px] text-[#b1b5c3] text-[14px] top-[427px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        61,300
      </p>
      <p className="absolute font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] left-[155px] text-[#b1b5c3] text-[14px] top-[377px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        61,300
      </p>
      <p className="absolute font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] left-[155px] text-[#b1b5c3] text-[14px] top-[327px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        61,300
      </p>
      <p className="absolute font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] left-[155px] text-[#b1b5c3] text-[14px] top-[277px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        61,300
      </p>
      <p className="absolute font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] left-[155px] text-[#b1b5c3] text-[14px] top-[227px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        61,300
      </p>
      <div className="absolute h-0 left-[215px] top-[238px] w-[430px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 430 1">
            <line id="Line 10" stroke="var(--stroke-0, #23262F)" x2="430" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-[215px] top-[288px] w-[430px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 430 1">
            <line id="Line 10" stroke="var(--stroke-0, #23262F)" x2="430" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-[215px] top-[338px] w-[430px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 430 1">
            <line id="Line 10" stroke="var(--stroke-0, #23262F)" x2="430" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-[215px] top-[388px] w-[430px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 430 1">
            <line id="Line 10" stroke="var(--stroke-0, #23262F)" x2="430" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-[215px] top-[438px] w-[430px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 430 1">
            <line id="Line 10" stroke="var(--stroke-0, #23262F)" x2="430" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Chart2 />
      <Group33 />
      <Time />
    </div>);

}

function Chart() {
  return (
    <div className="absolute contents left-[115px] top-[143px]" data-name="Chart">
      <div className="absolute bg-[#18191d] border border-[#23262f] border-solid h-[412px] left-[115px] rounded-[16px] top-[143px] w-[570px]" data-name="Background" />
      <Bar />
      <Heading8 />
      <Chart1 />
    </div>);

}

function Frame29() {
  return (
    <div className="capitalize content-stretch flex flex-col items-start relative shrink-0 whitespace-nowrap">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[20px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
        +30 lots
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#b1b5c3] text-[16px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Amelia Costa
      </p>
    </div>);

}

function Frame31() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <div className="relative shrink-0 size-[64px]" data-name="IMG">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="64" src={imgImg} width="64" />
      </div>
      <Frame29 />
    </div>);

}

function Frame16() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame31 />
    </div>);

}

function Frame17() {
  return (
    <div className="absolute bg-[#222630] content-stretch drop-shadow-[0px_64px_32px_rgba(15,15,15,0.1)] flex items-center left-[491px] px-[20px] py-[12px] rounded-[12px] top-[386px] w-[240px]">
      <Frame16 />
    </div>);

}

function Frame30() {
  return (
    <div className="capitalize content-stretch flex flex-col items-start relative shrink-0 whitespace-nowrap">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[20px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
        +12 lots
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#b1b5c3] text-[16px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Marcus Patel
      </p>
    </div>);

}

function Frame32() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <div className="relative shrink-0 size-[64px]" data-name="IMG">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="64" src={imgImg1} width="64" />
      </div>
      <Frame30 />
    </div>);

}

function Frame18() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame32 />
    </div>);

}

function Frame37() {
  return (
    <div className="absolute bg-[#222630] content-stretch drop-shadow-[0px_64px_32px_rgba(15,15,15,0.1)] flex items-center left-[517px] px-[20px] py-[12px] rounded-[12px] top-[280px] w-[240px]">
      <Frame18 />
    </div>);

}

function Cards() {
  return (
    <div className="absolute contents left-[491px] top-[280px]" data-name="Cards">
      <Frame17 />
      <Frame37 />
    </div>);

}

function ScanToDownload() {
  return (
    <div className="h-[63.036px] relative w-[69.086px]" data-name="Scan to download">
      <div className="absolute inset-[0_-1.45%_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70.086 63.036">
          <g id="Scan to download">
            <path d={svgPaths.p4712200} fill="var(--stroke-0, white)" id="Arrow 1" />
          </g>
        </svg>
      </div>
    </div>);

}

function Button3() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[143px] px-[16px] py-[12px] rounded-[90px] top-[28px]" data-name="button">
      <div aria-hidden="true" className="absolute border-2 border-[#e6e8ec] border-solid inset-0 pointer-events-none rounded-[90px]" />
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[14px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Scan To Download
      </p>
    </div>);

}

function Graphic1() {
  return (
    <div className="absolute contents left-[143px] top-[28px]" data-name="Graphic">
      <div className="absolute flex h-[77.397px] items-center justify-center left-[245px] top-[66px] w-[81.871px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" }}>
        <div className="flex-none rotate-[-13.47deg]">
          <ScanToDownload />
        </div>
      </div>
      <div className="absolute left-[338px] shadow-[0px_14px_40px_0px_rgba(15,15,15,0.1)] size-[147px] top-[48px]" data-name="IMG">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-cover size-full" src={imgImg2} />
          <div className="absolute bg-[#3c404b] inset-0" />
        </div>
      </div>
      <Button3 />
    </div>);

}

function Img3() {
  return (
    <div className="absolute contents left-0 top-[28px]" data-name="IMG">
      <Chart />
      <Cards />
      <Graphic1 />
      <div className="absolute h-[205px] left-0 top-[379px] w-[245px]" data-name="IMG">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[94.14%] left-[9.81%] max-w-none top-[1.56%] w-[63.76%]" src={imgImg3} />
        </div>
      </div>
    </div>);

}

export function TradingStep() {
  return (
    <div className="relative mx-auto h-[688px] max-w-full overflow-clip top-0 w-[1389px]" data-name="TRADING STEP">
      <Content2 />
      <Img3 />
    </div>);

}

function Heading9() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-name="Heading">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[12px] uppercase tracking-[1.2px] text-[#777e90]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Community
      </p>
      <p className="capitalize font-['DM_Sans:Bold',sans-serif] font-bold leading-[56px] relative shrink-0 text-[48px] text-center text-white tracking-[-0.96px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Why choose Millionaire Cap
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[28px] relative shrink-0 text-[#b1b5c3] text-[20px] tracking-[-0.2px] w-[421px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Millionaire Cap has a variety of features that make it the best place to start trading
      </p>
    </div>);

}

function Graph() {
  return (
    <div className="absolute contents inset-[11.57%_10.31%_8.34%_11.48%]" data-name="Graph">
      <div className="absolute inset-[11.57%_10.31%_54.13%_53.41%]" data-name="Path_33948">
        <div className="absolute inset-[-6.63%_-6.26%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.963 17.0898">
            <path clipRule="evenodd" d={svgPaths.pc23380} fillRule="evenodd" id="Path_33948" stroke="var(--stroke-0, #D33535)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[28.11%_24.35%_8.34%_11.48%]" data-name="Path_33949">
        <div className="absolute inset-[-3.58%_-3.54%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.2318 29.9631">
            <path d={svgPaths.p33fa7d40} id="Path_33949" stroke="var(--stroke-0, #D33535)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>);

}

function IconlyLightGraph() {
  return (
    <div className="col-1 ml-[22px] mt-[22px] relative row-1 size-[44px]" data-name="Iconly/Light/Graph">
      <Graph />
    </div>);

}

function Icon() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] opacity-88 place-items-start relative shrink-0" data-name="Icon">
      <div className="bg-[#d33535] col-1 ml-0 mt-0 opacity-20 relative rounded-[12px] row-1 size-[88px]" data-name="Icon Bg" />
      <IconlyLightGraph />
    </div>);

}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[24px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Manage your portfolio
      </p>
      <p className="capitalize font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#b1b5c3] text-[16px] w-[407px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Buy and sell popular digital currencies, keep track of them in the one place.
      </p>
    </div>);

}

function Feature() {
  return (
    <div className="bg-[#222630] content-stretch drop-shadow-[0px_64px_32px_rgba(15,15,15,0.1)] flex gap-[32px] items-start p-[24px] relative rounded-[12px] shrink-0" data-name="Feature 4">
      <Icon />
      <Frame11 />
    </div>);

}

function Group3() {
  return (
    <div className="absolute contents inset-[62.5%_8.33%_4.17%_58.33%]" data-name="Group">
      <div className="absolute inset-[62.5%_8.33%_4.17%_58.33%]" data-name="Vector">
        <div className="absolute inset-[-6.82%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
            <path d={svgPaths.p36dab700} id="Vector" stroke="var(--stroke-0, #58BD7D)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[75.08%_18.5%_16.71%_68.5%]" data-name="Vector">
        <div className="absolute inset-[-27.69%_-17.48%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.71999 5.61168">
            <path d={svgPaths.p326c0100} id="Vector" stroke="var(--stroke-0, #58BD7D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>);

}

function CalendarTick() {
  return (
    <div className="absolute contents inset-0" data-name="calendar-tick">
      <div className="absolute inset-[8.33%_66.67%_79.17%_33.33%]" data-name="Vector">
        <div className="absolute inset-[-18.18%_-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 7.5">
            <path d="M1 1V6.5" id="Vector" stroke="var(--stroke-0, #58BD7D)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[8.33%_33.33%_79.17%_66.67%]" data-name="Vector">
        <div className="absolute inset-[-18.18%_-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 7.5">
            <path d="M1 1V6.5" id="Vector" stroke="var(--stroke-0, #58BD7D)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[37.87%_14.58%_62.13%_14.58%]" data-name="Vector">
        <div className="absolute inset-[-1px_-3.21%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33.1667 2">
            <path d="M1 1H32.1667" id="Vector" stroke="var(--stroke-0, #58BD7D)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <Group3 />
      <div className="absolute inset-[14.58%_12.5%_8.33%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-2.95%_-3.03%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35 35.9167">
            <path d={svgPaths.p13669780} id="Vector" stroke="var(--stroke-0, #58BD7D)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Vector" opacity="0" />
      </svg>
      <div className="absolute inset-[55%_47.92%_40.83%_47.92%]" data-name="Vector">
        <div className="absolute inset-[-31.82%_-32.43%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.01647 3">
            <path d="M1.5 1.5H1.51647" id="Vector" stroke="var(--stroke-0, #58BD7D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[55%_63.34%_40.83%_32.5%]" data-name="Vector">
        <div className="absolute inset-[-31.82%_-32.43%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.01647 3">
            <path d="M1.5 1.5H1.51647" id="Vector" stroke="var(--stroke-0, #58BD7D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[67.5%_63.34%_28.33%_32.5%]" data-name="Vector">
        <div className="absolute inset-[-31.82%_-32.43%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.01647 3">
            <path d="M1.5 1.5H1.51647" id="Vector" stroke="var(--stroke-0, #58BD7D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
          </svg>
        </div>
      </div>
    </div>);

}

function VuesaxLinearCalendarTick() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/linear/calendar-tick">
      <CalendarTick />
    </div>);

}

function Icon1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Icon">
      <div className="bg-[#58bd7d] col-1 ml-0 mt-0 opacity-20 relative rounded-[12px] row-1 size-[88px]" data-name="Icon Bg" />
      <div className="col-1 ml-[22px] mt-[22px] relative row-1 size-[44px]" data-name="vuesax/linear/calendar-tick">
        <VuesaxLinearCalendarTick />
      </div>
    </div>);

}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[24px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Recurring buys
      </p>
      <p className="capitalize font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#b1b5c3] text-[16px] w-[407px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Allocate copy-trading capital gradually by scheduling deposits daily, weekly, or monthly.
      </p>
    </div>);

}

function Feature2() {
  return (
    <div className="content-stretch flex gap-[32px] items-start p-[24px] relative rounded-[12px] shrink-0" data-name="Feature 6">
      <Icon1 />
      <Frame12 />
    </div>);

}

function Group5() {
  return (
    <div className="absolute contents inset-[8.33%_38.33%_86.67%_46.67%]" data-name="Group">
      <div className="absolute inset-[8.33%_38.33%_86.67%_46.67%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.60002 2.2">
          <path d={svgPaths.p3ffa700} fill="var(--fill-0, #3772FF)" id="Vector" />
        </svg>
      </div>
    </div>);

}

function Group4() {
  return (
    <div className="absolute contents inset-[8.33%_38.33%_86.67%_46.67%]" data-name="Group">
      <Group5 />
    </div>);

}

function Group7() {
  return (
    <div className="absolute contents inset-[0_20%]" data-name="Group">
      <div className="absolute inset-[0_20%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.4 44">
          <path d={svgPaths.p21617c00} fill="var(--fill-0, #3772FF)" id="Vector" />
        </svg>
      </div>
    </div>);

}

function Group6() {
  return (
    <div className="absolute contents inset-[0_20%]" data-name="Group">
      <Group7 />
    </div>);

}

function Group9() {
  return (
    <div className="absolute contents inset-[81.67%_45%_8.33%_45%]" data-name="Group">
      <div className="absolute inset-[81.67%_45%_8.33%_45%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.4 4.4">
          <path d={svgPaths.p8a6b00} fill="var(--fill-0, #3772FF)" id="Vector" />
        </svg>
      </div>
    </div>);

}

function Group8() {
  return (
    <div className="absolute contents inset-[81.67%_45%_8.33%_45%]" data-name="Group">
      <Group9 />
    </div>);

}

function Group11() {
  return (
    <div className="absolute contents inset-[8.33%_56.67%_86.67%_38.33%]" data-name="Group">
      <div className="absolute inset-[8.33%_56.67%_86.67%_38.33%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.2 2.2">
          <path d={svgPaths.p689eac0} fill="var(--fill-0, #3772FF)" id="Vector" />
        </svg>
      </div>
    </div>);

}

function Group10() {
  return (
    <div className="absolute contents inset-[8.33%_56.67%_86.67%_38.33%]" data-name="Group">
      <Group11 />
    </div>);

}

function Smartphone() {
  return (
    <div className="col-1 ml-[22px] mt-[22px] overflow-clip relative row-1 size-[44px]" data-name="smartphone 2">
      <Group4 />
      <Group6 />
      <Group8 />
      <Group10 />
    </div>);

}

function Icon2() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Icon">
      <div className="bg-[image:var(--gradient-mint-lavender)] col-1 ml-0 mt-0 opacity-20 relative rounded-[12px] row-1 size-[88px]" data-name="Icon Bg" />
      <Smartphone />
    </div>);

}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[24px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Mobile apps
      </p>
      <p className="capitalize font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#b1b5c3] text-[16px] w-[407px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Stay on top of the markets with our mobile app for Android or iOS.
      </p>
    </div>);

}

function Feature1() {
  return (
    <div className="content-stretch flex gap-[32px] items-start p-[24px] relative rounded-[12px] shrink-0" data-name="Feature 5">
      <Icon2 />
      <Frame13 />
    </div>);

}

function Features() {
  return (
    <div className="content-stretch flex flex-col gap-[28px] items-start relative shrink-0" data-name="Features">
      <Feature />
      <Feature2 />
      <Feature1 />
    </div>);

}

function Content3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[44px] items-start left-[255px] top-[100px]" data-name="Content">
      <Heading9 />
      <Features />
    </div>);

}

function Frame34() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 whitespace-nowrap">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[24px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
        EUR
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[28px] relative shrink-0 text-[#b1b5c3] text-[18px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        +1.46%
      </p>
    </div>);

}

function Frame33() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <div className="relative rounded-[32px] shrink-0 size-[64px]" data-name="IMG">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32px]">
          <div className="absolute inset-0 overflow-hidden rounded-[32px]">
            <img alt="" className="absolute h-[133.33%] left-[-43.33%] max-w-none top-[-18.33%] w-[176.34%]" src={imgImg4} />
          </div>
          <div className="absolute bg-[#3c404b] inset-0 rounded-[32px]" />
        </div>
      </div>
      <Frame34 />
    </div>);

}

function Chart3() {
  return (
    <div className="h-[29.382px] relative shrink-0 w-[108px]" data-name="Chart">
      <div className="absolute inset-[0_-0.93%_-3.4%_-0.93%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 110 30.3824">
          <g id="Chart">
            <path d={svgPaths.pbbe1480} fill="url(#paint0_linear_1_4504)" id="background" />
            <path d={svgPaths.p31d99a00} id="line" stroke="var(--stroke-0, #58BD7D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </g>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_4504" x1="55.6353" x2="55.1773" y1="-51.5279" y2="29.3832">
              <stop stopColor="#45B36B" />
              <stop offset="1" stopColor="#45B36B" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>);

}

function Frame35() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0">
      <p className="capitalize font-['DM_Sans:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[20px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        $56,623.54
      </p>
      <Chart3 />
    </div>);

}

function Frame20() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative">
      <Frame33 />
      <Frame35 />
    </div>);

}

function Frame19() {
  return (
    <div className="absolute bg-[#222630] content-stretch drop-shadow-[0px_64px_32px_rgba(15,15,15,0.1)] flex items-center left-[995px] p-[24px] rounded-[12px] top-[407px] w-[343px]">
      <Frame20 />
    </div>);

}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col items-center leading-[24px] relative shrink-0 whitespace-nowrap">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold relative shrink-0 text-[18px] text-white" style={{ fontVariationSettings: "'opsz' 14" }}>
        Naomi Brooks
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal relative shrink-0 text-[#b1b5c3] text-[14px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        naomi.brooks@email.com
      </p>
    </div>);

}

function Frame24() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0">
      <div className="relative shrink-0 size-[100px]" data-name="IMG">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="100" src={imgImg5} width="100" />
      </div>
      <Frame21 />
    </div>);

}

function Group12() {
  return (
    <div className="absolute inset-[23.36%_31.06%_18.93%_27.26%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.0029 13.8502">
        <g id="Group">
          <path d={svgPaths.p18bf3280} fill="var(--fill-0, #B1B5C3)" id="Vector" />
          <path d={svgPaths.p46d300} fill="var(--fill-0, #B1B5C3)" id="Vector_2" />
        </g>
      </svg>
    </div>);

}

function Frame26() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="capitalize font-['DM_Sans:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[20px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Portfolio
      </p>
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="forex-pair-logo">
        <div className="absolute inset-[5.59%_5.66%_0.3%_0.24%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.5846 22.5873">
            <path d={svgPaths.p951fa00} id="Vector" stroke="var(--stroke-0, #B1B5C3)" />
          </svg>
        </div>
        <Group12 />
      </div>
    </div>);

}

function Frame9() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-0">
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[12px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Balance
      </p>
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[24px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        $2,509.75
      </p>
    </div>);

}

function Frame22() {
  return (
    <div className="h-[52px] relative shrink-0 text-white w-[185px] whitespace-nowrap">
      <Frame9 />
      <p className="absolute capitalize font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] left-[134px] text-[16px] top-[27px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        +9.77%
      </p>
    </div>);

}

function Button4() {
  return (
    <div className="content-stretch flex items-center justify-center px-[16px] py-[8px] relative rounded-[90px] shrink-0" data-name="button">
      <div aria-hidden="true" className="absolute border-2 border-[#e6e8ec] border-solid inset-0 pointer-events-none rounded-[90px]" />
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[12px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Deposit
      </p>
    </div>);

}

function Button5() {
  return (
    <div className="content-stretch flex items-center justify-center px-[16px] py-[8px] relative rounded-[90px] shrink-0" data-name="button">
      <div aria-hidden="true" className="absolute border-2 border-[#e6e8ec] border-solid inset-0 pointer-events-none rounded-[90px]" />
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[12px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Withdraw
      </p>
    </div>);

}

function Frame27() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
      <Button4 />
      <Button5 />
    </div>);

}

function Frame23() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Frame26 />
      <Frame22 />
      <Frame27 />
    </div>);

}

function Frame10() {
  return (
    <div className="opacity-90 relative rounded-[16px] shrink-0 w-full" style={{ backgroundImage: "linear-gradient(203.624deg, rgb(56, 63, 222) 5.323%, rgb(132, 68, 212) 94.322%)" }}>
      <div className="content-stretch flex flex-col items-start px-[16px] py-[24px] relative size-full">
        <Frame23 />
      </div>
    </div>);

}

function Frame25() {
  return (
    <div className="absolute bg-[#222630] content-stretch drop-shadow-[0px_64px_32px_rgba(15,15,15,0.1)] flex flex-col gap-[16px] items-center left-[1371px] p-[24px] rounded-[16px] top-[360px] w-[360px]">
      <Frame24 />
      <Frame10 />
    </div>);

}

function BigEye() {
  return (
    <div className="relative size-full" data-name="Big eye">
      <div className="absolute inset-[-15.96%_-20.21%_-24.47%_-20.21%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.8329 17.8329">
          <g filter="url(#filter0_d_1_4585)" id="Big eye">
            <g filter="url(#filter1_i_1_4585)" id="Ellipse 52">
              <circle cx="8.91645" cy="8.37606" fill="var(--fill-0, white)" r="6.34959" />
            </g>
            <g filter="url(#filter2_i_1_4585)" id="Rectangle 76">
              <rect fill="var(--fill-0, #23262F)" height="6.75152" rx="3.37576" width="6.75152" x="4.17661" y="3.45736" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="17.8329" id="filter0_d_1_4585" width="17.8329" x="0" y="-5.96046e-08">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="0.540391" />
              <feGaussianBlur stdDeviation="1.28343" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_4585" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_4585" mode="normal" result="shape" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="13.3341" id="filter1_i_1_4585" width="12.6992" x="2.56686" y="1.39151">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="-0.634959" />
              <feGaussianBlur stdDeviation="1.5874" />
              <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_4585" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="6.75152" id="filter2_i_1_4585" width="6.75152" x="4.17661" y="3.45736">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feMorphology in="SourceAlpha" operator="dilate" radius="5.58055" result="effect1_innerShadow_1_4585" />
              <feOffset dx="1.94106" dy="-5.82319" />
              <feGaussianBlur stdDeviation="2.1837" />
              <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.462111 0 0 0 0 0.203767 0 0 0 0 0.504167 0 0 0 0.35 0" />
              <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_4585" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>);

}

function BigEye1() {
  return (
    <div className="relative size-full" data-name="Big eye">
      <div className="absolute inset-[-15.96%_-20.21%_-24.47%_-20.21%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.8329 17.8329">
          <g filter="url(#filter0_d_1_4585)" id="Big eye">
            <g filter="url(#filter1_i_1_4585)" id="Ellipse 52">
              <circle cx="8.91645" cy="8.37606" fill="var(--fill-0, white)" r="6.34959" />
            </g>
            <g filter="url(#filter2_i_1_4585)" id="Rectangle 76">
              <rect fill="var(--fill-0, #23262F)" height="6.75152" rx="3.37576" width="6.75152" x="4.17661" y="3.45736" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="17.8329" id="filter0_d_1_4585" width="17.8329" x="0" y="-5.96046e-08">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="0.540391" />
              <feGaussianBlur stdDeviation="1.28343" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_4585" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_4585" mode="normal" result="shape" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="13.3341" id="filter1_i_1_4585" width="12.6992" x="2.56686" y="1.39151">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="-0.634959" />
              <feGaussianBlur stdDeviation="1.5874" />
              <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_4585" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="6.75152" id="filter2_i_1_4585" width="6.75152" x="4.17661" y="3.45736">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feMorphology in="SourceAlpha" operator="dilate" radius="5.58055" result="effect1_innerShadow_1_4585" />
              <feOffset dx="1.94106" dy="-5.82319" />
              <feGaussianBlur stdDeviation="2.1837" />
              <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.462111 0 0 0 0 0.203767 0 0 0 0 0.504167 0 0 0 0.35 0" />
              <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_4585" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>);

}

function Frame36() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0">
      <div className="overflow-clip relative shrink-0 size-[44px]" data-name="Face with Symbols on Mouth">
        <div className="absolute left-0 size-[44px] top-0" data-name="Angry face">
          <div className="absolute inset-0 pointer-events-none rounded-bl-[22px] rounded-br-[21.285px] rounded-tl-[20.569px] rounded-tr-[21.285px]" data-name="Face">
            <div aria-hidden="true" className="absolute bg-[#b1b5c3] inset-0 rounded-bl-[22px] rounded-br-[21.285px] rounded-tl-[20.569px] rounded-tr-[21.285px]" />
            <div className="absolute inset-0 rounded-[inherit] shadow-[inset_-0.352px_0.512px_0.992px_0px_rgba(255,255,255,0.59)]" />
          </div>
        </div>
        <div className="absolute h-[27.982px] left-[-0.89px] top-[-11.63px] w-[45.482px]" data-name="Sus eyebrows" />
        <div className="absolute flex h-[8.228px] items-center justify-center left-[6.98px] top-[13.77px] w-[29.691px]">
          <div className="-scale-y-100 flex-none">
            <div className="h-[8.228px] relative w-[29.691px]" data-name="Big eyes">
              <div className="absolute drop-shadow-[0px_0.54px_1.283px_rgba(0,0,0,0.25)] left-[0.89px] size-[12.699px] top-[-3.22px]" data-name="Big eye">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.6992 12.6992">
                  <g filter="url(#filter0_i_1_7852)" id="Ellipse 52">
                    <circle cx="6.34959" cy="6.34959" fill="var(--fill-0, white)" r="6.34959" />
                  </g>
                  <defs>
                    <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="13.3341" id="filter0_i_1_7852" width="12.6992" x="0" y="-0.634959">
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                      <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                      <feOffset dy="-0.634959" />
                      <feGaussianBlur stdDeviation="1.5874" />
                      <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                      <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                      <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_7852" />
                    </filter>
                  </defs>
                </svg>
                <div className="absolute inset-[23.4%_23.43%_23.43%_23.4%] pointer-events-none rounded-[32.328px]">
                  <div aria-hidden="true" className="absolute bg-[#23262f] inset-0 rounded-[32.328px]" />
                  <div className="absolute inset-0 rounded-[inherit] shadow-[inset_1.941px_-5.823px_4.367px_-41.308px_rgba(118,52,129,0.35)]" />
                </div>
              </div>
              <div className="absolute drop-shadow-[0px_0.54px_1.283px_rgba(0,0,0,0.25)] left-[16.28px] size-[12.699px] top-[-3.22px]" data-name="Big eye">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.6992 12.6992">
                  <g filter="url(#filter0_i_1_7852)" id="Ellipse 52">
                    <circle cx="6.34959" cy="6.34959" fill="var(--fill-0, white)" r="6.34959" />
                  </g>
                  <defs>
                    <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="13.3341" id="filter0_i_1_7852" width="12.6992" x="0" y="-0.634959">
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                      <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                      <feOffset dy="-0.634959" />
                      <feGaussianBlur stdDeviation="1.5874" />
                      <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                      <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                      <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_7852" />
                    </filter>
                  </defs>
                </svg>
                <div className="absolute inset-[23.4%_23.43%_23.43%_23.4%] pointer-events-none rounded-[32.328px]">
                  <div aria-hidden="true" className="absolute bg-[#23262f] inset-0 rounded-[32.328px]" />
                  <div className="absolute inset-0 rounded-[inherit] shadow-[inset_1.941px_-5.823px_4.367px_-41.308px_rgba(118,52,129,0.35)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[17.886px] items-center justify-center left-[-4.47px] top-[6.62px] w-[52.943px]">
          <div className="-scale-y-100 flex-none">
            <div className="h-[17.886px] relative w-[52.943px]" data-name="Angry eyebrows">
              <div className="absolute flex inset-[-32.83%_12.56%_-4%_41.22%] items-center justify-center" style={{ containerType: "size" }}>
                <div className="flex-none h-[hypot(-63.0615cqw,36.9385cqh)] rotate-[59.64deg] w-[hypot(36.9385cqw,63.0615cqh)]">
                  <div className="relative size-full">
                    <div className="absolute inset-[38%_-32.61%_-41.61%_29%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.5318 18.5318">
                        <g filter="url(#filter0_dii_1_4530)" id="Ellipse 57">
                          <path d={svgPaths.p5f18c00} fill="var(--fill-0, #777E90)" />
                        </g>
                        <defs>
                          <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="18.5318" id="filter0_dii_1_4530" width="18.5318" x="0" y="0">
                            <feFlood floodOpacity="0" result="BackgroundImageFix" />
                            <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                            <feOffset dx="1.07317" dy="2.68293" />
                            <feGaussianBlur stdDeviation="2.41463" />
                            <feColorMatrix type="matrix" values="0 0 0 0 0.0313726 0 0 0 0 0.02 0 0 0 0 0.0352941 0 0 0 0.25 0" />
                            <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_4530" />
                            <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_4530" mode="normal" result="shape" />
                            <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                            <feOffset dy="0.794941" />
                            <feGaussianBlur stdDeviation="0.397471" />
                            <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                            <feColorMatrix type="matrix" values="0 0 0 0 0.181961 0 0 0 0 0.116 0 0 0 0 0.204706 0 0 0 1 0" />
                            <feBlend in2="shape" mode="normal" result="effect2_innerShadow_1_4530" />
                            <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                            <feOffset dy="-0.794941" />
                            <feGaussianBlur stdDeviation="0.397471" />
                            <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                            <feColorMatrix type="matrix" values="0 0 0 0 0.12549 0 0 0 0 0.08 0 0 0 0 0.141176 0 0 0 1 0" />
                            <feBlend in2="effect2_innerShadow_1_4530" mode="normal" result="effect3_innerShadow_1_4530" />
                          </filter>
                        </defs>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute flex inset-[-32.83%_41.61%_-4%_12.16%] items-center justify-center" style={{ containerType: "size" }}>
                <div className="-scale-x-100 flex-none h-[hypot(63.0615cqw,36.9385cqh)] rotate-[-59.64deg] w-[hypot(-36.9385cqw,63.0615cqh)]">
                  <div className="relative size-full">
                    <div className="absolute inset-[38%_-32.61%_-41.61%_29%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.5318 18.5318">
                        <g filter="url(#filter0_dii_1_7869)" id="Ellipse 58">
                          <path d={svgPaths.p5f18c00} fill="var(--fill-0, #777E90)" />
                        </g>
                        <defs>
                          <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="18.5318" id="filter0_dii_1_7869" width="18.5318" x="0" y="0">
                            <feFlood floodOpacity="0" result="BackgroundImageFix" />
                            <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                            <feOffset dx="1.07317" dy="2.68293" />
                            <feGaussianBlur stdDeviation="2.41463" />
                            <feColorMatrix type="matrix" values="0 0 0 0 0.0313726 0 0 0 0 0.02 0 0 0 0 0.0352941 0 0 0 0.25 0" />
                            <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_7869" />
                            <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_7869" mode="normal" result="shape" />
                            <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                            <feOffset dy="0.794941" />
                            <feGaussianBlur stdDeviation="0.397471" />
                            <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                            <feColorMatrix type="matrix" values="0 0 0 0 0.181961 0 0 0 0 0.116 0 0 0 0 0.204706 0 0 0 1 0" />
                            <feBlend in2="shape" mode="normal" result="effect2_innerShadow_1_7869" />
                            <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                            <feOffset dy="-0.794941" />
                            <feGaussianBlur stdDeviation="0.397471" />
                            <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                            <feColorMatrix type="matrix" values="0 0 0 0 0.12549 0 0 0 0 0.08 0 0 0 0 0.141176 0 0 0 1 0" />
                            <feBlend in2="effect2_innerShadow_1_7869" mode="normal" result="effect3_innerShadow_1_7869" />
                          </filter>
                        </defs>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute h-[12.52px] left-[3.76px] top-[26.29px] w-[36.667px]" data-name="Symbols insult">
          <div className="absolute inset-0 pointer-events-none rounded-[9.5px]">
            <div aria-hidden="true" className="absolute bg-[#23262f] inset-0 rounded-[9.5px]" />
            <div className="absolute inset-0 rounded-[inherit] shadow-[inset_1.646px_-1.61px_3.702px_-26.45px_rgba(118,52,129,0.35),inset_0px_5.008px_2.504px_-26.45px_rgba(92,92,92,0.97)]" />
          </div>
          <div className="absolute inset-[10.47%_12.36%_8.3%_11.89%]" data-name="@!%$">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.7749 10.1702">
              <g filter="url(#filter0_i_1_4494)" id="@!%$">
                <path d={svgPaths.p11385f00} fill="var(--fill-0, white)" />
                <path d={svgPaths.p1a3c0200} fill="var(--fill-0, white)" />
                <path d={svgPaths.p1fe9c600} fill="var(--fill-0, white)" />
                <path d={svgPaths.p1e460a00} fill="var(--fill-0, white)" />
              </g>
              <defs>
                <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="10.5279" id="filter0_i_1_4494" width="27.7749" x="0" y="-0.357724">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                  <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                  <feOffset dy="-0.357724" />
                  <feGaussianBlur stdDeviation="0.268293" />
                  <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                  <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                  <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_4494" />
                </filter>
              </defs>
            </svg>
          </div>
        </div>
      </div>
      <div className="overflow-clip relative shrink-0 size-[44px]" data-name="Pensive Face">
        <div className="absolute left-0 size-[44px] top-0" data-name="Face">
          <div className="absolute inset-0 pointer-events-none rounded-bl-[22px] rounded-br-[21.285px] rounded-tl-[20.569px] rounded-tr-[21.285px]" data-name="Face">
            <div aria-hidden="true" className="absolute bg-[#b1b5c3] inset-0 rounded-bl-[22px] rounded-br-[21.285px] rounded-tl-[20.569px] rounded-tr-[21.285px]" />
            <div className="absolute inset-0 rounded-[inherit] shadow-[inset_-0.352px_0.512px_0.992px_0px_rgba(255,255,255,0.59)]" />
          </div>
        </div>
        <div className="absolute flex h-[6.171px] items-center justify-center left-[7.15px] top-[17.71px] w-[29.691px]">
          <div className="-scale-y-100 flex-none">
            <div className="h-[6.171px] relative w-[29.691px]" data-name="Smiling eyes">
              <div className="absolute inset-[0_58.43%_0_0]">
                <div className="absolute inset-[0_0.96%_0_1.21%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0735 6.17073">
                    <g filter="url(#filter0_i_1_7975)" id="Ellipse 46">
                      <path d={svgPaths.p3a35b000} fill="var(--fill-0, #23262F)" />
                    </g>
                    <defs>
                      <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="6.17073" id="filter0_i_1_7975" width="12.0735" x="0" y="0">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                        <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                        <feMorphology in="SourceAlpha" operator="dilate" radius="4.73089" result="effect1_innerShadow_1_7975" />
                        <feOffset dx="1.64553" dy="-1.25203" />
                        <feGaussianBlur stdDeviation="1.85122" />
                        <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.462111 0 0 0 0 0.203767 0 0 0 0 0.504167 0 0 0 0.35 0" />
                        <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_7975" />
                      </filter>
                    </defs>
                  </svg>
                </div>
              </div>
              <div className="absolute inset-[0_0_0_58.43%]">
                <div className="absolute inset-[0_0.96%_0_1.21%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0735 6.17073">
                    <g filter="url(#filter0_i_1_4573)" id="Ellipse 47">
                      <path d={svgPaths.p3a35b000} fill="var(--fill-0, #23262F)" />
                    </g>
                    <defs>
                      <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="6.17073" id="filter0_i_1_4573" width="12.0735" x="0" y="0">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                        <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                        <feMorphology in="SourceAlpha" operator="dilate" radius="4.73089" result="effect1_innerShadow_1_4573" />
                        <feOffset dx="1.64553" dy="-1.60976" />
                        <feGaussianBlur stdDeviation="1.85122" />
                        <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.462111 0 0 0 0 0.203767 0 0 0 0 0.504167 0 0 0 0.35 0" />
                        <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_4573" />
                      </filter>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute h-[2.415px] left-[12.07px] top-[27.81px] w-[19.496px]" data-name="Sad mouth">
          <div className="absolute inset-[-59.26%_-7.34%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.3579 5.27654">
              <g filter="url(#filter0_ii_1_7862)" id="Vector 39">
                <path d={svgPaths.p370a3100} stroke="var(--stroke-0, #777E90)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.86179" />
              </g>
              <defs>
                <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="5.27654" id="filter0_ii_1_7862" width="22.3579" x="0" y="0">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                  <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                  <feMorphology in="SourceAlpha" operator="dilate" radius="4.73089" result="effect1_innerShadow_1_7862" />
                  <feOffset dy="0.536585" />
                  <feGaussianBlur stdDeviation="1.25203" />
                  <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                  <feColorMatrix type="matrix" values="0 0 0 0 0.3625 0 0 0 0 0.3625 0 0 0 0 0.3625 0 0 0 0.97 0" />
                  <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_7862" />
                  <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                  <feMorphology in="SourceAlpha" operator="dilate" radius="4.73089" result="effect2_innerShadow_1_7862" />
                  <feOffset dx="1.64553" dy="-1.60976" />
                  <feGaussianBlur stdDeviation="1.85122" />
                  <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                  <feColorMatrix type="matrix" values="0 0 0 0 0.462111 0 0 0 0 0.203767 0 0 0 0 0.504167 0 0 0 0.35 0" />
                  <feBlend in2="effect1_innerShadow_1_7862" mode="normal" result="effect2_innerShadow_1_7862" />
                </filter>
              </defs>
            </svg>
          </div>
        </div>
        <div className="absolute h-[27.982px] left-[-0.89px] top-[-11.63px] w-[45.482px]" data-name="Sus eyebrows" />
        <div className="absolute h-[17.886px] left-[-4.65px] top-[-1.61px] w-[52.943px]" data-name="Eyebrows">
          <div className="absolute inset-[0_66.22%_0_0]" data-name="Eyebrow">
            <div className="absolute inset-[38%_-32.61%_-41.61%_29%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.5318 18.5318">
                <g filter="url(#filter0_dii_1_4589)" id="Ellipse 57">
                  <path d={svgPaths.p26f0eb00} fill="var(--fill-0, #777E90)" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="18.5318" id="filter0_dii_1_4589" width="18.5318" x="1.19209e-07" y="-2.38419e-07">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feOffset dx="1.07317" dy="2.68293" />
                    <feGaussianBlur stdDeviation="2.41463" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.0313726 0 0 0 0 0.02 0 0 0 0 0.0352941 0 0 0 0.25 0" />
                    <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_4589" />
                    <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_4589" mode="normal" result="shape" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feOffset dy="0.794941" />
                    <feGaussianBlur stdDeviation="0.397471" />
                    <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.181961 0 0 0 0 0.116 0 0 0 0 0.204706 0 0 0 1 0" />
                    <feBlend in2="shape" mode="normal" result="effect2_innerShadow_1_4589" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feOffset dy="-0.794941" />
                    <feGaussianBlur stdDeviation="0.397471" />
                    <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.12549 0 0 0 0 0.08 0 0 0 0 0.141176 0 0 0 1 0" />
                    <feBlend in2="effect2_innerShadow_1_4589" mode="normal" result="effect3_innerShadow_1_4589" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
          <div className="absolute flex inset-[0_0_0_66.22%] items-center justify-center" style={{ containerType: "size" }}>
            <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
              <div className="relative size-full" data-name="Eyebrow">
                <div className="absolute inset-[38%_-32.61%_-41.61%_29%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.5318 18.5318">
                    <g filter="url(#filter0_dii_1_4589)" id="Ellipse 57">
                      <path d={svgPaths.p26f0eb00} fill="var(--fill-0, #777E90)" />
                    </g>
                    <defs>
                      <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="18.5318" id="filter0_dii_1_4589" width="18.5318" x="1.19209e-07" y="-2.38419e-07">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                        <feOffset dx="1.07317" dy="2.68293" />
                        <feGaussianBlur stdDeviation="2.41463" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.0313726 0 0 0 0 0.02 0 0 0 0 0.0352941 0 0 0 0.25 0" />
                        <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_4589" />
                        <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_4589" mode="normal" result="shape" />
                        <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                        <feOffset dy="0.794941" />
                        <feGaussianBlur stdDeviation="0.397471" />
                        <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.181961 0 0 0 0 0.116 0 0 0 0 0.204706 0 0 0 1 0" />
                        <feBlend in2="shape" mode="normal" result="effect2_innerShadow_1_4589" />
                        <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                        <feOffset dy="-0.794941" />
                        <feGaussianBlur stdDeviation="0.397471" />
                        <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.12549 0 0 0 0 0.08 0 0 0 0 0.141176 0 0 0 1 0" />
                        <feBlend in2="effect2_innerShadow_1_4589" mode="normal" result="effect3_innerShadow_1_4589" />
                      </filter>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="overflow-clip relative shrink-0 size-[44px]" data-name="Face with Rolling Eyes">
        <div className="absolute left-0 size-[44px] top-0" data-name="Face">
          <div className="absolute inset-0 pointer-events-none rounded-bl-[22px] rounded-br-[21.285px] rounded-tl-[20.569px] rounded-tr-[21.285px]" data-name="Face">
            <div aria-hidden="true" className="absolute bg-[#b1b5c3] inset-0 rounded-bl-[22px] rounded-br-[21.285px] rounded-tl-[20.569px] rounded-tr-[21.285px]" />
            <div className="absolute inset-0 rounded-[inherit] shadow-[inset_-0.352px_0.512px_0.992px_0px_rgba(255,255,255,0.59)]" />
          </div>
        </div>
        <div className="absolute h-[8.228px] left-[7.15px] top-[13.77px] w-[29.691px]" data-name="Rolling eyes">
          <div className="absolute flex inset-[-39.13%_57.23%_-15.22%_0] items-center justify-center" style={{ containerType: "size" }}>
            <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
              <BigEye />
            </div>
          </div>
          <div className="absolute flex inset-[-39.13%_-0.6%_-15.22%_57.83%] items-center justify-center" style={{ containerType: "size" }}>
            <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
              <BigEye1 />
            </div>
          </div>
        </div>
        <div className="absolute h-[3.041px] left-[15.38px] top-[28.26px] w-[13.415px]" data-name="Mouth neutral var">
          <div className="absolute inset-0 pointer-events-none rounded-[9.5px]">
            <div aria-hidden="true" className="absolute bg-[#23262f] inset-0 rounded-[9.5px]" />
            <div className="absolute inset-0 rounded-[inherit] shadow-[inset_1.646px_-1.61px_3.702px_-26.45px_rgba(118,52,129,0.35),inset_0px_5.008px_2.504px_-26.45px_rgba(92,92,92,0.97)]" />
          </div>
        </div>
      </div>
      <div className="overflow-clip relative shrink-0 size-[44px]" data-name="Smiling Face with Smiling Eyes">
        <div className="absolute left-0 size-[44px] top-0" data-name="Face">
          <div className="absolute inset-0 pointer-events-none rounded-bl-[22px] rounded-br-[21.285px] rounded-tl-[20.569px] rounded-tr-[21.285px]" data-name="Face">
            <div aria-hidden="true" className="absolute bg-[#b1b5c3] inset-0 rounded-bl-[22px] rounded-br-[21.285px] rounded-tl-[20.569px] rounded-tr-[21.285px]" />
            <div className="absolute inset-0 rounded-[inherit] shadow-[inset_-0.352px_0.512px_0.992px_0px_rgba(255,255,255,0.59)]" />
          </div>
        </div>
        <div className="absolute h-[12.699px] left-[4.29px] top-[17.35px] w-[35.772px]" data-name="Cheeks">
          <div className="absolute inset-[0_64.5%_0_0]">
            <div className="absolute inset-[-70.93%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.7143 30.7143">
                <g filter="url(#filter0_f_1_4492)" id="Ellipse 48">
                  <circle cx="15.3572" cy="15.3572" fill="var(--fill-0, #777E90)" r="6.34959" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="30.7143" id="filter0_f_1_4492" width="30.7143" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feGaussianBlur result="effect1_foregroundBlur_1_4492" stdDeviation="4.50378" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
          <div className="absolute inset-[0_0_0_64.5%]">
            <div className="absolute inset-[-70.93%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.7143 30.7143">
                <g filter="url(#filter0_f_1_4492)" id="Ellipse 48">
                  <circle cx="15.3572" cy="15.3572" fill="var(--fill-0, #777E90)" r="6.34959" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="30.7143" id="filter0_f_1_4492" width="30.7143" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feGaussianBlur result="effect1_foregroundBlur_1_4492" stdDeviation="4.50378" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute h-[6.171px] left-[7.15px] top-[11.27px] w-[29.691px]" data-name="Smiling eyes">
          <div className="absolute inset-[0_58.43%_0_0]">
            <div className="absolute inset-[0_0.96%_0_1.21%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0735 6.17073">
                <g filter="url(#filter0_i_1_4490)" id="Ellipse 46">
                  <path d={svgPaths.p10255580} fill="var(--fill-0, #23262F)" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="6.17073" id="filter0_i_1_4490" width="12.0735" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feMorphology in="SourceAlpha" operator="dilate" radius="4.73089" result="effect1_innerShadow_1_4490" />
                    <feOffset dx="1.64553" dy="-1.25203" />
                    <feGaussianBlur stdDeviation="1.85122" />
                    <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.462111 0 0 0 0 0.203767 0 0 0 0 0.504167 0 0 0 0.35 0" />
                    <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_4490" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
          <div className="absolute inset-[0_0_0_58.43%]">
            <div className="absolute inset-[0_0.96%_0_1.21%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.0735 6.17073">
                <g filter="url(#filter0_i_1_7995)" id="Ellipse 47">
                  <path d={svgPaths.p10255580} fill="var(--fill-0, #23262F)" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="6.17073" id="filter0_i_1_7995" width="12.0735" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feMorphology in="SourceAlpha" operator="dilate" radius="4.73089" result="effect1_innerShadow_1_7995" />
                    <feOffset dx="1.64553" dy="-1.60976" />
                    <feGaussianBlur stdDeviation="1.85122" />
                    <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.462111 0 0 0 0 0.203767 0 0 0 0 0.504167 0 0 0 0.35 0" />
                    <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_7995" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute h-[21.642px] left-[10.55px] top-[11.27px] w-[23.073px]" data-name="Slightly smiling mouth">
          <div className="absolute inset-[-9.09%_0_9.09%_0]" data-name="Smiling mouth">
            <div className="absolute inset-[36.23%_-25.41%_-41.32%_-25.41%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34.7979 22.7453">
                <g filter="url(#filter0_diiii_1_7993)" id="Smiling mouth">
                  <mask fill="white" id="path-1-inside-1_1_7993">
                    <path d={svgPaths.p31312d00} />
                  </mask>
                  <path d={svgPaths.p31312d00} mask="url(#path-1-inside-1_1_7993)" stroke="var(--stroke-0, #23262F)" strokeLinejoin="round" strokeWidth="3.93496" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="22.7453" id="filter0_diiii_1_7993" width="34.7979" x="-2.98023e-08" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feOffset dy="2.98103" />
                    <feGaussianBlur stdDeviation="2.98103" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.0298758 0 0 0 0 0.0216858 0 0 0 0 0.0308333 0 0 0 0.24 0" />
                    <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_7993" />
                    <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_7993" mode="normal" result="shape" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feOffset dy="0.927431" />
                    <feGaussianBlur stdDeviation="0.463716" />
                    <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.17328 0 0 0 0 0.125777 0 0 0 0 0.178833 0 0 0 1 0" />
                    <feBlend in2="shape" mode="normal" result="effect2_innerShadow_1_7993" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feOffset dy="-0.463716" />
                    <feGaussianBlur stdDeviation="0.231858" />
                    <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.119503 0 0 0 0 0.086743 0 0 0 0 0.123333 0 0 0 1 0" />
                    <feBlend in2="effect2_innerShadow_1_7993" mode="normal" result="effect3_innerShadow_1_7993" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feMorphology in="SourceAlpha" operator="dilate" radius="4.73089" result="effect4_innerShadow_1_7993" />
                    <feOffset dx="1.64553" dy="-1.60976" />
                    <feGaussianBlur stdDeviation="1.85122" />
                    <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.462111 0 0 0 0 0.203767 0 0 0 0 0.504167 0 0 0 0.35 0" />
                    <feBlend in2="effect3_innerShadow_1_7993" mode="normal" result="effect4_innerShadow_1_7993" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feMorphology in="SourceAlpha" operator="dilate" radius="4.73089" result="effect5_innerShadow_1_7993" />
                    <feOffset dx="1.64553" dy="-1.60976" />
                    <feGaussianBlur stdDeviation="1.85122" />
                    <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.462111 0 0 0 0 0.203767 0 0 0 0 0.504167 0 0 0 0.35 0" />
                    <feBlend in2="effect4_innerShadow_1_7993" mode="normal" result="effect5_innerShadow_1_7993" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="overflow-clip relative shrink-0 size-[44px]" data-name="Smiling Face with Heart-Eyes">
        <div className="absolute left-0 size-[44px] top-0" data-name="Face">
          <div className="absolute inset-0 pointer-events-none rounded-bl-[22px] rounded-br-[21.285px] rounded-tl-[20.569px] rounded-tr-[21.285px]" data-name="Face">
            <div aria-hidden="true" className="absolute inset-0 rounded-bl-[22px] rounded-br-[21.285px] rounded-tl-[20.569px] rounded-tr-[21.285px]" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 44 44\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(0.25041 4.1138 -4.1138 0.25041 19.496 2.8618)\\'><stop stop-color=\\'rgba(255,187,12,1)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(255,201,7,1)\\' offset=\\'1\\'/></radialGradient></defs></svg>')" }} />
            <div className="absolute inset-0 rounded-[inherit] shadow-[inset_-1.967px_2.862px_5.545px_0px_rgba(255,255,255,0.59),inset_0px_-3.22px_5.545px_0px_rgba(241,57,244,0.44),inset_3.756px_2.325px_8.585px_8px_rgba(174,17,200,0.14)]" />
          </div>
        </div>
        <div className="absolute h-[13.146px] left-[8.76px] top-[24.59px] w-[26.293px]" data-name="Smiling mouth">
          <div className="absolute flex inset-0 items-center justify-center" style={{ containerType: "size" }}>
            <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
              <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[2.215px_0px] mask-size-[142.887px_73.5px] relative size-full" style={{ maskImage: `url('${imgEllipse44}')` }}>
                <div className="absolute inset-[0_1.51%_0_1.29%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.5571 13.1463">
                    <g filter="url(#filter0_i_1_4534)" id="Ellipse 44">
                      <path d={svgPaths.p1a46bc00} fill="url(#paint0_linear_1_4534)" />
                    </g>
                    <defs>
                      <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="13.8618" id="filter0_i_1_4534" width="25.5571" x="0" y="0">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                        <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                        <feOffset dy="0.715447" />
                        <feGaussianBlur stdDeviation="1.43089" />
                        <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                        <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_4534" />
                      </filter>
                      <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_4534" x1="12.807" x2="20.8558" y1="0" y2="16.9919">
                        <stop stopColor="#3A2EC0" />
                        <stop offset="1" stopColor="#FF20C1" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute inset-[-12.93%_-3.4%_80.27%_-7.48%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[13.215px_9.5px] mask-size-[142.887px_73.5px]" style={{ maskImage: `url('${imgEllipse44}')` }}>
            <div className="absolute inset-[0_3.68%_0_7.74%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.8248 4.29268">
                <g filter="url(#filter0_i_1_4575)" id="Rectangle 78">
                  <path d={svgPaths.p1266bb00} fill="var(--fill-0, white)" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="4.82927" id="filter0_i_1_4575" width="25.8248" x="0" y="-0.536585">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feOffset dy="-0.536585" />
                    <feGaussianBlur stdDeviation="1.43089" />
                    <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.47 0" />
                    <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_4575" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
          <div className="absolute inset-[49.66%_30.61%_-12.24%_29.93%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-41.785px_-36.5px] mask-size-[142.887px_73.5px]" style={{ maskImage: `url('${imgEllipse44}')` }}>
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.374 8.22764">
              <g filter="url(#filter0_iii_1_4486)" id="Ellipse 43">
                <ellipse cx="5.18699" cy="4.11382" fill="url(#paint0_radial_1_4486)" rx="5.18699" ry="4.11382" />
              </g>
              <defs>
                <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="10.7317" id="filter0_iii_1_4486" width="10.9106" x="-0.536585" y="-1.78862">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                  <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                  <feOffset dy="0.715447" />
                  <feGaussianBlur stdDeviation="0.894309" />
                  <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                  <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                  <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_4486" />
                  <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                  <feOffset dx="-0.536585" dy="0.715447" />
                  <feGaussianBlur stdDeviation="0.357724" />
                  <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                  <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.29 0" />
                  <feBlend in2="effect1_innerShadow_1_4486" mode="normal" result="effect2_innerShadow_1_4486" />
                  <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                  <feOffset dy="-1.78862" />
                  <feGaussianBlur stdDeviation="0.894309" />
                  <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                  <feColorMatrix type="matrix" values="0 0 0 0 0.828932 0 0 0 0 0.0596354 0 0 0 0 0.954167 0 0 0 0.6 0" />
                  <feBlend in2="effect2_innerShadow_1_4486" mode="normal" result="effect3_innerShadow_1_4486" />
                </filter>
                <radialGradient cx="0" cy="0" gradientTransform="matrix(0.126512 7.12393 -8.98235 0.100337 5.06048 1.10371)" gradientUnits="userSpaceOnUse" id="paint0_radial_1_4486" r="1">
                  <stop stopColor="#FC4141" />
                  <stop offset="1" stopColor="#FF0F0F" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </div>
        <div className="absolute drop-shadow-[0px_1.789px_1.789px_rgba(208,44,123,0.52)] h-[17.528px] left-[1.43px] top-[4.47px] w-[41.317px]" data-name="Hearts eyes">
          <div className="absolute inset-[0_52.81%_0_0]" data-name="heart">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.4959 17.5285">
              <g filter="url(#filter0_ii_1_7895)" id="Vector">
                <path d={svgPaths.p1584f880} fill="var(--fill-0, #FA043F)" />
              </g>
              <defs>
                <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="20.748" id="filter0_ii_1_7895" width="20.3902" x="-0.536585" y="-1.78862">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                  <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                  <feOffset dx="0.357724" dy="-1.78862" />
                  <feGaussianBlur stdDeviation="2.05691" />
                  <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                  <feColorMatrix type="matrix" values="0 0 0 0 0.796575 0 0 0 0 0.16125 0 0 0 0 0.9 0 0 0 0.6 0" />
                  <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_7895" />
                  <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                  <feOffset dx="-0.536585" dy="1.43089" />
                  <feGaussianBlur stdDeviation="1.07317" />
                  <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                  <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.6 0" />
                  <feBlend in2="effect1_innerShadow_1_7895" mode="normal" result="effect2_innerShadow_1_7895" />
                </filter>
              </defs>
            </svg>
            <div className="absolute flex inset-[16.33%_-0.24%_7.3%_44.04%] items-center justify-center" style={{ containerType: "size" }}>
              <div className="flex-none h-[hypot(-59.6116cqw,79.7879cqh)] rotate-[31.44deg] w-[hypot(40.3884cqw,20.2121cqh)]">
                <div className="relative size-full">
                  <div className="absolute inset-[-45.71%_-110.34%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6341 23.9675">
                      <g filter="url(#filter0_f_1_4502)" id="Ellipse 51">
                        <ellipse cx="8.31707" cy="11.9837" fill="var(--fill-0, white)" fillOpacity="0.81" rx="2.5935" ry="6.26016" />
                      </g>
                      <defs>
                        <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="23.9675" id="filter0_f_1_4502" width="16.6341" x="0" y="0">
                          <feFlood floodOpacity="0" result="BackgroundImageFix" />
                          <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                          <feGaussianBlur result="effect1_foregroundBlur_1_4502" stdDeviation="2.86179" />
                        </filter>
                      </defs>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute inset-[0_0_0_52.81%]" data-name="heart">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.4959 17.5285">
              <g filter="url(#filter0_ii_1_7895)" id="Vector">
                <path d={svgPaths.p1584f880} fill="var(--fill-0, #FA043F)" />
              </g>
              <defs>
                <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="20.748" id="filter0_ii_1_7895" width="20.3902" x="-0.536585" y="-1.78862">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                  <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                  <feOffset dx="0.357724" dy="-1.78862" />
                  <feGaussianBlur stdDeviation="2.05691" />
                  <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                  <feColorMatrix type="matrix" values="0 0 0 0 0.796575 0 0 0 0 0.16125 0 0 0 0 0.9 0 0 0 0.6 0" />
                  <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_7895" />
                  <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                  <feOffset dx="-0.536585" dy="1.43089" />
                  <feGaussianBlur stdDeviation="1.07317" />
                  <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                  <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.6 0" />
                  <feBlend in2="effect1_innerShadow_1_7895" mode="normal" result="effect2_innerShadow_1_7895" />
                </filter>
              </defs>
            </svg>
            <div className="absolute flex inset-[16.33%_-0.24%_7.3%_44.04%] items-center justify-center" style={{ containerType: "size" }}>
              <div className="flex-none h-[hypot(-59.6116cqw,79.7879cqh)] rotate-[31.44deg] w-[hypot(40.3884cqw,20.2121cqh)]">
                <div className="relative size-full">
                  <div className="absolute inset-[-45.71%_-110.34%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6341 23.9675">
                      <g filter="url(#filter0_f_1_4502)" id="Ellipse 51">
                        <ellipse cx="8.31707" cy="11.9837" fill="var(--fill-0, white)" fillOpacity="0.81" rx="2.5935" ry="6.26016" />
                      </g>
                      <defs>
                        <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="23.9675" id="filter0_f_1_4502" width="16.6341" x="0" y="0">
                          <feFlood floodOpacity="0" result="BackgroundImageFix" />
                          <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                          <feGaussianBlur result="effect1_foregroundBlur_1_4502" stdDeviation="2.86179" />
                        </filter>
                      </defs>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);

}

function Frame28() {
  return (
    <div className="absolute bg-[#222630] content-stretch drop-shadow-[0px_64px_32px_rgba(15,15,15,0.1)] flex flex-col gap-[24px] items-center left-[1140px] p-[40px] rounded-[12px] top-[151px]">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[18px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        How was your experience?
      </p>
      <Frame36 />
    </div>);

}

function Img4() {
  return (
    <div className="absolute contents left-[995px] top-[151px]" data-name="IMG">
      <div className="absolute bg-[image:var(--gradient-mint-lavender)] h-[440px] left-[1236px] opacity-20 rounded-[20px] top-[237px] w-[421px]" />
      <Frame19 />
      <Frame25 />
      <Frame28 />
      <div className="absolute flex h-[93.963px] items-center justify-center left-[1045px] top-[293px] w-[76.302px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" }}>
        <div className="flex-none rotate-[-54.15deg]">
          <div className="h-[21.691px] relative w-[100.255px]">
            <div className="absolute inset-[-4.61%_-1%_-7.88%_-0.68%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 101.933 24.4007">
                <path d={svgPaths.p15c0d080} fill="var(--stroke-0, white)" id="Arrow 1" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>);

}

export function About() {
  return (
    <div className="relative top-0 left-0 h-[872px] w-[1920px] max-w-full overflow-clip bg-[#18191d]" data-name="ABOUT">
      <Content3 />
      <Img4 />
    </div>);

}

function Graphic2() {
  return (
    <div className="absolute contents left-[380px] top-[211px]" data-name="Graphic">
      <div className="absolute flex inset-[19.54%_19.79%_72.04%_75.26%] items-center justify-center" style={{ containerType: "size" }}>
        <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
          <div className="relative size-full" data-name="IMG">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg8} />
          </div>
        </div>
      </div>
      <div className="absolute h-[95px] left-[380px] top-[445px] w-[91px]" data-name="IMG">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImg8} />
      </div>
    </div>);

}

function Img5() {
  return (
    <div className="absolute contents left-[380px] top-[211px]" data-name="IMG">
      <div className="absolute h-[656px] left-[400px] top-[424px] w-[1120px]" data-name="IMG">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-full left-[0.85%] max-w-none top-0 w-[98.3%]" src={imgImg6} />
        </div>
      </div>
      <Graphic2 />
    </div>);

}

function Text3() {
  return (
    <div className="content-stretch flex flex-col gap-10 items-center relative shrink-0 text-center" data-name="Text">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[1.25] relative shrink-0 text-[64px] text-white tracking-[-1.28px] whitespace-nowrap w-max max-w-none text-center mx-auto m-0 block" style={{ fontVariationSettings: "'opsz' 14" }}>{`Learn, mirror & profit easily`}</p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[32px] relative shrink-0 text-[#b1b5c3] text-[20px] tracking-[-0.2px] w-[533px] max-w-full text-center mx-auto m-0 block" style={{ fontVariationSettings: "'opsz' 14" }}>
        Millionaire Cap is the easiest place to copy top MT5 traders. Sign up and get started today.
      </p>
    </div>);

}

function Button6() {
  return (
    <div className="bg-[image:var(--gradient-mint-lavender)] content-stretch flex items-center justify-center px-[24px] py-[16px] relative rounded-[90px] shrink-0 w-[185px]" data-name="Button">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[16px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Start trading
      </p>
    </div>);

}

function Content4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-14 items-center left-1/2 top-[96px] z-10 w-full max-w-[1920px] -translate-x-1/2 px-4 text-center" data-name="Content">
      <Text3 />
      <Button6 />
    </div>);

}

export function Slider() {
  return (
    <div className="relative top-0 left-0 h-[1080px] w-[1920px] max-w-full overflow-clip" data-name="SLIDER">
      <div className="absolute bg-[#141416] h-[1080px] left-0 top-0 w-[1920px]" data-name="Background" />
      <Img5 />
      <Content4 />
    </div>);

}

function Group14() {
  return (
    <div className="absolute inset-[21.5%_0]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.99999 4.56022">
        <g id="Group">
          <path d={svgPaths.p1be8e700} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>);

}

function Group13() {
  return (
    <div className="absolute contents inset-[21.5%_0]" data-name="Group">
      <Group14 />
    </div>);

}

function Frame() {
  return (
    <div className="absolute left-[1679px] overflow-clip size-[8px] top-[21px]" data-name="Frame">
      <Group13 />
    </div>);

}

function Language() {
  return (
    <div className="absolute contents left-[1615px] top-[17px]" data-name="Language">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[1615px] text-[16px] text-white top-[17px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        EN/USD
      </p>
      <Frame />
    </div>);

}

function Group16() {
  return (
    <div className="absolute inset-[21.5%_0]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.99999 4.56022">
        <g id="Group">
          <path d={svgPaths.p1be8e700} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>);

}

function Group15() {
  return (
    <div className="absolute contents inset-[21.5%_0]" data-name="Group">
      <Group16 />
    </div>);

}

function Frame1() {
  return (
    <div className="absolute left-[1579px] overflow-clip size-[8px] top-[21px]" data-name="Frame">
      <Group15 />
    </div>);

}

function OrdersTrades() {
  return (
    <div className="absolute contents left-[1448px] top-[17px]" data-name="Orders & Trades">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[1448px] text-[16px] text-white top-[17px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>{`Orders & Trades`}</p>
      <Frame1 />
    </div>);

}

function Group18() {
  return (
    <div className="absolute inset-[21.5%_0]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.99999 4.56022">
        <g id="Group">
          <path d={svgPaths.p1be8e700} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>);

}

function Group17() {
  return (
    <div className="absolute contents inset-[21.5%_0]" data-name="Group">
      <Group18 />
    </div>);

}

function Frame2() {
  return (
    <div className="absolute left-[1412px] overflow-clip size-[8px] top-[21px]" data-name="Frame">
      <Group17 />
    </div>);

}

function Assets() {
  return (
    <div className="absolute contents left-[1355px] top-[17px]" data-name="Assets">
      <p className="absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] left-[1355px] text-[16px] text-white top-[17px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Assets
      </p>
      <Frame2 />
    </div>);

}

function Frame3() {
  return (
    <div className="absolute left-[1711px] size-[16px] top-[17px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame 2">
          <path d={svgPaths.p223c3f00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
        </g>
      </svg>
    </div>);

}

function Notification() {
  return (
    <div className="absolute left-[1743px] size-[16px] top-[17px]" data-name="Notification">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Notification">
          <path d={svgPaths.p35a89880} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>);

}

function Button7() {
  return (
    <div className="absolute contents left-[1775px] top-[11px]" data-name="Button">
      <div className="absolute border border-solid border-white h-[28px] left-[1775px] rounded-[80px] top-[11px] w-[59px]" data-name="Background" />
      <p className="absolute font-['Rubik:Medium',sans-serif] font-medium leading-[normal] left-[1787px] text-[12px] text-white top-[18px] whitespace-nowrap">Account</p>
    </div>);

}

function Img6() {
  return (
    <div className="absolute contents left-[1850px] top-[10px]" data-name="IMG">
      <div className="absolute left-[1850px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_1px] mask-size-[30px_30px] size-[31px] top-[9px]" style={{ maskImage: `url('${imgImg9}')` }} data-name="IMG">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[140.32%] left-[-32.26%] max-w-none top-[-14.52%] w-[149.21%]" src={imgImg10} />
        </div>
      </div>
    </div>);

}

function Avatar() {
  return (
    <div className="absolute contents left-[1850px] top-[10px]" data-name="Avatar">
      <div className="absolute left-[1850px] size-[30px] top-[10px]" data-name="Background">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <g id="Background" />
        </svg>
      </div>
      <Img6 />
    </div>);

}

function User() {
  return (
    <div className="absolute contents left-[1355px] top-[10px]" data-name="User">
      <div className="absolute flex h-[19px] items-center justify-center left-[1703px] top-[16px] w-0" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" }}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[19px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 1">
                <line id="Line 4" stroke="var(--stroke-0, #23262F)" x2="19" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[19px] items-center justify-center left-[1735px] top-[16px] w-0" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" }}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[19px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 1">
                <line id="Line 4" stroke="var(--stroke-0, #23262F)" x2="19" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Language />
      <OrdersTrades />
      <Assets />
      <Frame3 />
      <Notification />
      <Button7 />
      <Avatar />
    </div>);

}

function Group20() {
  return (
    <div className="absolute inset-[21.5%_0]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.99999 4.56022">
        <g id="Group">
          <path d={svgPaths.p1be8e700} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>);

}

function Group19() {
  return (
    <div className="absolute contents inset-[21.5%_0]" data-name="Group">
      <Group20 />
    </div>);

}

function Frame4() {
  return (
    <div className="overflow-clip relative shrink-0 size-[8px]" data-name="Frame">
      <Group19 />
    </div>);

}

function Homepage() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Homepage">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Homepage
      </p>
      <Frame4 />
    </div>);

}

function Deviratives() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Strategies">
      <p className="col-1 font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] ml-0 mt-0 relative row-1 text-[16px] text-center text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Strategies
      </p>
    </div>);

}

function Group21() {
  return (
    <div className="absolute inset-[0_10.39%_0_10.4%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.92113 9.99997">
        <g id="Group">
          <path d={svgPaths.p316dd1f0} fill="var(--fill-0, #3772FF)" id="Vector" />
        </g>
      </svg>
    </div>);

}

function Frame5() {
  return (
    <div className="col-1 ml-[70px] mt-[3px] overflow-clip relative row-1 size-[10px]" data-name="Frame">
      <Group21 />
    </div>);

}

function Bitusdt() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="EURUSD">
      <p className="col-1 font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] ml-0 mt-0 relative row-1 text-[16px] text-center text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        EURUSD
      </p>
      <Frame5 />
    </div>);

}

function Group23() {
  return (
    <div className="absolute inset-[21.5%_0]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.99999 4.56022">
        <g id="Group">
          <path d={svgPaths.p1be8e700} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>);

}

function Group22() {
  return (
    <div className="absolute contents inset-[21.5%_0]" data-name="Group">
      <Group23 />
    </div>);

}

function Frame6() {
  return (
    <div className="overflow-clip relative shrink-0 size-[8px]" data-name="Frame">
      <Group22 />
    </div>);

}

function More() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="More">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Pages
      </p>
      <Frame6 />
    </div>);

}

function Menu1() {
  return (
    <div className="absolute content-stretch flex gap-[32px] items-center left-[220px] top-[17px]" data-name="Menu">
      <Homepage />
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[16px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Markets
      </p>
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Copy Trade
      </p>
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Master Traders
      </p>
      <Deviratives />
      <Bitusdt />
      <More />
    </div>);

}

function Group25() {
  return (
    <div className="absolute inset-[21.5%_0]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.99999 4.56022">
        <g id="Group">
          <path d={svgPaths.p1be8e700} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>);

}

function Group24() {
  return (
    <div className="absolute contents inset-[21.5%_0]" data-name="Group">
      <Group25 />
    </div>);

}

function Frame7() {
  return (
    <div className="overflow-clip relative shrink-0 size-[8px]" data-name="Frame">
      <Group24 />
    </div>);

}

function Homepage1() {
  return (
    <div className="absolute bg-[image:var(--gradient-mint-lavender)] content-stretch flex gap-[4px] items-center justify-center left-[204px] px-[16px] py-[17px] top-0" data-name="Homepage">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[16px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Homepage
      </p>
      <Frame7 />
    </div>);

}

function MenuHover() {
  return (
    <div className="absolute contents left-[204px] top-0" data-name="Menu Hover">
      <Homepage1 />
    </div>);

}

function Menu() {
  return (
    <div className="absolute contents left-[204px] top-0" data-name="Menu">
      <Menu1 />
      <MenuHover />
    </div>);

}

function Group26() {
  return (
    <div className="absolute inset-[6.52%_2.17%]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.6087 27.8255">
        <g id="Group 1">
          <path d={svgPaths.p1fe73000} fill="var(--fill-0, #3772FF)" id="Vector" />
          <path d={svgPaths.p2ef92180} fill="var(--fill-0, #3772FF)" id="Vector_2" />
          <path d={svgPaths.p3b02d9f0} fill="var(--fill-0, #3772FF)" id="Vector_3" />
          <path d={svgPaths.p376b1d00} fill="var(--fill-0, #3772FF)" id="Vector_4" />
          <path d={svgPaths.p136a7a30} fill="var(--fill-0, #3772FF)" id="Vector_5" />
          <path d={svgPaths.p2fb82500} fill="var(--fill-0, #3772FF)" id="Vector_6" />
        </g>
      </svg>
    </div>);

}

function Frame8() {
  return (
    <div className="absolute inset-[18%_96.25%_18%_2.08%] overflow-clip" data-name="Frame">
      <Group26 />
    </div>);

}

function Logo2() {
  return (
    <div className="absolute contents inset-[18%_91.61%_18%_2.08%]" data-name="Logo">
      <p className="absolute capitalize font-['DM_Sans:Bold',sans-serif] font-bold inset-[20%_91.61%_20%_4.17%] leading-[30px] text-[24px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        MillionaireCap
      </p>
      <Frame8 />
    </div>);

}

function FooterBackgroundWordmark() {
  return (
    <div
      className="pointer-events-none absolute top-0 right-0 left-0 z-[2] flex h-[400px] w-full max-w-full items-center justify-center overflow-hidden px-0"
      aria-hidden
      data-name="Footer wordmark">
      
      <svg
        className="w-full max-w-none"
        viewBox="0 0 1920 228"
        preserveAspectRatio="xMidYMid meet"
        style={{ height: "clamp(108px, 14vw, 228px)" }}>
        
        <text
          x="960"
          y="158"
          dominantBaseline="central"
          fill="rgba(148, 156, 210, 0.07)"
          fontFamily="'Bebas Neue', Impact, system-ui, sans-serif"
          fontSize="196"
          fontWeight="400"
          style={{
            letterSpacing: "-0.02em",
            textRendering: "geometricPrecision"
          }}
          textAnchor="middle"
          textLength="1920"
          lengthAdjust="spacingAndGlyphs">
          
          MILLIONAIRECAP
        </text>
      </svg>
    </div>);

}

function FooterBottomBar() {
  return (
    <div
      className="absolute bottom-0 left-0 z-10 flex h-[64px] w-[1920px] max-w-full items-center justify-between bg-[#1a1e26] px-[255px]"
      data-name="Footer bottom bar">
      
      <p
        className="font-['DM_Sans:Regular',sans-serif] text-[13px] leading-5 text-[#999999]"
        style={{ fontVariationSettings: "'opsz' 14" }}>
        
        Copyright © 2022 Free For All Of The World People
      </p>
      <div className="flex items-center gap-7 text-white">
        <a className="opacity-90 transition-opacity hover:opacity-100" href="#" aria-label="Facebook">
          <Facebook className="size-5" strokeWidth={1.5} />
        </a>
        <a className="opacity-90 transition-opacity hover:opacity-100" href="#" aria-label="Twitter">
          <Twitter className="size-5" strokeWidth={1.5} />
        </a>
        <a className="opacity-90 transition-opacity hover:opacity-100" href="#" aria-label="Instagram">
          <Instagram className="size-5" strokeWidth={1.5} />
        </a>
        <a className="opacity-90 transition-opacity hover:opacity-100" href="#" aria-label="LinkedIn">
          <Linkedin className="size-5" strokeWidth={1.5} />
        </a>
      </div>
    </div>);

}

export function FigmaFooterSection() {
  return (
    <div className="relative top-0 left-0 h-[464px] w-[1920px] max-w-full overflow-clip" data-name="FOOTER V2 / DARK">
      <div className="absolute top-0 left-0 z-0 h-[400px] w-[1920px] bg-[#141416]" data-name="Background" />
      <FooterBackgroundWordmark />
      <FooterBottomBar />
      <FooterMainContent />
    </div>);

}

/** Full static export including Figma header — prefer {@link FigmaFooterSection} + other sections with project Header. */
export default function Component06Homepage3Dark() {
  return (
    <div className="relative min-h-screen bg-[#141416]" data-name="06. Homepage 3 Dark">
      <Slider />
      <About />
      <TradingStep />
      <Numbers />
      <Testimonials />
      <JoinUs />
      <LearnEarn />
      <FigmaFooterSection />
      <div className="absolute h-[50px] left-0 overflow-clip top-0 w-[1920px]" data-name="HEADER / DARK">
        <div className="absolute bg-[#141416] h-[50px] left-0 top-0 w-[1920px]" data-name="Background" />
        <div className="absolute bg-[#23262f] h-px left-0 top-[49px] w-[1920px]" data-name="Background" />
        <User />
        <Menu />
        <Logo2 />
      </div>
    </div>);

}