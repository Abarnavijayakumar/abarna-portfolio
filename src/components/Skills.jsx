import { LayoutPanelTop, ServerCog, Wrench, X } from "lucide-react";
import { useState } from "react";

const skills = [
  {
    title: "Frontend",
    description: "Crafting responsive, pixel-perfect interfaces with modern frameworks.",
    Icon: LayoutPanelTop,
    stack: ["HTML5", "CSS3", "JavaScript", "React JS", "Tailwind CSS"],
  },
  {
    title: "Backend",
    description: "Building APIs and server-side logic with the MERN ecosystem.",
    Icon: ServerCog,
    stack: ["Node.js", "Express.js", "MongoDB", "REST API", "JWT"],
  },
  {
    title: "Other Tools",
    description: "The everyday toolkit that powers my workflow.",
    Icon: Wrench,
    stack: ["Git", "GitHub", "VS Code", "Postman", "Figma"],
  },
];

function Skills() {
  const [openSkill, setOpenSkill] = useState("Frontend");

  return (
    <section
      id="skills"
      className="relative z-[2] mx-auto w-[min(78rem,calc(100%_-_clamp(2rem,5vw,5rem)))] scroll-mt-[9rem] py-[12rem_8rem] max-[620px]:w-[calc(100%_-_1rem)] max-[620px]:py-[8.5rem_5.5rem]"
    >
      <div className="mx-auto max-w-[58rem] text-center">
        <p className="mx-auto mt-20 mb-[1.65rem] inline-flex min-h-[2.1rem] items-center justify-center rounded-full border border-[rgba(255,138,54,0.28)] bg-[rgba(255,138,54,0.12)] px-[1.35rem] text-[0.8rem] font-black tracking-[0.32em] text-[#ff9d5d] shadow-[0_0_2.8rem_rgba(255,138,54,0.16)] max-[620px]:text-[0.68rem]">
          WHAT I DO
        </p>
        <h2 className="m-0 font-serif text-[clamp(2.7rem,5vw,4.35rem)] font-normal leading-none tracking-normal text-[#fff4eb]">
          My <em className="font-normal italic text-[#ff914d]">Skills</em>
        </h2>
        <p className="mx-auto mt-[1.8rem] max-w-[47rem] text-[clamp(1rem,1.5vw,1.35rem)] font-medium leading-[1.65] text-[#b8afaa]">
          A modern stack focused on building beautiful, responsive products end to end.
        </p>
      </div>

      <div className="mx-auto mt-[3.6rem] grid max-w-[76rem] gap-[1rem] max-[620px]:mt-[2.6rem] max-[620px]:gap-[0.85rem]">
        {skills.map((skill) => {
          const SkillIcon = skill.Icon;
          const isOpen = openSkill === skill.title;

          return (
            <article
              key={skill.title}
              className={`relative overflow-hidden rounded-[1.25rem] border bg-[linear-gradient(180deg,rgba(255,255,255,0.115),rgba(255,255,255,0.045)),rgba(22,16,12,0.88)] p-[1.55rem_1.9rem] shadow-[0_0.9rem_2.4rem_rgba(0,0,0,0.2),inset_0_1px_rgba(255,255,255,0.08)] transition-[border-color,box-shadow,background,transform] duration-300 max-[760px]:rounded-[1.1rem] max-[760px]:border-[rgba(255,145,77,0.24)] max-[760px]:p-[1.05rem] ${
                isOpen
                  ? "border-[rgba(255,145,77,0.38)] shadow-[0_0_3rem_rgba(255,138,54,0.18),0_1rem_2.5rem_rgba(0,0,0,0.32),inset_0_1px_rgba(255,255,255,0.1)]"
                  : "border-[rgba(255,255,255,0.13)] hover:-translate-y-[2px] hover:border-[rgba(255,145,77,0.28)] hover:shadow-[0_0_1.7rem_rgba(255,138,54,0.12),0_0.9rem_2rem_rgba(0,0,0,0.22)] max-[620px]:hover:shadow-[0_0_0.9rem_rgba(255,138,54,0.1)]"
              }`}
            >
              <button
                className="group flex w-full items-center gap-[1.35rem] text-left max-[420px]:items-start max-[620px]:gap-[0.8rem]"
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenSkill(isOpen ? "" : skill.title)}
              >
                <span className="grid h-[3.35rem] w-[3.35rem] shrink-0 place-items-center rounded-[1rem] bg-[rgba(255,138,54,0.14)] text-[#ff914d] shadow-[inset_0_1px_rgba(255,255,255,0.1)] max-[620px]:h-[2.8rem] max-[620px]:w-[2.8rem] max-[620px]:rounded-[0.8rem]">
                  <SkillIcon size={25} strokeWidth={1.9} />
                </span>
                <span className="min-w-0 flex-1">
                  <strong className="block font-serif text-[clamp(1.55rem,2.7vw,2.3rem)] font-semibold leading-none text-[#fff4eb] max-[620px]:text-[1.35rem]">
                    {skill.title}
                  </strong>
                  <span className="mt-[0.45rem] block text-[clamp(0.86rem,1.15vw,1rem)] font-medium leading-[1.45] text-[#c4bbb5]">
                    {skill.description}
                  </span>
                </span>
                <span className="grid h-[2.55rem] w-[2.55rem] shrink-0 place-items-center rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.045)] text-[#ff914d] transition-[box-shadow,border-color,background] duration-200 group-hover:border-[rgba(255,145,77,0.36)] group-hover:bg-[rgba(255,145,77,0.08)] group-hover:shadow-[0_0_1.1rem_rgba(255,138,54,0.15)] max-[620px]:mt-[0.2rem] max-[620px]:h-[2.2rem] max-[620px]:w-[2.2rem] max-[620px]:shadow-[0_0_0.6rem_rgba(255,138,54,0.08)]">
                  {isOpen ? <X size={20} /> : <span className="text-[2rem] leading-none">+</span>}
                </span>
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ${
                  isOpen ? "mt-[1.25rem] grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)]" />
                  <div className="flex flex-wrap gap-[0.65rem] pt-[1rem] max-[620px]:gap-[0.55rem] max-[620px]:pt-[0.85rem]">
                    {skill.stack.map((item) => (
                      <span
                        key={item}
                        className="inline-flex min-h-[2.25rem] items-center justify-center rounded-full border border-[rgba(255,145,77,0.38)] bg-[rgba(255,138,54,0.13)] px-[1rem] text-[0.86rem] font-extrabold text-[#ffad76] shadow-[inset_0_1px_rgba(255,255,255,0.06)] max-[620px]:min-h-[2rem] max-[620px]:px-[0.8rem] max-[620px]:text-[0.76rem]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;
