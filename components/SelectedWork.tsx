"use client";

import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { useInViewOnce } from "@/lib/useInViewOnce";
import type { Project } from "@/lib/projects";
import brunHero from "@/src/assets/brun/hero-film.webp";
import moveSoftlyHero from "@/src/assets/move-softly/campaign-hero.webp";

type SelectedWorkProps = {
  projects: Project[];
};

export function SelectedWork({ projects }: SelectedWorkProps) {
  const { ref, isVisible } = useInViewOnce<HTMLElement>({
    threshold: 0.08,
    rootMargin: "0px 0px -4% 0px",
  });
  const moveSoftly = projects.find((project) => project.href === "/work/move-softly");
  const caseStudies = projects.filter((project) => project !== moveSoftly);

  return (
    <section
      ref={ref}
      id="investigations"
      data-visible={isVisible}
      aria-labelledby="selected-work-title"
      className="home-selected-work"
    >
      <div className="selected-work-shell">
        <header className="work-introduction">
          <div className="work-introduction-copy">
            <p className="work-kicker">Selected work</p>
            <h2 id="selected-work-title">It starts with noticing.</h2>
            <p>
              I explore what people care about and turn those insights into
              brand positioning and campaign ideas.
            </p>
          </div>
        </header>

        <div className="selected-projects" aria-label="Brand strategy case studies">
          {caseStudies.map((project, index) => (
            <ProjectCard key={project.number} project={project} index={index} />
          ))}
        </div>

        <section aria-labelledby="campaign-concepts-title" className="mx-auto mt-20 max-w-5xl border-t border-black/15 pt-7 md:mt-28 md:pt-10">
          <h3 id="campaign-concepts-title" className="font-display text-3xl font-medium tracking-tight md:text-4xl">Campaign concepts</h3>
          <div className="mt-7 grid gap-x-7 gap-y-9 sm:grid-cols-2">
            {moveSoftly && (
              <Link href={moveSoftly.href} className="group block focus-visible:outline-2 focus-visible:outline-offset-4">
                <div className="relative aspect-[2/1] overflow-hidden bg-[#E2E5D8]">
                  <Image src={moveSoftlyHero} alt="" fill sizes="(max-width: 639px) 92vw, (max-width: 1100px) 46vw, 496px" className="object-cover" />
                </div>
                <h4 className="mt-3 flex justify-between gap-3 text-xl font-semibold tracking-tight group-hover:underline group-hover:underline-offset-4">
                  Move Softly <span aria-hidden="true">↗</span>
                </h4>
                <p className="mt-1 text-sm text-[#575757]">A footwear campaign about comfort across a whole day.</p>
              </Link>
            )}
            <Link href="/work/brun" className="group block focus-visible:outline-2 focus-visible:outline-offset-4">
              <div className="relative aspect-[2/1] overflow-hidden bg-[#FBF2E0]">
                <Image src={brunHero} alt="" fill sizes="(max-width: 639px) 92vw, (max-width: 1100px) 46vw, 496px" className="object-cover" />
              </div>
              <h4 className="mt-3 flex justify-between gap-3 text-xl font-semibold tracking-tight group-hover:underline group-hover:underline-offset-4">
                BRUN · Drishti Bommai <span aria-hidden="true">↗</span>
              </h4>
              <p className="mt-1 text-sm text-[#575757]">A streetwear launch that reveals the setting before the tee.</p>
            </Link>
          </div>
        </section>
      </div>
    </section>
  );
}
