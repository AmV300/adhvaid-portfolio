import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import brunHero from "@/src/assets/brun/hero-film.webp";
import moveSoftlyHero from "@/src/assets/move-softly/campaign-hero.webp";

type WorkCard = {
  href: string;
  title: string;
  label: string;
  summary: string;
  image?: StaticImageData;
};

const work: WorkCard[] = [
  {
    href: "/work/aldi",
    title: "Aldi",
    label: "Research-led brand strategy",
    summary: "How can Aldi make everyday savings feel more personal?",
  },
  {
    href: "/work/thorntons",
    title: "Thorntons",
    label: "Repositioning & visual identity",
    summary: "How can Thorntons make its chocolate craft visible again?",
  },
  {
    href: "/work/move-softly",
    title: "Move Softly",
    label: "Multi-channel campaign concept",
    summary: "How do you show all-day comfort across email, social and outdoor?",
    image: moveSoftlyHero,
  },
  {
    href: "/work/brun",
    title: "BRUN · Drishti Bommai",
    label: "Instagram launch strategy",
    summary: "What should a streetwear launch reveal before the tee?",
    image: brunHero,
  },
];

export function SelectedWork({ projects }: { projects: Project[] }) {
  return (
    <section id="investigations" aria-labelledby="selected-work-title" className="home-selected-work">
      <div className="mx-auto max-w-[1152px] px-5 py-12 sm:px-8 lg:px-10 lg:pt-9 lg:pb-6">
        <header className="mb-8 max-w-2xl sm:mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#4D6546]">Selected work</p>
          <h2 id="selected-work-title" className="mt-2 text-[clamp(2.6rem,5vw,4rem)] leading-[0.98] tracking-[-0.048em] [font-family:var(--work-serif)]">
            It starts with noticing.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#565D51]">
            I explore what people care about and turn those insights into brand positioning and campaign ideas.
          </p>
        </header>

        <div id="selected-work-grid" className="grid gap-x-7 gap-y-6 sm:grid-cols-2">
          {work.map((item) => {
            const image = item.image ?? projects.find((project) => project.href === item.href)?.image;
            if (!image) return null;
            return (
              <article key={item.href}>
                <Link href={item.href} className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4D6546]">
                  <div className="relative aspect-[2.2/1] overflow-hidden bg-[#EAE8DB]">
                    <Image src={image} alt="" fill className={item.href === "/work/move-softly" ? "object-cover object-[50%_30%]" : "object-cover"} sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1152px) 46vw, 522px" />
                  </div>
                  <p className="mt-3 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-[#4D6546] sm:text-xs">{item.label}</p>
                  <h3 className="mt-1 text-[1.65rem] leading-tight tracking-[-0.035em] [font-family:var(--work-serif)] sm:text-[1.85rem]">
                    <span className="group-hover:underline group-hover:underline-offset-4">{item.title}</span>
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#565D51]">{item.summary}</p>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
