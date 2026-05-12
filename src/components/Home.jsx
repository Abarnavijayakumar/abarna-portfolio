import { ArrowRight, Code2, Download, Mail } from "lucide-react";
import { createElement } from "react";
import { TypeAnimation } from "react-type-animation";
import About from "./About";
import Contact from "./Contact";
import Experience from "./Experience";
import Journey from "./Journey";
import Navbar from "./Navbar";
import Projects from "./Projects";
import Skills from "./Skills";
import heroPortrait from "../assets/hero pic.png";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.7 20.5H3.4V9h3.3v11.5ZM5 7.4a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8Zm15.6 13.1h-3.3v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7h-3.3V9h3.2v1.6h.1c.4-.9 1.5-1.9 3.1-1.9 3.4 0 4 2.2 4 5.1v6.7Z"
      />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2.8a9.4 9.4 0 0 0-3 18.3c.5.1.7-.2.7-.5v-2c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 0 1.6 1.1 1.6 1.1.9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-4.7 0-1 .4-1.9 1-2.6-.1-.3-.5-1.3.1-2.6 0 0 .9-.3 2.7 1a9.7 9.7 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .6 1.3.2 2.3.1 2.6.7.7 1 1.6 1 2.6 0 3.6-2.4 4.5-4.6 4.7.4.3.7.9.7 1.8v3c0 .3.2.6.7.5A9.4 9.4 0 0 0 12 2.8Z"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M7.4 3.5h9.2a3.9 3.9 0 0 1 3.9 3.9v9.2a3.9 3.9 0 0 1-3.9 3.9H7.4a3.9 3.9 0 0 1-3.9-3.9V7.4a3.9 3.9 0 0 1 3.9-3.9Zm0 1.9a2 2 0 0 0-2 2v9.2a2 2 0 0 0 2 2h9.2a2 2 0 0 0 2-2V7.4a2 2 0 0 0-2-2H7.4Zm4.6 3.4a3.2 3.2 0 1 1 0 6.4 3.2 3.2 0 0 1 0-6.4Zm0 1.9a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Zm4.2-2.9a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
      />
    </svg>
  );
}

const socials = [
  { label: "LinkedIn", href: "www.linkedin.com/in/abarna-vijay", Icon: LinkedInIcon },
  { label: "GitHub", href: "https://github.com/Abarnavijayakumar", Icon: GitHubIcon },
  {
    label: "Instagram",
    href: "https://www.instagram.com",
    Icon: InstagramIcon,
  },
  { label: "Email", href: "mailto:abarnavijay28@gmail.com", Icon: Mail },
];

const statCards = [
  { icon: "2+", title: "Projects", detail: "Completed" },
  { icon: "BCA", title: "Graduate", detail: "" },
  {
    icon: <Code2 size={29} strokeWidth={1.8} />,
    title: "Clean Code",
    detail: "Lover",
  },
];

