import type { Metadata } from "next";
import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";
import brunHero from "@/src/assets/brun/hero-film.webp";
import currentFeed from "@/src/assets/brun/current-feed.webp";
import drishtiMask from "@/src/assets/brun/drishti-mask.webp";
import bigIdea from "@/src/assets/brun/big-idea.webp";
import socialFeed from "@/src/assets/brun/social-feed.webp";

const description = "An independent Instagram launch concept for BRUN’s Drishti Bommai capsule. A strategy case study from feed review to rollout.";
const productUrl = "https://www.wearbrun.com/products/drishti-bommai-protect-my-energy-long-sleeve-tee";

export const metadata: Metadata = {
  title: "BRUN · Drishti Bommai",
  description,
  alternates: { canonical: "/work/brun" },
  openGraph: { title: "BRUN · Drishti Bommai — Adhvaid MV", description, url: "/work/brun" },
  twitter: { title: "BRUN · Drishti Bommai — Adhvaid MV", description },
};

const rollout = [
  { title: "Establish the world", text: "Open with streets, textures, colours and the Drishti Bommai motif. Give the capsule a setting before showing the garment." },
  { title: "Introduce the individual", text: "Bring in the characters one at a time through portraits, silhouettes and glimpses of what they’re wearing." },
  { title: "Reveal the collection", text: "Launch the hero film and editorial images together. Show the full tee, explain the product and link to the drop page." },
  { title: "Keep the drop in view", text: "Follow launch day with styling, garment details and creator interpretations to give people new ways into the same collection." },
];

const section = "mt-16 scroll-mt-16 border-t border-[#231713]/25 pt-7 md:mt-24 md:pt-10";
const heading = "font-display text-[clamp(2rem,4.5vw,3.7rem)] font-semibold leading-[1.05] tracking-[-0.055em]";
const label = "text-sm font-semibold uppercase tracking-[0.13em] text-[#9F351F]";
const caption = "mt-2 text-sm text-[#65463C]";

