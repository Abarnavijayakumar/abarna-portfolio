
import { Clock3, Code2, ExternalLink } from "lucide-react";

import hostelImg from "../assets/hostel.jpeg";
import portfolioImg from "../assets/portfolio.jpeg";
import weatherImg from "../assets/weather-app.png";

const projects = [
  {
    title: "Valli & Velan Hostel Website",
    type: "Frontend Development",
    description:
      "Fully responsive Hostel Management Website UI with modern, user-friendly design, smooth single-page navigation and reusable components.",
    tags: [
      "React.js",
      "Tailwind CSS",
      "JavaScript",
      "HTML5",
      "CSS3",
      "React Router DOM",
    ],
    image: hostelImg,
  },

  {
    title: "Personal Portfolio Website",
    type: "Frontend Project",
    description:
      "Responsive portfolio website showcasing projects and technical skills with smooth scrolling, modern UI sections and Framer Motion animations.",
    tags: ["React.js", "Tailwind CSS", "Framer Motion"],
    image: portfolioImg,
  },

  {
    title: "Weather App",
    type: "Frontend Project",
    description:
      "Responsive weather application with real-time data, dynamic search functionality, modern UI and a clean responsive layout.",
    tags: ["React.js", "Tailwind CSS", "Weather API"],
    image: weatherImg,
  },
];

