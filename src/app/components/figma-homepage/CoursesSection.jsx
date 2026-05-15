
import { FadeInReveal } from "../ui/fade-in-reveal";

const dmSans = { fontVariationSettings: "'opsz' 14" };









const featuredCourse = {
  label: "best seller",
  title: "Forex Mastery: From Beginner To Funded Trader",
  description:
  "A 12-week guided roadmap covering price action, risk management, and live trade walk-throughs. Lifetime access, prop-firm prep, and a private trader Discord included.",
  rating: "4.9",
  students: "2,341 students",
  duration: "12 weeks · 84 lessons",
  price: "$499",
  originalPrice: "$799"
};

const courses = [
{
  label: "price action",
  title: "Smart Money Concepts Decoded",
  description:
  "Master liquidity sweeps, order blocks, and institutional footprints in 24 focused lessons.",
  duration: "6h · 24 lessons",
  price: "$149"
},
{
  label: "risk management",
  title: "Position Sizing & Capital Preservation",
  description:
  "The exact risk framework funded traders use to survive drawdowns and compound consistently.",
  duration: "4h · 18 lessons",
  price: "$99"
},
{
  label: "trading psychology",
  title: "Trader Mindset & Discipline Bootcamp",
  description:
  "Beat FOMO, revenge trades, and overtrading with proven mental routines from full-time traders.",
  duration: "3h · 16 lessons",
  price: "$79"
}];


/** Shared label chip — one scale for every card */
function CourseLabel({ text }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-md px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white bg-[image:var(--gradient-mint-lavender)] sm:text-xs sm:px-3.5 sm:py-1.5"
      style={dmSans}
      data-name="Label">
      
      {text}
    </span>);

}

