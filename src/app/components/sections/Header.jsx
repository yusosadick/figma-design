import { useEffect, useState } from "react";
import { ChevronDown, Bell, Moon, Sun, Menu as MenuIcon, X } from "lucide-react";

const NAV_LINKS = [
{ label: "Homepage", href: "#home", id: "home" },
{ label: "Markets", href: "#features", id: "features" },
{ label: "Copy Trade", href: "#trading", id: "trading" },
{ label: "Master Traders", href: "#numbers", id: "numbers" },
{ label: "Earn", href: "#testimonials", id: "testimonials" },
{ label: "Strategies", href: "#community", id: "community" },
{ label: "Blog", href: "#learn", id: "learn" },
{ label: "More", href: "#more", id: "more", hasChevron: true }];


function Logo() {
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
      <span className="-ml-3 whitespace-nowrap text-[17px] font-bold leading-none tracking-tight text-white sm:-ml-[14px] sm:text-[18px]">
        illionaireCap
      </span>
    </a>);

}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id).filter((id) => id !== "more");
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.
        filter((e) => e.isIntersecting).
        sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled ?
      "bg-[#141416]/85 backdrop-blur-md border-b border-[#23262f]" :
      "bg-[#141416] border-b border-transparent"}`
      }>
      
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex h-[80px] items-center justify-between gap-4 lg:gap-6">
          <div className="flex min-w-0 flex-1 items-center gap-6 lg:gap-8 xl:gap-10">
            <Logo />
            <nav className="hidden min-w-0 flex-1 xl:flex xl:items-center xl:justify-start xl:gap-0 xl:overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {NAV_LINKS.map((link) => {
                const isActive = link.id === activeId;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`relative flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-medium leading-none tracking-tight transition-colors lg:px-3 lg:text-[13.5px]
                      ${isActive ? "text-white" : "text-[#777e90] hover:text-white"}`}>
                    
                    {link.label}
                    {link.hasChevron && <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-70" />}
                    {isActive &&
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-[image:var(--gradient-mint-lavender)] lg:left-3 lg:right-3" />
                    }
                  </a>);

              })}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              aria-label="Notifications"
              className="hidden md:grid w-10 h-10 place-items-center rounded-full text-[#777e90] hover:text-white hover:bg-[#23262f] transition-colors">
              
              <Bell className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              aria-label="Toggle theme"
              onClick={() => setTheme((t) => t === "dark" ? "light" : "dark")}
              className="hidden md:flex h-10 items-center gap-1 whitespace-nowrap rounded-full px-3 text-[#777e90] transition-colors hover:bg-[#23262f] hover:text-white">
              
              {theme === "dark" ? <Moon className="h-[18px] w-[18px] shrink-0" /> : <Sun className="h-[18px] w-[18px] shrink-0" />}
              <span className="text-[13px] font-medium capitalize">{theme}</span>
            </button>

            <button
              type="button"
              className="hidden lg:flex h-10 items-center gap-1 whitespace-nowrap rounded-full px-3 text-[#777e90] transition-colors hover:bg-[#23262f] hover:text-white">
              
              <span className="text-[13px] font-medium">English</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                className="h-10 whitespace-nowrap rounded-full px-4 text-[14px] font-bold leading-none text-white transition-colors hover:bg-[#23262f] sm:px-5">
                
                Login
              </button>
              <button
                type="button"
                className="h-10 whitespace-nowrap rounded-full bg-[image:var(--gradient-mint-lavender)] px-4 text-[14px] font-bold leading-none text-white shadow-[0_8px_24px_-8px_var(--color-accent-glow)] transition-colors hover:brightness-110 sm:px-5">
                
                Sign Up
              </button>
            </div>

            <button
              type="button"
              aria-label="Menu"
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden grid w-10 h-10 place-items-center rounded-full text-white hover:bg-[#23262f] transition-colors">
              
              {mobileOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen &&
        <div className="xl:hidden pb-4 -mt-1">
            <nav className="grid gap-1 border-t border-[#23262f] pt-3">
              {NAV_LINKS.map((link) => {
              const isActive = link.id === activeId;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-[14px] font-medium transition-colors
                      ${isActive ? "text-white bg-[#23262f]" : "text-[#b1b5c3] hover:text-white hover:bg-[#1a1b1f]"}`}>
                  
                    <span>{link.label}</span>
                    {link.hasChevron && <ChevronDown className="w-4 h-4 opacity-70" />}
                  </a>);

            })}
              <div className="flex gap-2 pt-3 sm:hidden">
                <button type="button" className="h-10 flex-1 whitespace-nowrap rounded-full bg-[#23262f] px-5 text-[14px] font-bold leading-none text-white">
                  Login
                </button>
                <button type="button" className="h-10 flex-1 whitespace-nowrap rounded-full bg-[image:var(--gradient-mint-lavender)] px-5 text-[14px] font-bold leading-none text-white">
                  Sign Up
                </button>
              </div>
            </nav>
          </div>
        }
      </div>
    </header>);

}