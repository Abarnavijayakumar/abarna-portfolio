import { BriefcaseBusiness } from "lucide-react";

const points = [
  "Worked on responsive frontend interfaces using React.js and Tailwind CSS.",
  "Built reusable UI components and improved responsive web layouts.",
  "Gained practical experience in frontend development and modern UI design.",
];

function Experience() {
  return (
    <section
      id="experience"
      className="relative z-[2] mx-auto w-[min(78rem,calc(100%_-_clamp(2rem,5vw,5rem)))] scroll-mt-[9rem] py-[12rem_8rem] max-[620px]:w-[calc(100%_-_1rem)] max-[620px]:py-[8.5rem_5.5rem]"
    >
      <div className="mx-auto max-w-[58rem] text-center">
        <p className="mx-auto mt-20 mb-[1.65rem] inline-flex min-h-[2.1rem] items-center justify-center rounded-full border border-[rgba(255,138,54,0.28)] bg-[rgba(255,138,54,0.12)] px-[1.35rem] text-[0.8rem] font-black tracking-[0.32em] text-[#ff9d5d] shadow-[0_0_2.8rem_rgba(255,138,54,0.16)] max-[620px]:text-[0.68rem]">
          WHERE I&apos;VE WORKED
        </p>
        <h2 className="m-0 font-serif text-[clamp(2.7rem,5vw,4.35rem)] font-normal leading-none tracking-normal text-[#fff4eb]">
          My <em className="font-normal italic text-[#ff914d]">Experience</em>
        </h2>
        <p className="mx-auto mt-[1.8rem] max-w-[48rem] text-[clamp(1rem,1.45vw,1.3rem)] font-medium leading-[1.65] text-[#b8afaa]">
          Real-world experience building responsive interfaces and modern UIs.
        </p>
      </div>

      <div className="relative mx-auto mt-[4.2rem] grid max-w-[62rem] grid-cols-[1fr_5rem_1.12fr] items-start gap-[1.6rem] max-[850px]:grid-cols-1 max-[850px]:gap-[1.8rem] max-[620px]:mt-[3rem]">
        <div className="pt-[0.25rem] text-right max-[850px]:text-left">
          <p className="m-0 text-[1rem] font-black tracking-[0.35em] text-[#ff914d]">
            2025 • 2 MONTHS
          </p>
          <h3 className="mb-0 mt-[1.05rem] font-serif text-[1.85rem] leading-tight text-[#fff4eb] max-[620px]:text-[1.55rem]">
            Web Developer Intern
          </h3>
          <p className="m-0 mt-[0.35rem] text-[1.18rem] font-medium text-[#b8afaa]">
            Zidio Development Company
          </p>
        </div>

        <div className="relative flex min-h-[20rem] justify-center max-[850px]:hidden">
          <span className="h-full w-px bg-[linear-gradient(180deg,rgba(255,145,77,0.68),rgba(255,145,77,0.08))]" />
          <span className="absolute top-[1rem] h-[0.9rem] w-[0.9rem] rounded-full bg-[#ff914d] shadow-[0_0_1.2rem_0.4rem_rgba(255,138,54,0.24)]" />
        </div>

        <article className="rounded-[1.55rem] border border-[rgba(255,255,255,0.1)] bg-[linear-gradient(180deg,rgba(255,255,255,0.045),rgba(255,255,255,0.012)),rgba(18,12,9,0.78)] p-[2rem] shadow-[0_1.1rem_3rem_rgba(0,0,0,0.24),inset_0_1px_rgba(255,255,255,0.04)] max-[620px]:rounded-[1.15rem] max-[620px]:p-[1.35rem]">
          <div className="mb-[1.3rem] inline-flex items-center gap-[0.7rem] text-[0.92rem] font-black tracking-[0.12em] text-[#ffad76]">
            <BriefcaseBusiness size={20} strokeWidth={1.9} />
            INTERNSHIP
          </div>
          <ul className="m-0 grid list-none gap-[1.2rem] p-0">
            {points.map((point) => (
              <li
                key={point}
                className="relative pl-[1.45rem] text-[1rem] font-medium leading-[1.6] text-[#b8afaa] before:absolute before:left-0 before:top-[0.65rem] before:h-[0.42rem] before:w-[0.42rem] before:rounded-full before:bg-[#ff914d] before:content-['']"
              >
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-[1.55rem] flex flex-wrap gap-[0.65rem]">
            {["React.js", "Tailwind CSS", "JavaScript"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[rgba(255,145,77,0.35)] bg-[rgba(255,138,54,0.12)] px-[1rem] py-[0.45rem] text-[0.85rem] font-extrabold text-[#ffad76]"
              >
                {tag}
              </span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

export default Experience;