function PlayBadge({ className = "size-12 sm:size-14" }) {
  return (
    <div
      className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0px_8px_20px_-8px_rgba(15,15,15,0.35)] ${className}`}
      aria-hidden>
      
      <svg className="ml-0.5 size-[38%] max-h-[22px]" viewBox="0 0 14 16" fill="none">
        <path d="M14 8L0 16V0L14 8Z" fill="#3772FF" />
      </svg>
    </div>);

}

/** Play icon perfectly centered in thumbnail (no translate drift vs corner badges). */
function PlayBadgeCentered() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center"
      aria-hidden>
      
      <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white shadow-[0px_8px_20px_-8px_rgba(15,15,15,0.35)] sm:size-[52px]">
        <svg className="ml-0.5 h-[38%] w-[38%] max-h-[20px] sm:max-h-[22px]" viewBox="0 0 14 16" fill="none">
          <path d="M14 8L0 16V0L14 8Z" fill="#3772FF" />
        </svg>
      </div>
    </div>);

}

function SmallCourseThumb({ duration, price }) {
  return (
    <div
      className="relative w-full shrink-0 aspect-video sm:aspect-auto sm:w-[min(280px,max(176px,46%))] md:w-[min(280px,max(188px,45%))] lg:w-[min(280px,max(196px,43%))] xl:w-[min(280px,max(208px,42%))] sm:self-stretch sm:min-h-[176px]"
      data-name="thumb-slot">
      
      {/* Inset panel fills slot height on sm+ (matches text column); card padding keeps it off the outer border */}
      <div
        className="absolute inset-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#2a2d36] via-[#23262f] to-[#16171c]"
        data-name="media container">
        
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-25"
          style={{
            backgroundImage:
            "linear-gradient(135deg, rgba(67,248,211,0.2) 0%, transparent 55%), radial-gradient(circle at 80% 20%, rgba(255,184,0,0.1), transparent 50%)"
          }} />
        
        <PlayBadgeCentered />

        <span
          className="pointer-events-none absolute left-3 top-3 z-[2] max-w-[calc(100%-5.5rem)] rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium leading-snug text-white backdrop-blur-sm sm:left-3.5 sm:top-3.5 sm:px-3 sm:py-1.5 sm:text-xs"
          style={dmSans}>
          
          {duration}
        </span>
        <span
          className="pointer-events-none absolute right-3 top-3 z-[2] rounded-full bg-[image:var(--gradient-mint-lavender)] px-2.5 py-1 text-[11px] font-bold text-white shadow-md sm:right-3.5 sm:top-3.5 sm:px-3 sm:py-1.5 sm:text-xs"
          style={dmSans}>
          
          {price}
        </span>
      </div>
    </div>);

}

function FeaturedCourseVisual() {
  return (
    <div
      className="relative aspect-[16/10] w-full min-h-[260px] overflow-hidden rounded-none bg-gradient-to-br from-[#2a2d36] via-[#23262f] to-[#15161b] sm:min-h-[320px] sm:aspect-video lg:min-h-[380px] xl:min-h-[420px]"
      data-name="media container">
      
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
          "linear-gradient(135deg, rgba(67,248,211,0.2) 0%, transparent 50%), radial-gradient(circle at 85% 15%, rgba(255,184,0,0.12), transparent 45%), radial-gradient(circle at 15% 90%, rgba(58,232,156,0.08), transparent 50%)"
        }} />
      
      <PlayBadge className="size-[3.25rem] sm:size-[4rem] lg:size-[4.5rem]" />

      <div className="pointer-events-none absolute inset-x-4 top-4 flex flex-wrap items-start justify-between gap-3 sm:inset-x-5 sm:top-5">
        <span
          className="rounded-full bg-[image:var(--gradient-mint-lavender)] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_6px_20px_-6px_var(--color-accent-glow)] sm:text-xs sm:px-4 sm:py-2"
          style={dmSans}>
          
          {featuredCourse.label}
        </span>
        <span
          className="flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm sm:text-[13px] sm:px-3.5 sm:py-2"
          style={dmSans}>
          
          <svg className="size-3.5 shrink-0 text-[#FFB800] sm:size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          <span className="whitespace-nowrap">{featuredCourse.rating} · {featuredCourse.students}</span>
        </span>
      </div>

      <div className="pointer-events-none absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5">
        <span
          className="flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm sm:text-[13px] sm:px-3.5 sm:py-2"
          style={dmSans}>
          
          <svg className="size-3.5 shrink-0 sm:size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          {featuredCourse.duration}
        </span>
        <div className="flex items-center gap-2.5 rounded-full bg-white/95 px-4 py-2 shadow-lg sm:px-5 sm:py-2.5">
          <span className="font-['DM_Sans:Bold',sans-serif] text-sm font-bold text-[#23262f] sm:text-base" style={dmSans}>
            {featuredCourse.price}
          </span>
          <span className="font-['DM_Sans:Regular',sans-serif] text-xs font-medium text-[#777e90] line-through sm:text-sm" style={dmSans}>
            {featuredCourse.originalPrice}
          </span>
        </div>
      </div>
    </div>);

}

function CompactCourseRow({ course }) {
  return (
    <article
      className="flex flex-col gap-4 rounded-2xl border border-white/[0.06] bg-[#1a1b1f]/80 p-4 transition-colors hover:border-white/[0.1] sm:flex-row sm:items-stretch sm:gap-6 sm:p-5 lg:p-6"
      data-name="Course Post">
      
      <SmallCourseThumb duration={course.duration} price={course.price} />
      <div className="flex min-w-0 flex-1 flex-col justify-start gap-2.5 sm:gap-3 sm:py-0.5">
        <CourseLabel text={course.label} />
        <h3
          className="font-['DM_Sans:Bold',sans-serif] text-[17px] font-bold leading-snug text-white sm:text-lg lg:text-xl"
          style={dmSans}>
          
          {course.title}
        </h3>
        <p
          className="line-clamp-3 font-['DM_Sans:Regular',sans-serif] text-[15px] font-normal leading-relaxed text-[#b1b5c3] sm:text-base sm:leading-relaxed"
          style={dmSans}>
          
          {course.description}
        </p>
      </div>
    </article>);

}

export function CoursesSection() {
  return (
    <section className="w-full bg-[#141416] py-12 md:py-16 lg:py-20" data-name="COURSES">
      <div className="mx-auto w-full max-w-[min(100%,1410px)] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Header */}
        <FadeInReveal yOffset={16} className="mb-10 flex flex-col gap-8 md:mb-12 md:flex-row md:items-end md:justify-between lg:mb-14 lg:gap-10">
          <div className="max-w-2xl space-y-4 md:space-y-5">
            <div
              className="inline-flex w-fit items-center rounded-full border border-white/5 bg-[#1F2128] px-3.5 py-1.5 text-[13px] font-medium text-[#b1b5c3] sm:text-sm sm:px-4 sm:py-2"
              style={dmSans}>
              
              Knowledge Base
            </div>
            <h2
              className="font-['DM_Sans:Bold',sans-serif] text-[2rem] font-bold capitalize leading-[1.12] tracking-tight text-white sm:text-[2.375rem] lg:text-[2.75rem] xl:text-[3rem] xl:tracking-[-0.02em]"
              style={dmSans}>
              
              Trade Smarter With Pro Courses
            </h2>
            <p
              className="font-['DM_Sans:Regular',sans-serif] text-[17px] font-normal leading-relaxed text-[#b1b5c3] sm:text-lg lg:max-w-xl lg:text-xl lg:leading-relaxed"
              style={dmSans}>
              
              Step-by-step forex programs taught by funded traders. Lifetime access, real strategies, real edge.
            </p>
          </div>
          <button
            type="button"
            className="inline-flex h-12 shrink-0 items-center justify-center self-start rounded-full border-2 border-[#e6e8ec] px-8 text-[15px] font-bold text-white transition-colors hover:bg-white/5 md:h-[52px] md:self-auto md:px-9 md:text-base"
            style={dmSans}
            data-name="Button">
            
            Browse all courses
          </button>
        </FadeInReveal>

        {/* Grid: stretch columns so featured + sidebar share one bottom edge */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-x-10 lg:gap-y-0 xl:gap-x-12">
          <FadeInReveal
            delay={0.08}
            className="flex min-h-0 w-full flex-col lg:col-span-7 lg:h-full lg:min-h-0">
            
            <article className="flex h-full min-h-0 flex-col overflow-hidden rounded-[20px] border border-white/[0.06] bg-[#1a1b1f]/60 shadow-[0_28px_90px_-48px_rgba(0,0,0,0.72)] sm:rounded-3xl">
              <FeaturedCourseVisual />
              <div
                className="flex flex-1 flex-col gap-5 p-6 sm:gap-6 sm:p-8 lg:p-9 lg:pt-8"
                data-name="Text">
                
                <h3
                  className="font-['DM_Sans:Bold',sans-serif] text-xl font-bold leading-snug text-white sm:text-2xl lg:text-[1.75rem] lg:leading-tight"
                  style={dmSans}>
                  
                  {featuredCourse.title}
                </h3>
                <p
                  className="font-['DM_Sans:Regular',sans-serif] text-[15px] font-normal leading-relaxed text-[#b1b5c3] sm:text-base lg:text-[17px] lg:leading-[1.65]"
                  style={dmSans}>
                  
                  {featuredCourse.description}
                </p>
                <button
                  type="button"
                  className="mt-auto inline-flex h-12 w-full items-center justify-center rounded-full bg-[image:var(--gradient-mint-lavender)] text-[15px] font-bold text-white shadow-[0_16px_40px_-14px_var(--color-accent-glow)] transition-colors hover:brightness-110 sm:h-[52px] sm:w-auto sm:self-start sm:px-10 sm:text-base"
                  style={dmSans}
                  data-name="Enroll">
                  
                  Enroll now
                </button>
              </div>
            </article>
          </FadeInReveal>

          <FadeInReveal
            delay={0.15}
            className="flex min-h-0 w-full flex-col gap-6 sm:gap-7 lg:col-span-5 lg:h-full lg:gap-8 lg:justify-between">
            
            {courses.map((course) =>
            <CompactCourseRow key={course.title} course={course} />
            )}
          </FadeInReveal>
        </div>
      </div>
    </section>);

}