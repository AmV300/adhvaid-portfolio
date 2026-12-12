import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import campaignHero from "@/src/assets/move-softly/campaign-hero.webp";
import morningReading from "@/src/assets/move-softly/morning-reading.webp";
import urbanRush from "@/src/assets/move-softly/urban-rush.webp";
import platformWalk from "@/src/assets/move-softly/platform-walk.webp";
import emailHero from "@/src/assets/move-softly/email-hero.webp";
import socialFrame from "@/src/assets/move-softly/social-frame.webp";
import undergroundPoster from "@/src/assets/move-softly/underground-poster.webp";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { CaseStudyContact } from "@/components/CaseStudyContact";

export const metadata: Metadata = {
  title: "Move Softly",
  description: "An independent footwear campaign concept about looking good and feeling comfortable through a whole day in motion.",
  alternates: { canonical: "/work/move-softly" },
  openGraph: { url: "/work/move-softly", images: [{ url: "/work/move-softly/opengraph-image", width: 1200, height: 630, alt: "Move Softly campaign concept by Adhvaid MV" }] },
  twitter: { card: "summary_large_image", images: ["/work/move-softly/opengraph-image"] },
};

function CampaignImage({ src, alt, sizes = "(max-width: 1024px) 100vw, 70vw", priority = false }: { src: StaticImageData; alt: string; sizes?: string; priority?: boolean }) {
  return (
    <figure className="min-w-0 overflow-hidden bg-[#E2E5D8]">
      <Image src={src} alt={alt} sizes={sizes} priority={priority} className="block h-auto w-full" />
    </figure>
  );
}

const moments = [
  {
    time: "Morning",
    title: "Before the rush",
    copy: "A brief pause with a book and coffee before the day picks up. The footwear is already part of his everyday routine, without asking for attention.",
    image: morningReading,
    alt: "The male protagonist reads outside with coffee, wearing cream and olive shoes before heading into the city.",
  },
  {
    time: "Afternoon",
    title: "Into the rush",
    copy: "Now he is moving with the crowd. The same clothes and shoes carry him up the steps as the pace of the day changes.",
    image: urbanRush,
    alt: "The same protagonist climbs busy city steps in the cream and olive shoes.",
  },
  {
    time: "Later",
    title: "Still moving",
    copy: "Further along, he walks through a quieter stretch of the city in the same pair. The promise is continuity, without a dramatic moment of relief.",
    image: platformWalk,
    alt: "The protagonist continues along a sunlit station walkway in the same cream and olive shoes.",
  },
];