function Home() {
  return (
    <main
      id="home"
      className="relative min-h-screen overflow-hidden bg-[linear-gradient(90deg,rgba(5,5,5,0.98)_0%,rgba(5,5,5,0.9)_42%,rgba(5,5,5,0.78)_100%),radial-gradient(circle_at_71%_47%,rgba(245,118,47,0.36),transparent_16rem)] before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1.5px)] before:bg-[length:19px_19px] before:bg-[right_11rem_top_12.5rem] before:[mask-image:linear-gradient(90deg,transparent_0%,transparent_72%,black_88%,transparent_100%)] before:content-[''] after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)_left_5.9rem_top_0/1px_100%_no-repeat,linear-gradient(180deg,rgba(255,255,255,0.045),transparent_45%,rgba(255,255,255,0.035))_left_5.9rem_top_0/1px_100%_no-repeat] after:content-[''] max-[1180px]:after:hidden"
    >
      <Navbar />

      <section className="relative z-[2] mx-auto grid min-h-screen w-[min(76rem,calc(100%_-_clamp(5rem,14vw,14rem)))] scroll-mt-[10rem] grid-cols-[minmax(25rem,0.95fr)_minmax(26rem,1.05fr)] [grid-template-areas:'copy_visual'] items-center gap-[clamp(1rem,4vw,4rem)] py-[7.8rem_5rem] pl-[clamp(2rem,3.4vw,3.25rem)] max-[1180px]:w-[min(78rem,calc(100%_-_5.5rem))] max-[1180px]:pl-[2.25rem] max-[960px]:min-h-screen max-[960px]:w-[min(54rem,calc(100%_-_1.5rem))] max-[960px]:grid-cols-[minmax(17rem,0.86fr)_minmax(19rem,1.14fr)] max-[960px]:[grid-template-areas:'copy_visual'_'social_social'] max-[960px]:items-start max-[960px]:gap-[1.5rem_1.75rem] max-[960px]:pb-[4.5rem] max-[960px]:pl-0 max-[960px]:pt-[11rem] max-[620px]:min-h-0 max-[620px]:w-[min(calc(100%_-_1rem),30rem)] max-[620px]:grid-cols-1 max-[620px]:[grid-template-areas:'copy'_'social'_'visual'] max-[620px]:gap-[1.25rem] max-[620px]:pb-[4.5rem] max-[620px]:pt-[13.5rem]">
        <aside
          className="absolute bottom-[3rem] left-[clamp(-2.2rem,-4vw,-1.2rem)] top-[9rem] z-[3] flex flex-col items-center gap-[1.85rem] [grid-area:social] max-[1180px]:left-[2.6rem] max-[960px]:static max-[960px]:mx-auto max-[960px]:mt-[0.3rem] max-[960px]:w-fit max-[960px]:flex-row max-[960px]:justify-center max-[960px]:gap-[0.85rem] max-[960px]:rounded-full max-[960px]:border max-[960px]:border-[rgba(255,157,93,0.18)] max-[960px]:bg-[rgba(12,8,6,0.72)] max-[960px]:p-[0.45rem_0.7rem] max-[960px]:shadow-[0_0.9rem_2rem_rgba(0,0,0,0.18),inset_0_1px_rgba(255,255,255,0.035)] max-[960px]:backdrop-blur-[14px] max-[620px]:my-[0.25rem_0.4rem] max-[620px]:gap-[0.58rem] max-[620px]:p-[0.38rem_0.58rem]"
          aria-label="Social links"
        >
          <span className="min-h-[4.8rem] w-px flex-1 bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.18),transparent)] max-[960px]:h-px max-[960px]:min-h-0 max-[960px]:w-[2.4rem] max-[960px]:flex-[0_0_2.4rem] max-[960px]:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.18),transparent)] max-[620px]:w-[1.4rem] max-[620px]:basis-[1.4rem]" />
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="[&>svg]:h-[1.32rem] [&>svg]:w-[1.32rem] grid h-[2.35rem] w-[2.35rem] place-items-center rounded-full text-[#f4eee9] opacity-90 transition-[color,background,transform] duration-180 hover:-translate-y-[2px] hover:bg-[rgba(255,255,255,0.055)] hover:text-[var(--accent-soft)] max-[960px]:h-[2.05rem] max-[960px]:w-[2.05rem] max-[620px]:h-[2rem] max-[620px]:w-[2rem]"
            >
              {createElement(Icon, { size: 18, strokeWidth: 2 })}
            </a>
          ))}
          <span className="min-h-[4.8rem] w-px flex-1 bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.18),transparent)] max-[960px]:h-px max-[960px]:min-h-0 max-[960px]:w-[2.4rem] max-[960px]:flex-[0_0_2.4rem] max-[960px]:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.18),transparent)] max-[620px]:w-[1.4rem] max-[620px]:basis-[1.4rem]" />
        </aside>

        <div className="max-w-[33rem] pb-[0.5rem] [grid-area:copy] max-[960px]:max-w-[28rem]">
          <p className="mb-[1.2rem] mt-0 text-[1rem] font-extrabold tracking-[0.08em] text-[var(--accent)] max-[620px]:text-[0.86rem]">
            HELLO, I&apos;M
          </p>
          <h1 className="m-0 font-serif text-[clamp(4rem,7.1vw,6.45rem)] font-normal leading-[0.92] tracking-normal text-[#fbf0e8] max-[620px]:text-[clamp(3.2rem,15vw,4.4rem)]">
            Abarna <span className="text-[var(--accent)]">V</span>
          </h1>
          <p className="my-[1.05rem] mb-[1.75rem] flex items-center gap-[0.45rem] text-[clamp(1.35rem,1.8vw,1.72rem)] font-[750] text-[#e6e3df] max-[620px]:my-[0.85rem] max-[620px]:mb-[1.35rem] max-[620px]:min-h-[2rem] max-[620px]:text-[clamp(1.05rem,8vw,1.5rem)]">
            <TypeAnimation
              sequence={[
                "Frontend Developer",
                2000,
                "MERN Stack Developer",
                2000,
                "UI Designer",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              cursor={false}
              className="inline-block min-w-0 font-semibold text-2xl text-orange-400 max-[620px]:max-w-full max-[620px]:break-words"
            />
            <span
              className="h-[1.85rem] w-[2px] animate-[cursorBlink_1s_steps(2,start)_infinite] bg-[var(--accent)]"
              aria-hidden="true"
              data-reduce-motion
            />
          </p>
          <p className="m-0 max-w-[28.8rem] text-[1rem] font-medium leading-[1.75] text-[var(--muted)] max-[620px]:text-[0.95rem]">
            I build modern, responsive and user-friendly web applications using
            React, Tailwind CSS and modern technologies.
          </p>

          <div className="mt-[2.45rem] flex flex-wrap gap-[1.55rem] max-[620px]:gap-[0.8rem]">
            <a
              className="group relative isolate inline-flex min-h-[3.1rem] min-w-[10.5rem] items-center justify-center gap-[0.8rem] overflow-hidden whitespace-nowrap rounded-[0.45rem] bg-[linear-gradient(180deg,#ffc09d_0%,#ff9a64_100%)] px-[1.45rem] text-[0.9rem] font-extrabold text-[#211008] shadow-[0_0.75rem_2rem_rgba(255,124,50,0.2),inset_0_1px_rgba(255,255,255,0.5)] transition-[transform,border-color,background,box-shadow,color] duration-200 before:absolute before:inset-0 before:z-[-1] before:translate-x-[-120%] before:bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.45)_48%,transparent_100%)] before:opacity-0 before:transition-[transform,opacity] before:duration-[520ms,200ms] before:content-[''] hover:-translate-y-[3px] hover:shadow-[0_1rem_2.5rem_rgba(255,124,50,0.32),0_0_0_1px_rgba(255,209,184,0.7),inset_0_1px_rgba(255,255,255,0.68)] hover:before:translate-x-[120%] hover:before:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[rgba(255,177,138,0.85)] max-[620px]:w-full"
              href="#projects"
            >
              View My Work
              <ArrowRight
                className="transition-transform duration-200 group-hover:translate-x-[4px]"
                size={17}
                strokeWidth={2}
              />
            </a>
            <a
              className="group relative isolate inline-flex min-h-[3.1rem] min-w-[12.2rem] items-center justify-center gap-[0.8rem] overflow-hidden whitespace-nowrap rounded-[0.45rem] border border-[rgba(255,138,54,0.42)] bg-[rgba(12,8,6,0.7)] px-[1.35rem] text-[0.9rem] font-extrabold text-[#f4e9e0] shadow-[inset_0_1px_rgba(255,255,255,0.05)] transition-[transform,border-color,background,box-shadow,color] duration-200 before:absolute before:inset-0 before:z-[-1] before:translate-x-[-120%] before:bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.45)_48%,transparent_100%)] before:opacity-0 before:transition-[transform,opacity] before:duration-[520ms,200ms] before:content-[''] hover:-translate-y-[3px] hover:border-[rgba(255,168,104,0.88)] hover:bg-[rgba(255,138,54,0.08)] hover:text-[#fff8f2] hover:shadow-[0_0.9rem_2.2rem_rgba(255,124,50,0.14),0_0_1.4rem_rgba(255,138,54,0.16),inset_0_1px_rgba(255,255,255,0.08)] hover:before:translate-x-[120%] hover:before:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[rgba(255,177,138,0.85)] max-[620px]:w-full"
              href="/Abarna Frontend Developer Resume.pdf"
              download
            >
              Download Resume
              <Download
                className="transition-transform duration-200 group-hover:translate-x-[4px]"
                size={16}
                strokeWidth={1.9}
              />
            </a>
          </div>
        </div>

        <div className="relative min-h-[min(34rem,calc(100vh-9rem))] [grid-area:visual] max-[960px]:mt-0 max-[960px]:min-h-[29rem] max-[620px]:mt-[0.1rem] max-[620px]:min-h-[22.5rem] max-[620px]:overflow-hidden">
          <div className="pointer-events-none absolute right-[clamp(12rem,20vw,16.5rem)] top-[4.2rem] h-[min(25rem,42vw)] w-[min(25rem,42vw)] rounded-full border border-[rgba(255,138,54,0.18)] max-[960px]:right-[8rem] max-[960px]:top-[4rem] max-[960px]:h-[20rem] max-[960px]:w-[20rem] max-[620px]:right-[6.2rem] max-[620px]:top-[2.4rem] max-[620px]:h-[14.5rem] max-[620px]:w-[14.5rem]" />
          <div className="pointer-events-none absolute right-[clamp(7rem,14vw,10.8rem)] top-[1.2rem] h-[min(33rem,52vw)] w-[min(33rem,52vw)] rounded-full border border-[rgba(255,255,255,0.06)] max-[960px]:right-[1.2rem] max-[960px]:top-[1.8rem] max-[960px]:h-[27rem] max-[960px]:w-[27rem] max-[620px]:right-[1.85rem] max-[620px]:top-[0.55rem] max-[620px]:h-[18.7rem] max-[620px]:w-[18.7rem]" />
          <span className="absolute right-[clamp(29rem,45vw,38rem)] top-[14.5rem] h-[0.7rem] w-[0.7rem] rounded-full bg-[#ff9c5d] shadow-[0_0_1.1rem_#ff8636] max-[620px]:hidden" />
          <span className="absolute right-[clamp(16rem,27vw,21.5rem)] top-[7.2rem] h-[0.7rem] w-[0.7rem] rounded-full bg-[#ff9c5d] shadow-[0_0_1.1rem_#ff8636] max-[620px]:hidden" />
          <div className="absolute bottom-[-2.85rem] right-[clamp(3.4rem,8.6vw,7.4rem)] h-[min(37rem,calc(100vh-6.2rem))] w-[min(31rem,48vw)] overflow-hidden saturate-[1.12] contrast-[1.08] [mask-image:linear-gradient(180deg,black_0%,black_88%,transparent_100%)] after:pointer-events-none after:absolute after:inset-0 after:bg-[radial-gradient(circle_at_58%_37%,rgba(255,130,55,0.1),transparent_12rem),linear-gradient(180deg,transparent_0_80%,rgba(5,5,5,0.38))] after:content-[''] max-[960px]:bottom-[-2rem] max-[960px]:right-[2.8rem] max-[960px]:h-[31rem] max-[960px]:w-[min(26rem,48vw)] max-[620px]:bottom-auto max-[620px]:left-[0.15rem] max-[620px]:right-auto max-[620px]:top-[1.1rem] max-[620px]:h-[21.7rem] max-[620px]:w-[min(17rem,62vw)]">
            <img
              className="block h-full w-full object-contain object-bottom"
              src={heroPortrait}
              alt="Abarna V"
            />
          </div>

          <div className="absolute right-0 top-[3.2rem] grid gap-[clamp(1.5rem,4.2vh,3rem)] max-[960px]:top-[1.5rem] max-[960px]:gap-[1.1rem] max-[620px]:right-[0.15rem] max-[620px]:top-[1.2rem] max-[620px]:gap-[0.68rem]">
            {statCards.map((card, index) => (
              <div
                className={`grid min-h-[6.2rem] w-[7.3rem] place-items-center rounded-[0.65rem] border border-[rgba(255,255,255,0.13)] bg-[linear-gradient(135deg,rgba(255,255,255,0.06),rgba(255,255,255,0.015))] p-[0.95rem_0.7rem] text-center shadow-[0_1.3rem_3.5rem_rgba(0,0,0,0.26)] backdrop-blur-[9px] will-change-transform animate-[floatCard_4.8s_ease-in-out_infinite] max-[960px]:min-h-[5.35rem] max-[960px]:w-[6.2rem] max-[960px]:p-[0.72rem_0.55rem] max-[620px]:min-h-[4.55rem] max-[620px]:w-[5.15rem] max-[620px]:rounded-[0.55rem] max-[620px]:p-[0.62rem_0.48rem] ${
                  index === 1 ? "[animation-delay:0.7s]" : ""
                } ${index === 2 ? "[animation-delay:1.4s]" : ""}`}
                key={`${card.title}-${card.detail}`}
                data-reduce-motion
              >
                <div className="grid min-h-[1.75rem] place-items-center text-[1.45rem] font-black leading-none text-[#ff9d5e]">
                  {card.icon}
                </div>
                <strong className="mt-[0.15rem] text-[0.95rem] leading-[1.1] text-[#f3e9e0] max-[620px]:text-[0.78rem]">
                  {card.title}
                </strong>
                {card.detail && (
                  <span className="text-[0.72rem] font-bold text-[#d1c7bf] max-[620px]:text-[0.64rem]">
                    {card.detail}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <About />
      <Skills />
      <Projects />
      <Experience />
      <Journey />
      <Contact />
    </main>
  );
}

export default Home;
