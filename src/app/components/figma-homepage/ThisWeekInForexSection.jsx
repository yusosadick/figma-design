import { motion } from "framer-motion";
import { FadeInReveal } from "../ui/fade-in-reveal";
import { Bell, Lock } from "lucide-react";
import { useState } from "react";
import { SubscribeModal } from "./SubscribeModal";

















const events = [
{
  id: "1",
  day: "Monday — May 11",
  time: "10:30am",
  currency: "GBP",
  impact: "medium",
  event: "UK GDP m/m",
  actual: "0.2%",
  forecast: "0.1%",
  previous: "0.0%",
  unit: "%",
  status: "past"
},
{
  id: "2",
  day: "Monday — May 11",
  time: "2:00pm",
  currency: "USD",
  impact: "high",
  event: "FOMC Member Speaks",
  actual: null,
  forecast: "-",
  previous: "-",
  status: "past"
},
{
  id: "3",
  day: "Tuesday — May 12",
  time: "4:30am",
  currency: "AUD",
  impact: "medium",
  event: "Retail Sales m/m",
  actual: "0.4%",
  forecast: "0.3%",
  previous: "0.2%",
  unit: "%",
  status: "past"
},
{
  id: "4",
  day: "Tuesday — May 12",
  time: "8:30am",
  currency: "CHF",
  impact: "high",
  event: "SNB Chairman Speaks",
  actual: null,
  forecast: "-",
  previous: "-",
  status: "today"
},
{
  id: "5",
  day: "Tuesday — May 12",
  time: "1:30pm",
  currency: "USD",
  impact: "high",
  event: "CPI y/y",
  actual: null,
  forecast: "3.4%",
  previous: "3.5%",
  unit: "%",
  status: "upcoming"
},
{
  id: "6",
  day: "Tuesday — May 12",
  time: "3:00pm",
  currency: "CAD",
  impact: "medium",
  event: "BOC Rate Statement",
  actual: null,
  forecast: "-",
  previous: "-",
  status: "today"
},
{
  id: "7",
  day: "Wednesday — May 13",
  time: "3:00am",
  currency: "NZD",
  impact: "low",
  event: "GDT Price Index",
  actual: null,
  forecast: "1.2%",
  previous: "0.8%",
  unit: "%",
  status: "upcoming"
},
{
  id: "8",
  day: "Wednesday — May 13",
  time: "9:15am",
  currency: "EUR",
  impact: "high",
  event: "ECB Rate Decision",
  actual: null,
  forecast: "4.25%",
  previous: "4.50%",
  unit: "%",
  status: "upcoming"
},
{
  id: "9",
  day: "Wednesday — May 13",
  time: "1:30pm",
  currency: "USD",
  impact: "high",
  event: "Non-Farm Employment Change",
  actual: null,
  forecast: "185K",
  previous: "206K",
  unit: "K",
  status: "upcoming"
}];