const upcoming = [
  {
    title: "Excel Analytics Platform",
    status: "Currently in Development",
  },

  {
    title: "Faculty Research Dashboard",
    status: "Coming Soon",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="relative z-[2] mx-auto w-[min(86rem,calc(100%_-_clamp(2rem,5vw,5rem)))] scroll-mt-[9rem] py-[12rem_8rem] max-[620px]:w-[calc(100%_-_1rem)] max-[620px]:py-[8.5rem_5.5rem]"
    >
      {/* SECTION TITLE */}

      <div className="mx-auto max-w-[58rem] text-center">
        <p className="mx-auto mt-20 mb-[1.65rem] inline-flex min-h-[2.1rem] items-center justify-center rounded-full border border-[rgba(255,138,54,0.22)] bg-[rgba(255,138,54,0.09)] px-[1.35rem] text-[0.8rem] font-black tracking-[0.32em] text-[#ff9d5d] shadow-[0_0_2.8rem_rgba(255,138,54,0.16)] max-[620px]:text-[0.68rem]">
          MY WORK
        </p>

        <h2 className="m-0 font-serif text-[clamp(2.7rem,5vw,4.35rem)] font-normal leading-none tracking-normal text-[#fff4eb]">
          Featured{" "}
          <em className="font-normal italic text-[#ff914d]">Projects</em>
        </h2>

        <p className="mx-auto mt-[1.8rem] max-w-[50rem] text-[clamp(1rem,1.45vw,1.3rem)] font-medium leading-[1.65] text-[#b8afaa]">
          A collection of projects showcasing my frontend development skills,
          responsive design and modern UI creation.
        </p>
      </div>

      {/* PROJECT CARDS */}

      <div className="mt-[3.8rem] grid grid-cols-3 gap-[1.35rem] max-[1180px]:grid-cols-2 max-[760px]:grid-cols-1 max-[620px]:mt-[2.8rem] max-[620px]:gap-[1rem]">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group flex h-full flex-col overflow-hidden rounded-[1.15rem] border border-[rgba(255,145,77,0.16)] bg-[rgba(13,9,7,0.82)] shadow-[0_1.1rem_2.5rem_rgba(0,0,0,0.26)] transition-all duration-300 hover:-translate-y-[0.35rem] hover:border-[rgba(255,145,77,0.42)] hover:shadow-[0_0_2.2rem_rgba(255,138,54,0.18),0_1.2rem_2.8rem_rgba(0,0,0,0.34)] max-[620px]:rounded-[1rem]"
          >
            {/* IMAGE SECTION */}

            <div className="relative flex min-h-[17rem] flex-col overflow-hidden bg-[linear-gradient(180deg,#a6aaa9_0%,#565857_38%,#100d0b_84%)] p-[1.1rem] after:absolute after:inset-0 after:bg-[linear-gradient(180deg,transparent_0%,rgba(6,4,3,0.3)_55%,#0c0806_100%)] after:content-[''] max-[620px]:min-h-[14rem]">
              <span className="relative z-[1] inline-flex min-h-[2.05rem] w-fit items-center rounded-full bg-[rgba(24,12,7,0.82)] px-[1rem] text-[0.9rem] font-extrabold text-[#ffad76]">
                {project.type}
              </span>

              <div className="relative z-[1] mt-[1.2rem] flex flex-1 items-center justify-center">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full max-w-full h-[14rem] rounded-[0.9rem] border border-[rgba(255,255,255,0.06)] bg-[#0b0b0b] object-contain shadow-[0_0.8rem_2rem_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* CONTENT */}

            <div className="flex flex-1 flex-col p-[1.45rem_1.35rem_1.35rem] max-[620px]:p-[1.15rem]">
              <h3 className="m-0 font-serif text-[clamp(1.35rem,1.7vw,1.65rem)] font-semibold leading-[1.12] text-[#fff4eb]">
                {project.title}
              </h3>

              <p className="mt-[0.9rem] min-h-[5.6rem] text-[0.9rem] font-medium leading-[1.55] text-[#b8afaa] max-[1180px]:min-h-0">
                {project.description}
              </p>

              {/* TAGS */}

              <div className="mt-[1.25rem] flex min-h-[4.65rem] flex-wrap content-start gap-[0.5rem] max-[1180px]:min-h-0">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[rgba(255,255,255,0.045)] px-[0.7rem] py-[0.32rem] text-[0.76rem] font-medium text-[#c7bdb7]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* BUTTONS */}

              <div className="mt-auto grid grid-cols-2 gap-[0.75rem] pt-[1.4rem] max-[380px]:grid-cols-1">
                <a
                  href="https://github.com/Abarnavijayakumar?tab=repositories"
                  className="group/btn inline-flex min-h-[2.65rem] items-center justify-center gap-[0.5rem] rounded-full border border-[rgba(255,255,255,0.08)] bg-[rgba(0,0,0,0.12)] text-[0.9rem] font-extrabold text-[#f8f0ea] transition-all duration-200 hover:-translate-y-[2px] hover:border-[rgba(255,255,255,0.16)] hover:shadow-[0_0_1.2rem_rgba(255,138,54,0.12)] max-[620px]:text-[0.85rem]"
                >
                  <Code2 size={18} />
                  Code
                </a>

                <a
                  href="#projects"
                  className="group/btn inline-flex min-h-[2.65rem] items-center justify-center gap-[0.5rem] rounded-full bg-[linear-gradient(180deg,#ffbd79,#ff914d)] text-[0.9rem] font-extrabold text-[#211008] shadow-[0_0.65rem_1.4rem_rgba(255,138,54,0.24)] transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[0_0_1.6rem_rgba(255,138,54,0.38)] max-[620px]:text-[0.85rem]"
                >
                  Live
                  <ExternalLink size={18} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* UPCOMING PROJECTS */}

      <div className="mx-auto mt-[3.8rem] grid max-w-[52rem] grid-cols-2 gap-[1rem] max-[760px]:grid-cols-1 max-[620px]:mt-[2.6rem]">
        {upcoming.map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-[1.15rem] rounded-[1.3rem] border border-[rgba(255,145,77,0.16)] bg-[linear-gradient(120deg,rgba(255,138,54,0.08),rgba(255,255,255,0.025))] p-[1.55rem] shadow-[inset_0_1px_rgba(255,255,255,0.04)]"
          >
            <span className="grid h-[3.2rem] w-[3.2rem] shrink-0 place-items-center rounded-[1rem] bg-[rgba(255,138,54,0.11)] text-[#ff914d]">
              <Clock3 size={22} />
            </span>

            <span>
              <strong className="block font-serif text-[1.25rem] text-[#fff4eb]">
                {item.title}
              </strong>

              <span className="mt-[0.25rem] block font-semibold text-[#d88b58]">
                {item.status}
              </span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
