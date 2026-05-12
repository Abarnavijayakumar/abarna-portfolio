import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Journey",
  "Contact",
];

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;

      setIsScrolled(window.scrollY > 24);

      const currentSection =
        navItems.findLast((item) => {
          const section = document.getElementById(item.toLowerCase());
          return section && section.offsetTop <= scrollPosition;
        }) || "Home";

      setActiveSection(currentSection);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 960) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getLinkClassName = (item) =>
    `relative px-0 pb-[0.65rem] pt-[0.45rem] text-[clamp(0.98rem,1vw,1.08rem)] font-bold text-[rgba(238,231,226,0.82)] transition-colors duration-180 hover:text-[#ff9d5d] ${
      item === activeSection
        ? "text-[#ff9d5d] after:absolute after:bottom-[0.2rem] after:left-[20%] after:right-[20%] after:h-[0.15rem] after:rounded-full after:bg-[#ff9d5d] after:content-[''] max-[960px]:bg-[rgba(255,157,93,0.16)] max-[960px]:after:bottom-[0.55rem] max-[960px]:after:left-auto max-[960px]:after:right-[0.85rem] max-[960px]:after:w-[1.8rem]"
        : ""
    } max-[960px]:flex max-[960px]:min-h-[2.55rem] max-[960px]:items-center max-[960px]:rounded-[0.7rem] max-[960px]:px-[1rem] max-[960px]:py-0 max-[960px]:text-[1rem] max-[960px]:font-extrabold max-[960px]:text-[#f4eee9] max-[960px]:hover:bg-[rgba(255,157,93,0.12)]`;

  return (
    <header
      className={`fixed left-1/2 z-50 mx-auto flex w-[min(93rem,calc(100%_-_clamp(2rem,4vw,4rem)))] -translate-x-1/2 items-center justify-between rounded-[1.65rem] border border-[rgba(255,149,86,0.22)] bg-[linear-gradient(180deg,rgba(18,13,10,0.98),rgba(5,4,3,0.98)),#050403] px-[clamp(1.45rem,2.2vw,2.35rem)] py-[1.02rem] shadow-[0_1.7rem_4rem_rgba(0,0,0,0.5),0_0_1.6rem_rgba(255,138,54,0.08),inset_0_1px_rgba(255,255,255,0.055)] backdrop-blur-[8px] transition-[width,top,padding,border-color,background,box-shadow] duration-[220ms] max-[1180px]:w-[min(90rem,calc(100%_-_1.6rem))] max-[620px]:w-[calc(100%_-_0.75rem)] max-[620px]:rounded-[1rem] max-[620px]:px-[0.55rem] max-[620px]:py-[0.65rem] ${
        isScrolled
          ? "top-[0.65rem] w-[min(89rem,calc(100%_-_clamp(1rem,3vw,3rem)))] border-[rgba(255,163,101,0.28)] bg-[linear-gradient(180deg,rgba(16,12,9,0.99),rgba(4,3,2,0.99)),#050403] py-[0.8rem] shadow-[0_1.25rem_3.5rem_rgba(0,0,0,0.58),0_0_1.5rem_rgba(255,138,54,0.1),inset_0_1px_rgba(255,255,255,0.06)] max-[620px]:w-[calc(100%_-_0.75rem)] max-[620px]:py-[0.65rem]"
          : "top-[1rem] max-[620px]:top-[0.65rem]"
      }`}
    >
      <a
        className="font-serif text-[clamp(1.9rem,2.4vw,2.45rem)] leading-none tracking-normal text-[#f7eadf] max-[380px]:text-[1.62rem] max-[620px]:text-[1.8rem]"
        href="#home"
        aria-label="Abarna V home"
      >
        AV<span className="text-[var(--accent)]">.</span>
      </a>

      <nav
        className="mx-[2rem] flex min-w-0 flex-1 items-center justify-center gap-[clamp(1.35rem,2.2vw,2.65rem)] max-[1180px]:mx-[1.2rem] max-[1180px]:gap-[1.25rem] max-[960px]:hidden"
        aria-label="Primary navigation"
      >
        {navItems.map((item) => (
          <a key={item} className={getLinkClassName(item)} href={`#${item.toLowerCase()}`}>
            {item}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-[1.1rem] max-[380px]:gap-[0.45rem] max-[620px]:gap-[0.65rem]">
        <a
          className="group relative isolate inline-flex min-h-[3.1rem] min-w-[8.7rem] items-center justify-center gap-[0.8rem] overflow-hidden whitespace-nowrap rounded-full bg-[linear-gradient(180deg,#ffc09d_0%,#ff9a64_100%)] px-[1.25rem] text-[0.9rem] font-extrabold text-[#211008] shadow-[0_0.75rem_2rem_rgba(255,124,50,0.2),inset_0_1px_rgba(255,255,255,0.5)] transition-[transform,border-color,background,box-shadow,color] duration-200 before:absolute before:inset-0 before:z-[-1] before:translate-x-[-120%] before:bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.45)_48%,transparent_100%)] before:opacity-0 before:transition-[transform,opacity] before:duration-[520ms,200ms] before:content-[''] hover:-translate-y-[3px] hover:shadow-[0_1rem_2.5rem_rgba(255,124,50,0.32),0_0_0_1px_rgba(255,209,184,0.7),inset_0_1px_rgba(255,255,255,0.68)] hover:before:translate-x-[120%] hover:before:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[rgba(255,177,138,0.85)] max-[380px]:min-w-[6.2rem] max-[380px]:gap-[0.4rem] max-[380px]:px-[0.7rem] max-[380px]:text-[0.66rem] max-[620px]:min-h-[2.55rem] max-[620px]:min-w-[7rem] max-[620px]:px-[0.85rem] max-[620px]:text-[0.7rem]"
          href="#contact"
        >
          Let&apos;s Talk
          <ArrowRight
            className="transition-transform duration-200 group-hover:translate-x-[4px]"
            size={17}
            strokeWidth={2}
          />
        </a>
        <button
          className={`grid h-[3.35rem] w-[3.35rem] cursor-pointer place-items-center rounded-full border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.035)] text-[#eee4dc] max-[960px]:grid min-[961px]:hidden max-[380px]:h-[2.35rem] max-[380px]:w-[2.35rem] max-[620px]:h-[2.55rem] max-[620px]:w-[2.55rem] ${
            isMenuOpen
              ? "border-[rgba(255,157,93,0.28)] bg-[rgba(255,157,93,0.08)] text-[#ffb18a]"
              : ""
          }`}
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`absolute left-[0.45rem] right-[0.45rem] top-[calc(100%+0.55rem)] z-[60] hidden gap-[0.25rem] rounded-[1rem] border border-[rgba(255,149,86,0.34)] bg-[#070504] p-[0.7rem] opacity-0 shadow-[0_1.1rem_2.8rem_rgba(0,0,0,0.82),0_0_1.5rem_rgba(255,138,54,0.18),inset_0_1px_rgba(255,255,255,0.07)] backdrop-blur-none transition-[opacity,transform] duration-180 max-[960px]:grid ${
          isMenuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-[-0.55rem]"
        }`}
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => (
          <a
            key={item}
            className={getLinkClassName(item)}
            href={`#${item.toLowerCase()}`}
            onClick={() => setIsMenuOpen(false)}
          >
            {item}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