export default function MoveSoftlyCaseStudy() {
  return (
    <main className="min-h-screen bg-[#F5F2EA] text-[#263B30]">
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-12 md:px-10 md:pt-20">
        <Link href="/#investigations" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4 hover:opacity-70">All work</Link>
        <div className="mt-12 grid gap-8 border-t border-[#263B30]/25 pt-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-16">
          <div>
            <p className="text-sm uppercase tracking-[0.16em] text-[#647067]">Independent campaign concept · Footwear</p>
            <h1 className="font-display mt-6 text-[clamp(4.25rem,11vw,10rem)] font-medium leading-[0.83] tracking-[-0.08em]">Move<br />Softly<span className="text-[#8F9F7A]">.</span></h1>
          </div>
          <p className="max-w-md text-xl leading-snug tracking-[-0.025em] md:text-2xl">Good enough to choose for its look. Comfortable enough to forget you&apos;re wearing it.</p>
        </div>
        <div className="mt-12 md:mt-16">
          <CampaignImage src={campaignHero} alt="The two Move Softly protagonists walk through the city in coordinated cream and olive footwear." sizes="(max-width: 1280px) 100vw, 1280px" priority />
        </div>
        <div className="mt-10 grid gap-5 border-t border-[#263B30]/20 pt-5 text-sm sm:grid-cols-3">
          <p><span className="block uppercase tracking-[0.12em] text-[#647067]">Role</span><span className="mt-2 block">Strategy, campaign idea, visual direction</span></p>
          <p><span className="block uppercase tracking-[0.12em] text-[#647067]">Status</span><span className="mt-2 block">Self initiated concept; informed by consumer research</span></p>
          <p><span className="block uppercase tracking-[0.12em] text-[#647067]">Core thought</span><span className="mt-2 block">Comfort through the day, not just relief at its end</span></p>
        </div>
      </section>

      <section id="where-the-idea-began" aria-labelledby="move-idea-title" className="scroll-mt-16 border-y border-[#263B30]/15 bg-[#EAE8DB] px-6 py-12 md:px-10 md:py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-sm uppercase tracking-[0.16em] text-[#647067]">Where the idea began</p>
            <h2 id="move-idea-title" className="font-display mt-3 max-w-[15ch] text-[clamp(2.4rem,4.4vw,4.25rem)] leading-[0.99] tracking-[-0.06em]">The best shoes let you get on with your day.</h2>
          </div>
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-[#4D5D52]">
            <p>Working in footwear retail, I saw customers drawn to style. I also noticed a smaller group looking for something they could wear for hours without thinking about their feet.</p>
            <p>That observation led to a question: why does taking shoes off at the end of a long day so often feel like the first moment of comfort?</p>
            <p className="border-l-2 border-[#8F9F7A] pl-4 text-sm leading-relaxed text-[#647067]">In an online convenience survey, 68% chose comfort as the deciding factor in their last everyday shoe purchase, 82% felt relief taking shoes off after a long day, and 50% found it difficult to meet both their style and comfort needs.</p>
          </div>
        </div>
      </section>

      <section id="the-strategic-shift" aria-labelledby="move-shift-title" className="mx-auto max-w-7xl scroll-mt-16 px-6 py-12 md:px-10 md:py-16">
        <p className="text-sm uppercase tracking-[0.16em] text-[#647067]">The strategic shift</p>
        <div className="mt-5 grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="border-t border-[#263B30]/20 pt-4">
            <p className="text-sm uppercase tracking-[0.14em] text-[#647067]">From</p>
            <p className="font-display mt-2 max-w-[17ch] text-[clamp(1.8rem,3.1vw,2.6rem)] leading-[1.06] tracking-[-0.045em] text-[#4D5D52]">Relief at the end of the day.</p>
          </div>
          <div className="border-t-2 border-[#8F9F7A] pt-4">
            <p className="text-sm uppercase tracking-[0.14em] text-[#647067]">To</p>
            <h2 id="move-shift-title" className="font-display mt-2 max-w-[16ch] text-[clamp(2.55rem,5.2vw,5rem)] leading-[0.94] tracking-[-0.065em]">Comfort that doesn&apos;t clock out.</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#4D5D52]">Move Softly makes all day comfort visible through the ordinary pace of life. The shoe needs to be desirable on sight; its quiet reliability becomes clear as the same pair stays with someone from morning to evening.</p>
            <p className="mt-3 text-sm leading-relaxed text-[#647067]">In the consumer survey, 41% selected this line, the highest share.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#263B30] px-6 py-20 text-[#F5F2EA] md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <p className="text-sm uppercase tracking-[0.16em] text-[#F5F2EA]/60">One visual world</p>
            <div>
              <h2 className="font-display max-w-4xl text-[clamp(2.8rem,5.5vw,5.5rem)] leading-[0.98] tracking-[-0.06em]">Different days. The same feeling.</h2>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#F5F2EA]/75">Two recurring protagonists, one man and one woman, carry the campaign across its executions. A story that follows a single day stays with one person throughout; other placements can feature the other protagonist.</p>
            </div>
          </div>
          <div className="mt-16 grid gap-8 border-t border-white/20 pt-7 md:grid-cols-3">
            <div><h3 className="text-lg font-medium">Recognisable people</h3><p className="mt-3 leading-relaxed text-[#F5F2EA]/70">Keep each person&apos;s styling and appearance consistent when they return.</p></div>
            <div><h3 className="text-lg font-medium">A consistent shoe</h3><p className="mt-3 leading-relaxed text-[#F5F2EA]/70">Use the same appealing footwear design across the campaign, visible without becoming a catalogue shot.</p></div>
            <div><h3 className="text-lg font-medium">A changing city</h3><p className="mt-3 leading-relaxed text-[#F5F2EA]/70">Lived in urban spaces, green and cream tones, and changing daylight connect the images.</p></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <p className="text-sm uppercase tracking-[0.16em] text-[#647067]">The narrative</p>
          <div>
            <h2 className="font-display text-[clamp(2.8rem,5.5vw,5.5rem)] leading-[0.98] tracking-[-0.06em]">A day in the same pair.</h2>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[#4D5D52]">One protagonist carries this sequence through the day. Each frame uses the same landscape format; the changing pace and surroundings do the storytelling.</p>
          </div>
        </div>
        <div className="mt-16 space-y-20 md:space-y-28">
          {moments.map((moment) => (
            <article key={moment.time} className="grid gap-7 border-t border-[#263B30]/20 pt-6 lg:grid-cols-[0.35fr_1fr] lg:gap-14">
              <div>
                <p className="text-sm uppercase tracking-[0.16em] text-[#647067]">{moment.time}</p>
                <h3 className="font-display mt-4 text-3xl tracking-[-0.05em] md:text-4xl">{moment.title}</h3>
                <p className="mt-5 max-w-sm leading-relaxed text-[#4D5D52]">{moment.copy}</p>
              </div>
              <CampaignImage src={moment.image} alt={moment.alt} />
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#EAE8DB] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <p className="text-sm uppercase tracking-[0.16em] text-[#647067]">The campaign in use</p>
            <div>
              <h2 className="font-display text-[clamp(2.8rem,5.5vw,5.5rem)] leading-[0.98] tracking-[-0.06em]">One idea, adapted to the space.</h2>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[#4D5D52]">The continuous day stays with one person. These individual placements can rotate between the two protagonists while keeping the shoe, colour and city consistent.</p>
            </div>
          </div>
          <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-14">
            <div>
              <CampaignImage src={emailHero} alt="Move Softly email campaign visual with a woman walking in cream and olive shoes and the line Comfort that doesn't clock out." sizes="(max-width: 1024px) 100vw, 720px" />
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#647067]">A first impression that makes the footwear desirable before explaining the comfort promise.</p>
            </div>
            <div className="max-w-lg lg:ml-auto">
              <CampaignImage src={socialFrame} alt="The male protagonist walks through a busy station in the cream and olive shoes." sizes="(max-width: 1024px) 100vw, 520px" />
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#647067]">A closer expression that feels like a still from the same campaign.</p>
            </div>
          </div>
          <div className="mt-14 border-t border-[#263B30]/20 pt-10">
            <CampaignImage src={undergroundPoster} alt="A Move Softly advertisement on a London Underground platform showing the female protagonist and the line Comfort that doesn't clock out." sizes="(max-width: 1280px) 100vw, 1280px" />
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#647067]">The message appears where people are already moving through a long day.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#263B30] px-6 py-20 text-center text-[#F5F2EA] md:px-10 md:py-28">
        <h2 className="font-display mx-auto max-w-5xl text-[clamp(3.2rem,7vw,7rem)] leading-[0.94] tracking-[-0.07em]">Comfort that doesn&apos;t clock out.</h2>
        <p className="mx-auto mt-7 max-w-xl text-lg text-[#F5F2EA]/70">Made to move through the full rhythm of real life.</p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm">
          <a href="/presentations/move-softly.pdf" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center border-b border-white/60 hover:border-white">Original concept presentation (PDF)</a>
          <Link href="/work/aldi" className="inline-flex min-h-11 items-center border-b border-white/35 hover:border-white">Previous work</Link>
          <Link href="/work/thorntons" className="inline-flex min-h-11 items-center border-b border-white/35 hover:border-white">Next work</Link>
        </div>
      </section>
      <CaseStudyContact />
    </main>
  );
}
