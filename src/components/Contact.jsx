import { ExternalLink, Mail, MapPin, Phone, Send } from "lucide-react";

const contacts = [
  { label: "Email address", value: "abarnavijaykumar28@gmail.com", Icon: Mail, href: "mailto:abarna_v@example.com" },
  { label: "Phone number", value: "+91 89738 94427", Icon: Phone, href: "tel:+919876543210" },
  { label: "Location", value: "Salem, Tamil Nadu", Icon: MapPin, href: "#contact" },
];

function Contact() {
  return (
    <section
      id="contact"
      className="relative z-[2] mx-auto w-[min(78rem,calc(100%_-_clamp(2rem,5vw,5rem)))] scroll-mt-[9rem] py-[12rem_3rem] max-[620px]:w-[calc(100%_-_1rem)] max-[620px]:py-[8.5rem_2rem]"
    >
      <div className="mx-auto max-w-[58rem] text-center">
        <p className="mx-auto mt-20 mb-[1.35rem] inline-flex min-h-[1.7rem] items-center justify-center rounded-full border border-[rgba(255,138,54,0.28)] bg-[rgba(255,138,54,0.12)] px-[1rem] text-[0.62rem] font-black tracking-[0.32em] text-[#ff9d5d] shadow-[0_0_2.8rem_rgba(255,138,54,0.16)]">
          LET&apos;S CONNECT
        </p>
        <h2 className="m-0 font-serif text-[clamp(2.7rem,5vw,4.35rem)] font-normal leading-none tracking-normal text-[#fff4eb]">
          Contact <em className="font-normal italic text-[#ff914d]">Me</em>
        </h2>
        <p className="mx-auto mt-[1.8rem] max-w-[48rem] text-[clamp(1rem,1.4vw,1.25rem)] font-medium leading-[1.65] text-[#b8afaa]">
          If you&apos;re interested in working together, have a project in mind, or simply
          want to connect, feel free to reach out through the form below or via the
          contact information provided.
        </p>
      </div>

      <form className="mx-auto mt-[3.8rem] grid max-w-[64rem] gap-[1.15rem] rounded-[1.35rem] border border-[rgba(255,145,77,0.24)] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.015)),rgba(18,12,9,0.78)] p-[2.2rem] shadow-[0_1.3rem_3.6rem_rgba(0,0,0,0.28),inset_0_1px_rgba(255,255,255,0.04)] max-[620px]:mt-[3rem] max-[620px]:rounded-[1.1rem] max-[620px]:p-[1rem]"
      action="https://formsubmit.co/abarnavijaykumar28@gmail.com"
      method="POST">
        <input type ="hidden" name="_captcha" value="false" />
        <input
          className="min-h-[4.2rem] rounded-full border border-[rgba(255,145,77,0.22)] bg-[rgba(14,9,7,0.72)] px-[1.55rem] text-[1rem] font-medium text-[#fff4eb] outline-none transition-[border-color,box-shadow,background] duration-200 placeholder:text-[#9f9691] focus:border-[rgba(255,145,77,0.52)] focus:bg-[rgba(18,12,9,0.9)] focus:shadow-[0_0_1.4rem_rgba(255,138,54,0.14)] max-[620px]:min-h-[3.4rem] max-[620px]:px-[1.15rem]"
          type="text"
          name="name"
          placeholder="Name"
        />
        <input
          className="min-h-[4.2rem] rounded-full border border-[rgba(255,145,77,0.22)] bg-[rgba(14,9,7,0.72)] px-[1.55rem] text-[1rem] font-medium text-[#fff4eb] outline-none transition-[border-color,box-shadow,background] duration-200 placeholder:text-[#9f9691] focus:border-[rgba(255,145,77,0.52)] focus:bg-[rgba(18,12,9,0.9)] focus:shadow-[0_0_1.4rem_rgba(255,138,54,0.14)] max-[620px]:min-h-[3.4rem] max-[620px]:px-[1.15rem]"
          type="email"
          name="email"
          placeholder="Email"
        />
        <textarea
          className="min-h-[10rem] resize-none rounded-[1.5rem] border border-[rgba(255,145,77,0.22)] bg-[rgba(14,9,7,0.72)] p-[1.45rem_1.55rem] text-[1rem] font-medium text-[#fff4eb] outline-none transition-[border-color,box-shadow,background] duration-200 placeholder:text-[#9f9691] focus:border-[rgba(255,145,77,0.52)] focus:bg-[rgba(18,12,9,0.9)] focus:shadow-[0_0_1.4rem_rgba(255,138,54,0.14)] max-[620px]:min-h-[8rem] max-[620px]:rounded-[1.1rem] max-[620px]:p-[1.1rem]"
          name="message"
          placeholder="Message"
        />
        <button
          className="group mt-[0.9rem] inline-flex min-h-[4rem] items-center justify-center gap-[0.55rem] rounded-full bg-[linear-gradient(180deg,#ffbd79,#ff914d)] text-[1rem] font-extrabold text-[#211008] shadow-[0_0.9rem_2.2rem_rgba(255,138,54,0.3)] transition-[box-shadow,transform] duration-200 hover:-translate-y-[2px] hover:shadow-[0_0_2.4rem_rgba(255,138,54,0.48)] max-[620px]:min-h-[3.35rem] max-[620px]:shadow-[0_0.55rem_1.2rem_rgba(255,138,54,0.22)] max-[620px]:hover:shadow-[0_0_1.2rem_rgba(255,138,54,0.26)]"
          type="submit"
        >
          Submit
          <Send className="transition-transform duration-200 group-hover:translate-x-[3px]" size={18} />
        </button>
      </form>

      <div className="mx-auto mt-[2rem] grid max-w-[68rem] grid-cols-3 gap-[1rem] max-[850px]:grid-cols-1">
        {contacts.map((contact) => {
          const ContactIcon = contact.Icon;

          return (
            <a
              key={contact.label}
              href={contact.href}
              className="group flex min-h-[4.6rem] items-center gap-[1rem] rounded-[1rem] border border-[rgba(255,145,77,0.18)] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.012)),rgba(18,12,9,0.72)] p-[1rem] transition-[box-shadow,border-color,transform] duration-200 hover:-translate-y-[2px] hover:border-[rgba(255,145,77,0.32)] hover:shadow-[0_0_1.7rem_rgba(255,138,54,0.14)] max-[420px]:gap-[0.75rem] max-[420px]:p-[0.85rem]"
            >
              <span className="grid h-[2.7rem] w-[2.7rem] shrink-0 place-items-center rounded-full bg-[rgba(255,138,54,0.12)] text-[#ff914d]">
                <ContactIcon size={18} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.78rem] text-[#9f9691]">{contact.label}</span>
                <strong className="block break-words text-[0.92rem] leading-snug text-[#fff4eb] max-[420px]:text-[0.82rem]">
                  {contact.value}
                </strong>
              </span>
              <ExternalLink
                size={15}
                className="text-[#b8afaa] transition-transform group-hover:translate-x-[2px]"
              />
            </a>
          );
        })}
      </div>

      <p className="mt-[2rem] text-center text-[0.82rem] text-[#b8afaa]">
        <span className="text-[#ff914d]">•</span> Currently open to frontend development opportunities and collaborations.
      </p>

      <footer className="mt-[5rem] flex items-center justify-between border-t border-[rgba(255,255,255,0.07)] pt-[1.5rem] text-[0.82rem] text-[#b8afaa] max-[620px]:flex-col max-[620px]:gap-[0.6rem]">
        <strong className="font-serif text-[#fff4eb]">AV.</strong>
        <span>© 2026 Abarna V. Crafted with passion.</span>
      </footer>
    </section>
  );
}

export default Contact;