function FlagChip({ code }) {
  switch (code) {
    case "USD":
      return (
        <svg viewBox="0 0 20 20" className="size-5 shrink-0">
          <clipPath id="usd-clip"><circle cx="10" cy="10" r="10" /></clipPath>
          <g clipPath="url(#usd-clip)">
            <rect width="20" height="20" fill="#fff" />
            <rect width="20" height="2" y="2" fill="#B22234" />
            <rect width="20" height="2" y="6" fill="#B22234" />
            <rect width="20" height="2" y="10" fill="#B22234" />
            <rect width="20" height="2" y="14" fill="#B22234" />
            <rect width="20" height="2" y="18" fill="#B22234" />
            <rect width="10" height="11" fill="#3C3B6E" />
          </g>
        </svg>);

    case "EUR":
      return (
        <svg viewBox="0 0 20 20" className="size-5 shrink-0">
          <clipPath id="eur-clip"><circle cx="10" cy="10" r="10" /></clipPath>
          <g clipPath="url(#eur-clip)">
            <rect width="20" height="20" fill="#032b7a" />
            <circle cx="10" cy="10" r="6" fill="none" stroke="#ffcc00" strokeWidth="1.5" strokeDasharray="2 3" />
          </g>
        </svg>);

    case "GBP":
      return (
        <svg viewBox="0 0 20 20" className="size-5 shrink-0">
          <clipPath id="gbp-clip"><circle cx="10" cy="10" r="10" /></clipPath>
          <g clipPath="url(#gbp-clip)">
            <rect width="20" height="20" fill="#012169" />
            <path d="M0,0 L20,20 M20,0 L0,20" stroke="#fff" strokeWidth="2.5" />
            <path d="M0,0 L20,20 M20,0 L0,20" stroke="#C8102E" strokeWidth="1" />
            <path d="M10,0 L10,20 M0,10 L20,10" stroke="#fff" strokeWidth="6" />
            <path d="M10,0 L10,20 M0,10 L20,10" stroke="#C8102E" strokeWidth="4" />
          </g>
        </svg>);

    case "JPY":
      return (
        <svg viewBox="0 0 20 20" className="size-5 shrink-0">
          <clipPath id="jpy-clip"><circle cx="10" cy="10" r="10" /></clipPath>
          <g clipPath="url(#jpy-clip)">
            <rect width="20" height="20" fill="#fff" />
            <circle cx="10" cy="10" r="6" fill="#bc002d" />
          </g>
        </svg>);

    case "AUD":
      return (
        <svg viewBox="0 0 20 20" className="size-5 shrink-0">
          <clipPath id="aud-clip"><circle cx="10" cy="10" r="10" /></clipPath>
          <g clipPath="url(#aud-clip)">
            <rect width="20" height="20" fill="#012169" />
            <path d="M0,0 L10,10 M10,0 L0,10" stroke="#fff" strokeWidth="1.5" />
            <path d="M0,0 L10,10 M10,0 L0,10" stroke="#E4002B" strokeWidth="0.5" />
            <path d="M5,0 L5,10 M0,5 L10,5" stroke="#fff" strokeWidth="3" />
            <path d="M5,0 L5,10 M0,5 L10,5" stroke="#E4002B" strokeWidth="2" />
            <circle cx="5" cy="15" r="2" fill="#fff" />
            <circle cx="15" cy="8" r="1" fill="#fff" />
            <circle cx="13" cy="12" r="1" fill="#fff" />
            <circle cx="17" cy="13" r="1" fill="#fff" />
            <circle cx="15" cy="16" r="1" fill="#fff" />
          </g>
        </svg>);

    case "CAD":
      return (
        <svg viewBox="0 0 20 20" className="size-5 shrink-0">
          <clipPath id="cad-clip"><circle cx="10" cy="10" r="10" /></clipPath>
          <g clipPath="url(#cad-clip)">
            <rect width="20" height="20" fill="#d52b1e" />
            <rect width="10" height="20" x="5" fill="#fff" />
            <path d="M10,4 L12,8 L15,8 L13,11 L14,15 L10,13 L6,15 L7,11 L5,8 L8,8 Z" fill="#d52b1e" />
          </g>
        </svg>);

    case "CHF":
      return (
        <svg viewBox="0 0 20 20" className="size-5 shrink-0">
          <clipPath id="chf-clip"><circle cx="10" cy="10" r="10" /></clipPath>
          <g clipPath="url(#chf-clip)">
            <rect width="20" height="20" fill="#FF0000" />
            <rect width="4" height="12" x="8" y="4" fill="#fff" />
            <rect width="12" height="4" x="4" y="8" fill="#fff" />
          </g>
        </svg>);

    case "NZD":
      return (
        <svg viewBox="0 0 20 20" className="size-5 shrink-0">
          <clipPath id="nzd-clip"><circle cx="10" cy="10" r="10" /></clipPath>
          <g clipPath="url(#nzd-clip)">
            <rect width="20" height="20" fill="#012169" />
            <path d="M0,0 L10,10 M10,0 L0,10" stroke="#fff" strokeWidth="1.5" />
            <path d="M0,0 L10,10 M10,0 L0,10" stroke="#CC142B" strokeWidth="0.5" />
            <path d="M5,0 L5,10 M0,5 L10,5" stroke="#fff" strokeWidth="3" />
            <path d="M5,0 L5,10 M0,5 L10,5" stroke="#CC142B" strokeWidth="2" />
            <circle cx="15" cy="6" r="1" fill="#CC142B" stroke="#fff" strokeWidth="0.5" />
            <circle cx="13" cy="10" r="1" fill="#CC142B" stroke="#fff" strokeWidth="0.5" />
            <circle cx="17" cy="11" r="1" fill="#CC142B" stroke="#fff" strokeWidth="0.5" />
            <circle cx="15" cy="15" r="1.2" fill="#CC142B" stroke="#fff" strokeWidth="0.5" />
          </g>
        </svg>);

  }
}

function ImpactDot({ level }) {
  const colors = {
    high: "bg-[#ef4444]",
    medium: "bg-[#f97316]",
    low: "bg-[#facc15]"
  };
  return <div className={`size-2 shrink-0 rounded-full ${colors[level]}`} />;
}