export default function BrunStudy() {
  return (
    <main className="min-h-screen bg-[#FBF2E0] text-[#231713]">
      <SiteHeader />
      <article className="mx-auto max-w-6xl px-6 pb-20 pt-8 md:px-10 md:pt-14">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Native navigation avoids a duplicated fragment on return from this route. */}
        <a href="/#investigations" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">All work</a>
        <header className="mt-6 grid gap-8 border-t border-[#231713]/25 pt-7 md:mt-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14">
          <div>
            <p className={label}>BRUN / Drishti Bommai</p>
            <h1 className="font-display mt-4 text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.065em]">Belong without blending in.</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed">A two-week Instagram launch concept for BRUN’s Drishti Bommai capsule.</p>
          </div>
          <figure>
            <Image src={brunHero} alt="Six figures in a Tamil street setting with garlands, a temple tower and a Drishti Bommai motif." sizes="(max-width: 1023px) calc(100vw - 48px), 500px" className="block h-auto w-full" preload />
            <figcaption className={caption}>Hero-film concept frame · AI-generated visual</figcaption>
          </figure>
        </header>

        <dl className="mt-8 grid gap-5 border-y border-[#231713]/20 py-5 sm:grid-cols-3">
          <div><dt className={label}>My role</dt><dd className="mt-1">Brand research, campaign strategy and creative concept</dd></div>
          <div><dt className={label}>My brief</dt><dd className="mt-1">Give the capsule an identity across a two-week launch</dd></div>
          <div><dt className={label}>Status</dt><dd className="mt-1">Independent portfolio project · Unlaunched</dd></div>
        </dl>

        <section id="starting-point" aria-labelledby="brun-before" className={section}>
          <p className={label}>The brand and its feed</p>
          <h2 id="brun-before" className={`${heading} mt-2`}>What BRUN was already doing</h2>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-12">
            <figure>
              <Image src={currentFeed} alt="Screenshot of the BRUN Instagram posts reviewed, with studio portraits, graphic product tiles and garment close-ups." sizes="(max-width: 1023px) calc(100vw - 48px), 620px" className="block h-auto w-full" />
              <figcaption className={caption}>Existing BRUN Instagram posts reviewed for this project. Source: <a href="https://www.instagram.com/wear.brun/" className="underline underline-offset-4">BRUN’s Instagram</a>.</figcaption>
            </figure>
            <div className="space-y-4 leading-relaxed">
              <p>BRUN is a premium streetwear label from Tamil Nadu that develops distinct capsule collections. I looked at a selection of its Instagram posts to see how those collections came across in the feed.</p>
              <p>The studio portraits and close-ups made it easy to see how the clothes fit and what the graphics looked like. Across the posts I reviewed, there was less continuity from one post to the next, and less of a sense of where the clothes belonged outside the studio.</p>
            </div>
          </div>
        </section>

        <section id="opportunity" aria-labelledby="brun-change" className={`${section} grid gap-8 md:grid-cols-[1.5fr_0.75fr] md:items-center md:gap-14`}>
          <div>
            <p className={label}>The opportunity</p>
            <h2 id="brun-change" className={`${heading} mt-2`}>Change what people see first.</h2>
            <p className="mt-5 max-w-xl leading-relaxed">The tee already drew on Drishti Bommai, a Tamil protective motif. I wanted the launch to show where that reference comes from and who might wear it, giving people a reason to follow the next post before the full product appears.</p>
            <dl className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="border-l-2 border-[#231713]/30 pl-4"><dt className="font-semibold">In the posts I reviewed</dt><dd className="mt-1">The garment, its fit and its details lead.</dd></div>
              <div className="border-l-2 border-[#9F351F] pl-4"><dt className="font-semibold">In my proposed launch</dt><dd className="mt-1">The setting leads, then the people, then the full garment.</dd></div>
            </dl>
          </div>
          <figure className="max-w-[340px] md:justify-self-end">
            <Image src={drishtiMask} alt="Black-and-white concept image of a Drishti Bommai figure." sizes="340px" className="block h-auto w-full" />
            <figcaption className={caption}>Drishti Bommai · Visual exploration</figcaption>
          </figure>
        </section>

        <section id="idea" aria-labelledby="brun-idea" className="mt-16 scroll-mt-16 overflow-hidden bg-[#211311] text-[#FBF2E0] md:mt-24">
          <Image src={bigIdea} alt="A close-up of a young man’s eyes alongside the painted eyes of the motif." sizes="(max-width: 1152px) calc(100vw - 48px), 1072px" className="block h-auto w-full" />
          <div className="px-6 py-8 md:px-10 md:py-11">
            <p className="text-sm font-semibold uppercase tracking-[0.13em] text-[#F1A78E]">The big idea</p>
            <h2 id="brun-idea" className={`${heading} mt-2`}>Belong without blending in.</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed">The characters feel at home in their surroundings, but each carries themselves differently. That’s the idea I wanted the capsule to express: you can show where you come from without dressing or acting like everyone around you.</p>
            <p className="mt-3 max-w-2xl leading-relaxed">The campaign speaks to young streetwear shoppers who use what they wear to express both individuality and where they come from.</p>
          </div>
        </section>

        <section id="rollout" aria-labelledby="brun-rollout" className={section}>
          <p className={label}>Instagram-first · Two weeks</p>
          <h2 id="brun-rollout" className={`${heading} mt-2`}>The rollout</h2>
          <p className="mt-4 max-w-2xl leading-relaxed">Build anticipation ahead of the drop, then turn the reveal into product-page visits and give people a reason to come back after launch day.</p>
          <ol className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {rollout.map(({ title, text }, index) => (
              <li key={title} className="border-t border-[#A84630]/40 pt-3">
                <span className={label}>0{index + 1}</span>
                <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-[#65463C]">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="film" aria-labelledby="brun-film" className={`${section} grid gap-6 md:grid-cols-[0.8fr_1.4fr] md:gap-12`}>
          <div><p className={label}>Creative execution</p><h2 id="brun-film" className={`${heading} mt-2`}>The hero film</h2></div>
          <div className="space-y-4 leading-relaxed">
            <p>A 30–45 second fashion film set to a score with contemporary Tamil influences. It opens on the movement of the street. Then the camera finds the characters, each at ease in the setting but unmistakably themselves. The edit saves the full tee for the reveal.</p>
            <p><span className="font-semibold">Direction:</span> Atmospheric and led by the images, with the rhythms of the street carrying the film rather than an explanatory voiceover. The opening image on this page is a concept frame, not a finished film.</p>
          </div>
        </section>

        <section id="feed" aria-labelledby="brun-feed" className={section}>
          <p className={label}>Proposed Instagram feed</p>
          <h2 id="brun-feed" className={`${heading} mt-2`}>What the campaign would look like</h2>
          <p className="mt-4 max-w-3xl leading-relaxed">The grid mixes street details, character portraits and product posts so the drop reads as one story. Teasers set the scene, the reveal gives the <a href={productUrl} className="underline underline-offset-4">Protect My Energy tee</a> its own moment, and styling posts carry the story after launch. A future capsule could build a different world without losing this approach.</p>
          <figure className="mt-7">
            <Image src={socialFeed} alt="Proposed BRUN feed mixing Tamil street scenes and character portraits with the Protect My Energy tee’s back-print reveal." sizes="(max-width: 1152px) calc(100vw - 48px), 1072px" className="block h-auto w-full" />
            <figcaption className={caption}>Proposed feed from the campaign deck · AI-generated visual mockups</figcaption>
          </figure>
        </section>

        <section aria-labelledby="brun-test" className={`${section} grid gap-5 md:grid-cols-[0.8fr_1.4fr] md:gap-12`}>
          <h2 id="brun-test" className={heading}>How I’d test it</h2>
          <p className="max-w-2xl leading-relaxed">Run two teasers with the same audience, length, call to action and product page. One opens on the setting, the other on the tee. Compare product-page visits per impression. With enough traffic, check add-to-bags per visit to see whether that curiosity translates into shopping interest. The campaign hasn’t run, so there are no results to report.</p>
        </section>
      </article>
    </main>
  );
}
