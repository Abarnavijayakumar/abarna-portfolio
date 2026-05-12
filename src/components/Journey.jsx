import { BriefcaseBusiness, GraduationCap, Medal, Sparkles } from "lucide-react";

const journey = [
  {
    type: "EDUCATION",
    badge: "2021 - 2024",
    title: "Bachelor of Computer Applications",
    place: "Shri Sakthikailassh Women's College",
    detail: "Focused on computer applications, programming fundamentals, and web development.",
    Icon: GraduationCap,
  },
  {
    type: "CERTIFICATION",
    badge: "Certified • 2025",
    title: "MERN Stack Development Certification",
    place: "Imagecon Academy",
    detail: "Completed training in React.js, Node.js, Express.js, MongoDB, and full-stack development.",
    Icon: Medal,
  },
  {
    type: "INTERNSHIP",
    badge: "Internship • 2025",
    title: "Web Developer Internship",
    place: "Zidio Development Company",
    detail: "Worked on responsive frontend interfaces and modern UI design.",
    Icon: BriefcaseBusiness,
  },
  {
    type: "TRAINING",
    badge: "Completed • 2024",
    title: "Life Skills Training Program",
    place: "GTT & Barclays",
    detail: "Developed communication, teamwork, and workplace skills.",
    Icon: Sparkles,
  },
];

function Journey() {
  return (
    <section
      id="journey"
      className="relative z-[2] mx-auto w-[min(82rem,calc(100%_-_clamp(2rem,5vw,5rem)))] scroll-mt-[9rem] py-[12rem_8rem] max-[620px]:w-[calc(100%_-_1rem)] max-[620px]:py-[8.5rem_5.5rem]"
    >
      <div className="mx-auto max-w-[58rem] text-center">
        <p className="mx-auto mt-20 mb-[1.65rem] inline-flex min-h-[2.1rem] items-center justify-center rounded-full border border-[rgba(255,138,54,0.28)] bg-[rgba(255,138,54,0.12)] px-[1.35rem] text-[0.8rem] font-black tracking-[0.32em] text-[#ff9d5d] shadow-[0_0_2.8rem_rgba(255,138,54,0.16)] max-[620px]:text-[0.68rem]">
          MY PATH
        </p>
        <h2 className="m-0 font-serif text-[clamp(2.7rem,5vw,4.35rem)] font-normal leading-none tracking-normal text-[#fff4eb]">
          My <em className="font-normal italic text-[#ff914d]">Journey</em>
        </h2>
      </div>

      <div className="relative mx-auto mt-[4.2rem] grid max-w-[72rem] gap-[3.2rem] max-[760px]:mt-[3rem] max-[760px]:gap-[1.4rem]">
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[linear-gradient(180deg,rgba(255,145,77,0.65),rgba(255,145,77,0.1))] max-[760px]:left-[1rem]" />
        {journey.map((item, index) => {
          const JourneyIcon = item.Icon;

          return (
            <div
              key={item.title}
              className="relative grid grid-cols-2 items-center gap-[7rem] max-[760px]:grid-cols-1 max-[760px]:gap-[1rem] max-[760px]:pl-[2.8rem]"
            >
              <span className="absolute left-1/2 top-[2.1rem] z-[1] h-[0.95rem] w-[0.95rem] -translate-x-1/2 rounded-full bg-[#ff914d] shadow-[0_0_1rem_0.35rem_rgba(255,138,54,0.28)] max-[760px]:left-[1rem]" />
              <article
                className={`rounded-[1.35rem] border border-[rgba(255,255,255,0.1)] bg-[linear-gradient(180deg,rgba(255,255,255,0.045),rgba(255,255,255,0.012)),rgba(18,12,9,0.78)] p-[1.7rem] shadow-[0_1.1rem_3rem_rgba(0,0,0,0.24),inset_0_1px_rgba(255,255,255,0.04)] transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-[3px] hover:border-[rgba(255,145,77,0.32)] hover:shadow-[0_0_2.4rem_rgba(255,138,54,0.16),0_1.1rem_3rem_rgba(0,0,0,0.26)] max-[760px]:col-start-1 max-[620px]:rounded-[1.1rem] max-[620px]:p-[1.25rem] ${
                  index % 2 === 0 ? "col-start-1" : "col-start-2"
                }`}
              >
                <div className="mb-[1.25rem] flex items-center justify-between gap-[1rem]">
                  <span className="inline-flex items-center gap-[0.55rem] text-[0.82rem] font-black tracking-[0.12em] text-[#ffad76]">
                    <JourneyIcon size={18} strokeWidth={1.9} />
                    {item.type}
                  </span>
                  <span className="rounded-full bg-[rgba(255,255,255,0.045)] px-[0.95rem] py-[0.4rem] text-[0.85rem] text-[#b8afaa]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="m-0 font-serif text-[1.45rem] leading-tight text-[#fff4eb] max-[620px]:text-[1.2rem]">
                  {item.title}
                </h3>
                <p className="m-0 mt-[0.55rem] font-semibold text-[#d88b58]">{item.place}</p>
                <p className="m-0 mt-[1.15rem] text-[1rem] font-medium leading-[1.6] text-[#b8afaa]">
                  {item.detail}
                </p>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Journey;