function DeltaBadge({ actual, forecast, unit = "" }) {
  const a = parseFloat(actual.replace(/[^0-9.-]+/g, ""));
  const f = parseFloat(forecast.replace(/[^0-9.-]+/g, ""));

  if (isNaN(a) || isNaN(f)) return null;

  const diff = a - f;
  if (Math.abs(diff) < 0.001) return null;

  const isBeat = diff > 0;
  const colorClass = isBeat ? "bg-[#22c55e]/10 text-[#22c55e]" : "bg-[#ef4444]/10 text-[#ef4444]";
  const sign = isBeat ? "+" : "";
  const formattedDiff = diff.toFixed(1) + unit;

  return (
    <span className={`ml-2 rounded-md px-1.5 py-0.5 font-['JetBrains_Mono'] text-[10px] ${colorClass}`}>
      {sign}{formattedDiff}
    </span>);

}

function PulseLine() {
  return (
    <motion.div
      className="absolute left-0 top-0 h-full w-[2px] bg-[#43f8d3]"
      animate={{ opacity: [1, 0.35, 1] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />);


}

function EventBell({
  userTier,
  isSubscribed,
  onClick




}) {
  const isLoggedOut = userTier === "logged_out";
  const isFree = userTier === "free";
  const isPaid = userTier === "basic" || userTier === "pro" || userTier === "premium";

  if (isLoggedOut) {
    return (
      <button
        className="group relative flex size-8 items-center justify-center rounded-full text-[#6b7080] transition-colors hover:bg-white/5"
        title="Sign up to track events">
        
        <Bell className="size-4" />
      </button>);

  }

  if (isFree) {
    return (
      <button
        className="group relative flex size-8 items-center justify-center rounded-full text-[#6b7080] transition-colors hover:bg-white/5"
        title="Upgrade to track events">
        
        <Bell className="size-4" />
        <div className="absolute bottom-1 right-1 flex size-3 items-center justify-center rounded-full bg-[#18191d]">
          <Lock className="size-2 text-[#8b8f99]" />
        </div>
      </button>);

  }

  if (isPaid && !isSubscribed) {
    return (
      <button
        onClick={onClick}
        className="group relative flex size-8 items-center justify-center rounded-full text-[#8b8f99] transition-colors hover:bg-[#43f8d3]/10 hover:text-[#43f8d3]"
        title="Track this event">
        
        <Bell className="size-4" />
      </button>);

  }

  return (
    <button
      onClick={onClick}
      className="group relative flex size-8 items-center justify-center rounded-full text-[#43f8d3] transition-colors hover:bg-[#43f8d3]/10"
      title="Subscribed — click to manage">
      
      <div className="absolute inset-0 rounded-full bg-[#43f8d3]/20 blur-[4px]" />
      <Bell className="relative size-4 fill-[#43f8d3]" />
    </button>);

}

export function ThisWeekInForexSection() {
  // Group events by day
  const groupedEvents = events.reduce((acc, event) => {
    if (!acc[event.day]) acc[event.day] = [];
    acc[event.day].push(event);
    return acc;
  }, {});

  // Mock user state
  const [userTier] = useState("pro");
  const [subscribedEvents, setSubscribedEvents] = useState(new Set(["5"]));
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleBellClick = (event) => {
    setSelectedEvent(event);
  };

  const handleCloseModal = () => {
    setSelectedEvent(null);
  };

  return (
    <section className="relative w-full border-t border-transparent bg-[#101114]" style={{ borderImage: "var(--gradient-border-premium) 1" }}>
      <div className="mx-auto max-w-[1200px] px-4 pt-32 pb-16 sm:px-6 md:pt-40 md:pb-20 lg:pt-48 lg:px-8">
        
        {/* Header */}
        <FadeInReveal className="mb-8 flex flex-col items-start justify-between gap-4 md:mb-10 md:flex-row md:items-end">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <div className="inline-flex w-fit items-center rounded-full border border-white/5 bg-[#1F2128] px-3 py-1 text-[13px] font-medium text-[#b1b5c3]">
              This Week in Forex
            </div>
            <h2 className="font-['Inter'] text-[32px] font-semibold leading-tight text-white md:text-[40px]">
              Track the events moving the market in real time
            </h2>
          </div>
          <motion.a
            href="https://www.forexfactory.com/"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 4 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -1 }}
            transition={{ duration: 0.3 }}
            className="group relative inline-flex w-fit shrink-0 items-center gap-2 self-start overflow-hidden whitespace-nowrap rounded-full border border-[#ff7a00]/40 bg-gradient-to-r from-[#ff7a00]/15 via-[#ff7a00]/8 to-transparent px-3.5 py-1.5 shadow-[0_0_24px_-8px_rgba(255,122,0,0.6)] backdrop-blur-sm transition-colors hover:border-[#ff7a00]/60 md:self-end"
            aria-label="Economic calendar data powered by Forex Factory">
            
            {/* Animated sheen */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#ff7a00]/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            

            {/* Live data pulse */}
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e] shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
            </span>

            <span className="relative whitespace-nowrap text-[12px] font-medium text-[#b1b5c3]">Powered by</span>

            <span className="relative flex shrink-0 items-center gap-1">
              <span className="whitespace-nowrap text-[12px] font-semibold tracking-tight text-[#ff9447]">Forex Factory</span>
              {/* Verified badge */}
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-[#ff9447]"
                aria-hidden>
                
                <path
                  d="M12 2L14.39 4.42C14.79 4.83 15.36 5 15.93 5L19 5C20.1 5 21 5.9 21 7L21 10.07C21 10.64 21.17 11.21 21.58 11.61L24 14L21.58 16.39C21.17 16.79 21 17.36 21 17.93L21 21C21 22.1 20.1 23 19 23"
                  stroke="currentColor"
                  strokeWidth="0" />
                
                <path
                  d="M12 2L9.61 4.42C9.21 4.83 8.64 5 8.07 5L5 5C3.9 5 3 5.9 3 7L3 10.07C3 10.64 2.83 11.21 2.42 11.61L0 14L2.42 16.39C2.83 16.79 3 17.36 3 17.93L3 21C3 22.1 3.9 23 5 23L8.07 23C8.64 23 9.21 23.17 9.61 23.58L12 26"
                  stroke="currentColor"
                  strokeWidth="0" />
                
                <path
                  d="M12 2C13.1 2 14.16 2.45 14.93 3.22L15.78 4.07C16.16 4.45 16.67 4.66 17.2 4.66H18.4C20.05 4.66 21.4 6.01 21.4 7.66V8.86C21.4 9.39 21.61 9.9 21.99 10.28L22.84 11.13C24.39 12.68 24.39 15.18 22.84 16.73L21.99 17.58C21.61 17.96 21.4 18.47 21.4 19V20.2C21.4 21.85 20.05 23.2 18.4 23.2H17.2C16.67 23.2 16.16 23.41 15.78 23.79L14.93 24.64C13.38 26.19 10.88 26.19 9.33 24.64L8.48 23.79C8.1 23.41 7.59 23.2 7.06 23.2H5.86C4.21 23.2 2.86 21.85 2.86 20.2V19C2.86 18.47 2.65 17.96 2.27 17.58L1.42 16.73C-0.13 15.18 -0.13 12.68 1.42 11.13L2.27 10.28C2.65 9.9 2.86 9.39 2.86 8.86V7.66C2.86 6.01 4.21 4.66 5.86 4.66H7.06C7.59 4.66 8.1 4.45 8.48 4.07L9.33 3.22C10.1 2.45 11.16 2 12.13 2H12Z"
                  fill="currentColor"
                  fillOpacity="0.18" />
                
                <path
                  d="M8.5 12.5L11 15L16 9.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round" />
                
              </svg>
            </span>
          </motion.a>
        </FadeInReveal>

        {/* Desktop Table */}
        <FadeInReveal delay={0.1} className="hidden md:block">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-[#18191d]/50">
            <div className="sticky top-0 z-10 grid grid-cols-[88px_120px_56px_minmax(0,1fr)_96px_96px_96px_40px] border-b border-white/[0.06] bg-[#101114]/80 px-4 py-3 text-[11px] uppercase tracking-wider text-[#8b8f99] backdrop-blur-md">
              <div>Time</div>
              <div>Currency</div>
              <div className="text-center">Impact</div>
              <div>Event</div>
              <div className="text-right">Actual</div>
              <div className="text-right">Forecast</div>
              <div className="text-right">Previous</div>
              <div></div>
            </div>

            <div className="flex flex-col">
              {Object.entries(groupedEvents).map(([day, dayEvents]) =>
              <div key={day}>
                  <div className="bg-white/[0.02] px-4 py-2 text-[11px] uppercase tracking-[0.12em] text-[#6b7080]">
                    {day}
                  </div>
                  {dayEvents.map((event) => {
                  const isPast = event.status === "past";
                  const isToday = event.status === "today";
                  const isUpcoming = event.status === "upcoming";
                  const isNextUpcoming = isUpcoming && event.id === events.find((e) => e.status === "upcoming")?.id;
                  const isSubscribed = subscribedEvents.has(event.id);

                  return (
                    <div
                      key={event.id}
                      className={`relative grid h-[44px] grid-cols-[88px_120px_56px_minmax(0,1fr)_96px_96px_96px_40px] items-center border-b border-white/[0.04] px-4 text-[14px] transition-colors hover:bg-white/[0.015] ${
                      isPast ? "opacity-70" : ""} ${
                      isToday ? "bg-[#43f8d3]/[0.025]" : ""}`}>
                      
                        {isNextUpcoming && <PulseLine />}
                        
                        <div className="text-[#b1b5c3]">{event.time}</div>
                        <div className="flex items-center gap-2 font-medium text-white">
                          <FlagChip code={event.currency} />
                          <span>{event.currency}</span>
                        </div>
                        <div className="flex justify-center">
                          <ImpactDot level={event.impact} />
                        </div>
                        <div className="truncate font-medium text-white">{event.event}</div>
                        <div className="flex items-center justify-end font-['JetBrains_Mono'] tabular-nums text-white">
                          {event.actual || "-"}
                          {isPast && event.actual &&
                        <DeltaBadge actual={event.actual} forecast={event.forecast} unit={event.unit} />
                        }
                        </div>
                        <div className="text-right font-['JetBrains_Mono'] tabular-nums text-[#b1b5c3]">
                          {event.forecast}
                        </div>
                        <div className="text-right font-['JetBrains_Mono'] tabular-nums text-[#6b7080]">
                          {event.previous}
                        </div>
                        <div className="flex justify-end">
                          <EventBell
                          userTier={userTier}
                          isSubscribed={isSubscribed}
                          onClick={() => handleBellClick(event)} />
                        
                        </div>
                      </div>);

                })}
                </div>
              )}
            </div>
          </div>
        </FadeInReveal>

        {/* Mobile Cards */}
        <FadeInReveal delay={0.1} className="flex flex-col gap-4 md:hidden">
          {events.map((event) => {
            const isPast = event.status === "past";
            const isToday = event.status === "today";
            const isUpcoming = event.status === "upcoming";
            const isNextUpcoming = isUpcoming && event.id === events.find((e) => e.status === "upcoming")?.id;
            const isSubscribed = subscribedEvents.has(event.id);

            return (
              <article
                key={event.id}
                className={`relative flex flex-col gap-3 rounded-2xl border border-white/[0.06] p-4 transition-colors ${
                isPast ? "opacity-70 bg-[#18191d]/30" : "bg-[#18191d]/50"} ${
                isToday ? "bg-[#43f8d3]/[0.025]" : ""}`}>
                
                {isNextUpcoming && <PulseLine />}
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-[13px] text-[#b1b5c3]">{event.time}</span>
                    <div className="flex items-center gap-1.5 font-medium text-white">
                      <FlagChip code={event.currency} />
                      <span className="text-[14px]">{event.currency}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] uppercase tracking-wider text-[#6b7080]">{event.day.split("—")[0].trim()}</span>
                    <ImpactDot level={event.impact} />
                  </div>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div className="text-[15px] font-medium text-white">{event.event}</div>
                  <div className="-mt-1 -mr-1">
                    <EventBell
                      userTier={userTier}
                      isSubscribed={isSubscribed}
                      onClick={() => handleBellClick(event)} />
                    
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 border-t border-white/[0.04] pt-3">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-wider text-[#8b8f99]">Actual</span>
                    <div className="flex items-center font-['JetBrains_Mono'] text-[13px] text-white">
                      {event.actual || "-"}
                      {isPast && event.actual &&
                      <DeltaBadge actual={event.actual} forecast={event.forecast} unit={event.unit} />
                      }
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-wider text-[#8b8f99]">Forecast</span>
                    <span className="font-['JetBrains_Mono'] text-[13px] text-[#b1b5c3]">{event.forecast}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-wider text-[#8b8f99]">Previous</span>
                    <span className="font-['JetBrains_Mono'] text-[13px] text-[#6b7080]">{event.previous}</span>
                  </div>
                </div>
              </article>);

          })}
        </FadeInReveal>

        {/* Footer */}
        <FadeInReveal delay={0.2} className="mt-10 flex flex-col items-center justify-center md:mt-12">
          <button className="flex items-center justify-center gap-2 rounded-full bg-[image:var(--gradient-border-premium)] px-6 py-3 font-semibold text-white transition-transform hover:scale-105">
            See full calendar
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <p className="mt-4 text-[12px] text-[#6b7080]">Data refreshed every 15 minutes</p>
        </FadeInReveal>

        <SubscribeModal
          isOpen={!!selectedEvent}
          onClose={handleCloseModal}
          event={selectedEvent}
          userTier={userTier}
          isSubscribed={selectedEvent ? subscribedEvents.has(selectedEvent.id) : false} />
        
      </div>
    </section>);

}