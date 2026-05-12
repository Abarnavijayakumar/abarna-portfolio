import { Code2, Rocket, Sparkles } from "lucide-react";
import aboutVisual from "../assets/about1.png";

const aboutCards = [
  {
    icon: <Sparkles size={29} strokeWidth={1.85} />,
    title: "Creative",
    detail: "Crafting clean, modern interfaces",
  },
  {
    icon: <Code2 size={29} strokeWidth={1.85} />,
    title: "Developer",
    detail: "MERN stack & modern tooling",
  },
  {
    icon: <Rocket size={29} strokeWidth={1.85} />,
    title: "Driven",
    detail: "Always learning new tech",
  },
];

const aboutTags = ["UI/UX Mindset", "Problem Solver", "Team Player", "Detail Oriented"];

function About() {
  return (
    <section
      id="about"
      className="relative z-[2] mx-auto grid min-h-0 w-[min(88rem,calc(100%_-_clamp(2rem,5vw,5rem)))] scroll-mt-[9rem] grid-cols-[minmax(24rem,0.88fr)_minmax(30rem,1.12fr)] [grid-template-areas:'heading_heading'_'media_content'] items-center gap-[clamp(2.6rem,4.8vw,4.8rem)] py-[9rem_7rem] before:pointer-events-none before:absolute before:inset-[5rem_-12vw_auto_auto] before:h-[34rem] before:w-[45rem] before:bg-[radial-gradient(circle,rgba(255,126,45,0.13),transparent_66%)] before:content-[''] max-[1180px]:w-[min(48rem,calc(100%_-_2rem))] max-[1180px]:grid-cols-1 max-[1180px]:[grid-template-areas:'heading'_'media'_'content'] max-[1180px]:py-[8rem_6.5rem] max-[620px]:w-[calc(100%_-_1rem)] max-[620px]:py-[7rem_5.2rem]"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto mb-[-0.5rem] max-w-[72rem] [grid-area:heading] text-center">
        <p className="mb-[0.9rem] mt-0 text-[1rem] font-black tracking-[0.12em] text-[#ff9d5d]">
          ABOUT ME
        </p>
        <h2
          id="about-heading"
          className="m-0 font-serif text-[clamp(2.45rem,4vw,4.2rem)] font-semibold leading-[1.15] tracking-normal text-[#fff4eb] max-[620px]:text-[clamp(1.85rem,9vw,2.35rem)]"
        >
          Designing experiences{" "}
          <em className="font-normal italic text-[#ff9a59]">that matter.</em>
        </h2>
      </div>

      <div
        className="relative aspect-[1/0.82] min-h-0 w-[min(100%,40rem)] overflow-visible rounded-[1.55rem] border border-[rgba(255,138,54,0.15)] bg-[linear-gradient(180deg,rgba(255,255,255,0.035),transparent_18%),rgba(6,5,4,0.82)] shadow-[inset_0_0_0_0.9rem_rgba(255,255,255,0.025),0_1.5rem_4rem_rgba(0,0,0,0.22),0_0_2.2rem_rgba(255,138,54,0.08)] will-change-transform [grid-area:media] animate-[aboutImageFloat_6s_ease-in-out_infinite] max-[1180px]:aspect-[1/0.78] max-[1180px]:w-[min(100%,37rem)] max-[1180px]:justify-self-center max-[620px]:aspect-[1/0.82] max-[620px]:w-[min(100%,29rem)] max-[620px]:rounded-[1.25rem]"
        data-reduce-motion
      >
        <span
          className="absolute left-[-1.25rem] top-[2rem] z-[2] inline-flex min-h-[2.65rem] items-center justify-center whitespace-nowrap rounded-full border border-[rgba(255,144,78,0.18)] bg-[linear-gradient(180deg,rgba(33,24,19,0.93),rgba(18,13,10,0.95)),rgba(8,6,5,0.9)] px-[1.35rem] text-[0.92rem] font-black text-[#ffa061] shadow-[0_0.85rem_2.4rem_rgba(0,0,0,0.32),0_0_1.25rem_rgba(255,138,54,0.13),inset_0_1px_rgba(255,255,255,0.05)] will-change-transform animate-[badgeFloat_4.6s_ease-in-out_infinite] max-[620px]:left-[0.75rem] max-[620px]:top-[1.2rem] max-[620px]:min-h-[2.45rem] max-[620px]:px-[1.05rem] max-[620px]:text-[0.84rem]"
          data-reduce-motion
        >
          &lt;React /&gt;
        </span>
        <img
          className="absolute inset-0 block h-full w-full rounded-[1.1rem] object-cover object-center p-[0.85rem] saturate-[1.08] contrast-[1.06] max-[620px]:rounded-[1rem] max-[620px]:p-[0.55rem]"
          src={aboutVisual}
          alt="Laptop with floating design sheets"
        />
        <span
          className="absolute bottom-[2.35rem] right-[-0.65rem] z-[2] inline-flex min-h-[2.65rem] items-center justify-center whitespace-nowrap rounded-full border border-[rgba(255,144,78,0.18)] bg-[linear-gradient(180deg,rgba(33,24,19,0.93),rgba(18,13,10,0.95)),rgba(8,6,5,0.9)] px-[1.35rem] text-[0.92rem] font-black text-[#ffa061] shadow-[0_0.85rem_2.4rem_rgba(0,0,0,0.32),0_0_1.25rem_rgba(255,138,54,0.13),inset_0_1px_rgba(255,255,255,0.05)] will-change-transform animate-[badgeFloat_4.6s_ease-in-out_1.2s_infinite] max-[620px]:bottom-[1.55rem] max-[620px]:right-[0.55rem] max-[620px]:min-h-[2.45rem] max-[620px]:px-[1.05rem] max-[620px]:text-[0.84rem]"
          data-reduce-motion
        >
          MERN
        </span>
      </div>

      <div className="relative z-[1] [grid-area:content]">
        <div className="grid max-w-[43rem] gap-[1.35rem]">
          <p className="m-0 text-[clamp(1rem,1.18vw,1.18rem)] font-medium leading-[1.6] text-[#bfb4ae] max-[620px]:text-[1.02rem]">
            I&apos;m <strong className="text-[#f7efe8]">Abarna V</strong>, a MERN
            stack developer with a strong eye for detail and a passion for crafting
            modern, user-friendly web experiences. I love translating ideas into
            clean code and meaningful interfaces.
          </p>
          <p className="m-0 text-[clamp(1rem,1.18vw,1.18rem)] font-medium leading-[1.6] text-[#bfb4ae] max-[620px]:text-[1.02rem]">
            My focus is on building responsive, accessible and visually engaging
            products. I enjoy exploring new technologies, refining design systems
            and turning every project into a chance to grow.
          </p>
        </div>

        <div className="mt-[2.75rem] grid grid-cols-3 gap-[clamp(0.9rem,1.4vw,1.15rem)] max-[960px]:grid-cols-1">
          {aboutCards.map((card) => (
            <article
              className="group relative min-h-[8.3rem] rounded-[1.35rem] border border-[rgba(255,144,78,0.13)] bg-[linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.005)),rgba(16,11,8,0.78)] p-[1.35rem_1.25rem] shadow-[0_1.2rem_3rem_rgba(0,0,0,0.16),inset_0_1px_rgba(255,255,255,0.025)] transition-[transform,border-color,box-shadow,background] duration-[220ms] before:absolute before:inset-[-1px] before:z-[-1] before:rounded-[inherit] before:bg-[linear-gradient(135deg,rgba(255,157,93,0.58),transparent_42%,rgba(255,177,116,0.26))] before:opacity-0 before:blur-[0.65rem] before:transition-opacity before:duration-[220ms] hover:-translate-y-[0.35rem] hover:border-[rgba(255,157,93,0.42)] hover:bg-[linear-gradient(180deg,rgba(255,157,93,0.06),rgba(255,255,255,0.015)),rgba(16,11,8,0.82)] hover:shadow-[0_1.35rem_3.2rem_rgba(0,0,0,0.2),0_0_1.45rem_rgba(255,138,54,0.16),inset_0_1px_rgba(255,255,255,0.04)] hover:before:opacity-100 focus-within:-translate-y-[0.35rem] focus-within:border-[rgba(255,157,93,0.42)] focus-within:before:opacity-100 max-[960px]:border-[rgba(255,157,93,0.34)] max-[960px]:bg-[linear-gradient(180deg,rgba(255,157,93,0.05),rgba(255,255,255,0.012)),rgba(16,11,8,0.82)] max-[960px]:shadow-[0_1.2rem_3rem_rgba(0,0,0,0.18),0_0_1.15rem_rgba(255,138,54,0.13),inset_0_1px_rgba(255,255,255,0.035)] max-[960px]:before:opacity-[0.72] max-[620px]:min-h-0 max-[620px]:rounded-[1rem] max-[620px]:p-[1.35rem]"
              key={card.title}
            >
              <div className="grid h-[2rem] w-[2rem] place-items-center text-[#ff9d5d]">
                {card.icon}
              </div>
              <h3 className="mb-[0.25rem] mt-[0.75rem] text-[clamp(1.05rem,1.25vw,1.28rem)] leading-[1.05] text-[#f8f0ea]">
                {card.title}
              </h3>
              <p className="m-0 text-[0.92rem] leading-[1.28] text-[#b8aea8]">
                {card.detail}
              </p>
            </article>
          ))}
        </div>

        <div
          className="mt-[2rem] flex flex-wrap gap-[0.72rem] max-[620px]:gap-[0.55rem]"
          aria-label="Abarna's strengths"
        >
          {aboutTags.map((tag) => (
            <span
              className="inline-flex min-h-[2.2rem] items-center justify-center whitespace-nowrap rounded-full border border-[rgba(255,157,93,0.42)] bg-[linear-gradient(180deg,rgba(255,157,93,0.08),rgba(255,255,255,0.025)),rgba(255,255,255,0.025)] px-[1.25rem] text-[0.98rem] font-semibold text-[#bfb5af] shadow-[0_0_1rem_rgba(255,138,54,0.14),inset_0_1px_rgba(255,255,255,0.04)] max-[620px]:min-h-[2rem] max-[620px]:px-[0.85rem] max-[620px]:text-[0.82rem]"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
