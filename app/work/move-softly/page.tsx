import Link from "next/link";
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

type Shape = "landscape" | "portrait" | "banner";

function ImageSpace({ title, description, shape = "landscape" }: { title: string; description: string; shape?: Shape }) {
  const ratio = { landscape: "aspect-[16/10]", portrait: "aspect-[4/5]", banner: "aspect-[2/1]" }[shape];
  const format = { landscape: "16:10 landscape", portrait: "4:5 portrait", banner: "2:1 wide" }[shape];
  return (
    <figure className="min-w-0">
      <div className={`relative flex ${ratio} min-h-64 w-full flex-col justify-between overflow-hidden border border-[#263B30]/20 bg-[#E2E5D8] p-5 text-[#263B30] sm:p-8`}>
        <div className="pointer-events-none absolute inset-3 border border-[#263B30]/10 sm:inset-5" aria-hidden="true" />
        <p className="relative text-sm uppercase tracking-[0.14em] text-[#5B6C5E]">Image space · {format}</p>
        <div className="relative max-w-lg">
          <p className="font-display text-2xl leading-tight tracking-[-0.04em] sm:text-3xl">{title}</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#536355] sm:text-base">{description}</p>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-[#647067]">Visual to be added</figcaption>
    </figure>
  );
}

const moments = [
  {
    time: "Morning",
    title: "The first step",
    copy: "The day starts before it has found its pace. The shoe belongs in the scene as something worth wearing, with comfort already present.",
    brief: "City morning in motion. Establish the chosen protagonist and the footwear that will appear in the next two frames.",
  },
  {
    time: "Afternoon",
    title: "The long stretch",
    copy: "Plans overlap, hours pass and the person keeps moving. We see the demands of the day without turning discomfort into a spectacle.",
    brief: "The same person and shoes later in the day. Change the light and pace while preserving the visual identity of the first frame.",
  },
  {
    time: "Evening",
    title: "Still going",
    copy: "The day settles, but the promise has not worn off. The final frame lets endurance feel natural rather than asking for a dramatic reveal.",
    brief: "The same protagonist and footwear at dusk. A calmer setting and warmer light complete this continuous day.",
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
          <ImageSpace title="Campaign hero" description="A cinematic city frame with one of the recurring protagonists. Show the shoe clearly and leave calm space for the campaign line." />
        </div>
        <div className="mt-10 grid gap-5 border-t border-[#263B30]/20 pt-5 text-sm sm:grid-cols-3">
          <p><span className="block uppercase tracking-[0.12em] text-[#647067]">Role</span><span className="mt-2 block">Strategy, campaign idea, visual direction</span></p>
          <p><span className="block uppercase tracking-[0.12em] text-[#647067]">Status</span><span className="mt-2 block">Self initiated concept; audience hypothesis to validate</span></p>
          <p><span className="block uppercase tracking-[0.12em] text-[#647067]">Core thought</span><span className="mt-2 block">Comfort through the day, not just relief at its end</span></p>
        </div>
      </section>

      <section className="border-y border-[#263B30]/15 bg-[#EAE8DB] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <p className="text-sm uppercase tracking-[0.16em] text-[#647067]">Where the idea began</p>
          <div>
            <h2 className="font-display max-w-4xl text-[clamp(2.8rem,5.5vw,5.5rem)] leading-[0.98] tracking-[-0.06em]">The best shoes let you get on with your day.</h2>
            <div className="mt-10 grid gap-6 text-lg leading-relaxed text-[#4D5D52] md:grid-cols-2">
              <p>Working in footwear retail, I saw customers drawn to style. I also noticed a smaller group looking for something they could wear for hours without thinking about their feet.</p>
              <p>That observation led to a question: why does taking shoes off at the end of a long day so often feel like the first moment of comfort?</p>
            </div>
            <p className="mt-8 border-l-2 border-[#8F9F7A] pl-5 text-sm leading-relaxed text-[#647067]">This is a starting observation from retail experience, not a measured consumer insight. Research would test how widely people share it.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <p className="text-sm uppercase tracking-[0.16em] text-[#647067]">The strategic shift</p>
        <div>
          <p className="text-lg text-[#647067]">From: finally comfortable when the day is over.</p>
          <h2 className="font-display mt-6 max-w-4xl text-[clamp(3rem,6.5vw,6.5rem)] leading-[0.92] tracking-[-0.07em]">To: comfort that doesn&apos;t clock out.</h2>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#4D5D52]">Move Softly makes all day comfort visible through the ordinary pace of life. The shoe needs to be desirable on sight; its quiet reliability becomes clear as the same pair stays with someone from morning to evening.</p>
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
            <div><h3 className="text-lg font-medium">A changing city</h3><p className="mt-3 leading-relaxed text-[#F5F2EA]/70">Lived in urban spaces, green and cream tones, and light moving from morning to dusk connect the images.</p></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <p className="text-sm uppercase tracking-[0.16em] text-[#647067]">The narrative</p>
          <div>
            <h2 className="font-display text-[clamp(2.8rem,5.5vw,5.5rem)] leading-[0.98] tracking-[-0.06em]">A day in the same pair.</h2>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[#4D5D52]">One protagonist carries this sequence from morning to evening. Each frame uses the same landscape format, so the changing light and surroundings do the storytelling.</p>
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
              <ImageSpace title={moment.title} description={moment.brief} />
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
              <ImageSpace title="Email hero" description="A wide cinematic frame with room for the campaign line. Product and setting must read clearly in desktop and mobile crops." />
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#647067]">A first impression that makes the footwear desirable before explaining the comfort promise.</p>
            </div>
            <div className="max-w-lg lg:ml-auto">
              <ImageSpace title="Social frame" description="A vertical moment from another day. Use the second protagonist here; preserve the shoe design and visual treatment." shape="portrait" />
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#647067]">A closer expression that feels like a still from the same campaign.</p>
            </div>
          </div>
          <div className="mt-14 border-t border-[#263B30]/20 pt-10">
            <ImageSpace title="Out of home" description="A concise line and clear shoe silhouette in a transit space. Compose the scene to remain legible at a glance." shape="banner" />
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#647067]">The message appears where people are already moving through a long day.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <p className="text-sm uppercase tracking-[0.16em] text-[#647067]">What I would test</p>
        <div>
          <h2 className="font-display text-[clamp(2.8rem,5.5vw,5.5rem)] leading-[0.98] tracking-[-0.06em]">Does the promise match real life?</h2>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#4D5D52]">The retail observation gave this concept its starting point. Before a real launch, I would test when people notice their shoes during the day, how they weigh style against comfort, and whether the campaign makes them believe a shoe could deliver both.</p>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[#4D5D52]">That feedback would sharpen the audience, wording and product proof. The image spaces here outline a coherent campaign set; they do not suggest the visuals or results already exist.</p>
        </div>
      </section>

      <section className="bg-[#263B30] px-6 py-20 text-center text-[#F5F2EA] md:px-10 md:py-28">
        <h2 className="font-display mx-auto max-w-5xl text-[clamp(3.2rem,7vw,7rem)] leading-[0.94] tracking-[-0.07em]">Comfort that doesn&apos;t clock out.</h2>
        <p className="mx-auto mt-7 max-w-xl text-lg text-[#F5F2EA]/70">Made to move through the full rhythm of real life.</p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm">
          <a href="/presentations/move-softly.pdf" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center border-b border-white/60 hover:border-white">Original concept presentation (PDF)</a>
          <Link href="/work/aldi" className="inline-flex min-h-11 items-center border-b border-white/35 hover:border-white">Previous investigation</Link>
          <Link href="/work/thorntons" className="inline-flex min-h-11 items-center border-b border-white/35 hover:border-white">Next investigation</Link>
        </div>
      </section>
      <CaseStudyContact />
    </main>
  );
}
