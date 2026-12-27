import Link from "next/link";
import type { Metadata } from "next";
import { CaseStudyHero } from "@/components/CaseStudyHero";
import { CaseStudyImage } from "@/components/CaseStudyImage";
import { CaseStudyNav } from "@/components/CaseStudyNav";
import { HeroFilmFrames } from "@/components/HeroFilmFrames";
import { AldiStrategySequence } from "@/components/AldiStrategySequence";
import { SiteHeader } from "@/components/SiteHeader";
import { CaseStudyContact } from "@/components/CaseStudyContact";

export const metadata: Metadata = {
  title: "Care, Not Compromise",
  description:
    "An independent project exploring how Aldi UK could build customer loyalty without a loyalty programme.",
  alternates: { canonical: "/work/aldi" },
  openGraph: { url: "/work/aldi", images: [{ url: "/work/aldi/opengraph-image", width: 1200, height: 630, alt: "Aldi UK strategy concept by Adhvaid MV" }] },
  twitter: { card: "summary_large_image", images: ["/work/aldi/opengraph-image"] },
};

const navigation = [
  { label: "Overview", href: "#overview" },
  { label: "Challenge", href: "#challenge" },
  { label: "Insight", href: "#insight" },
  { label: "Strategy", href: "#strategy" },
  { label: "Big Idea", href: "#big-idea" },
  { label: "In practice", href: "#expressions" },
  { label: "Journey", href: "#journey" },
  { label: "Reflection", href: "#reflection" },
];

export default function AldiCaseStudy() {
  return (
    <main className="aldi-case-study min-h-screen bg-[#FAFAF8] text-[#111111]">
      <SiteHeader />

      <CaseStudyHero
        eyebrow="Aldi UK · Independent Concept Project"
        title={
          <>
            Care,
            <br />
            {" "}
            Not Compromise
          </>
        }
        summary="Could Aldi build a stronger connection with its customers without introducing a loyalty programme?"
        imageSrc="/images/aldi/aldi-cover.png"
        imageAlt="A parent helping their child at a kitchen table beside an Aldi shopping bag"
        meta="Brand Strategy · Customer Experience · Campaign Concepts"
        disclaimer="Not affiliated with or endorsed by Aldi."
      />

      <CaseStudyNav items={navigation} />

      <article className="mx-auto max-w-7xl space-y-20 px-6 pb-20 pt-16 md:space-y-28 md:px-10 md:pb-28 md:pt-20">
        <section id="overview" className="case-study-anchor">
          <div className="flex items-baseline justify-between gap-4 border-t border-[#111111]/15 pt-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#6B6B6B] md:text-sm">
              Project Overview
            </p>
            
          </div>

          <h2 className="font-display mt-14 max-w-[68rem] text-[3rem] font-medium leading-[0.9] tracking-[-0.065em] md:mt-24 md:text-[6.5rem]">
            Loyalty without a loyalty programme.
          </h2>

          <div className="mt-12 max-w-2xl md:mt-16">
            <p className="text-xl leading-[1.5] text-[#2E2E2B] md:text-2xl">
              Aldi is a discount supermarket chain best known for its affordable groceries. In the UK, its approach to value does not rely on a traditional points-based loyalty programme.
            </p>

            <p className="mt-6 text-lg leading-relaxed text-[#5F5F5A]">
              I wanted to explore whether small, meaningful changes to the way people experience Aldi could make customers feel that the brand is on their side.
            </p>
          </div>

          <dl className="mt-16 grid border-t border-[#111111]/15 md:mt-24 md:grid-cols-3">
            <div className="pt-8 md:pr-10">
              <dt className="text-xs uppercase tracking-[0.18em] text-[#8A8A84]">
                My role
              </dt>
              <dd className="mt-5 text-[1.1rem] leading-[1.5] text-[#2E2E2B]">
                Brand research, strategy and development of the campaign and shopping experience concepts.
              </dd>
            </div>

            <div className="border-t border-[#111111]/12 pt-8 md:border-l md:border-t-0 md:px-10">
              <dt className="text-xs uppercase tracking-[0.18em] text-[#8A8A84]">
                My approach
              </dt>
              <dd className="mt-5 max-w-xs text-[1.1rem] leading-[1.5] text-[#2E2E2B]">
                Reviewed existing research and Aldi&apos;s communication, then developed and explored an idea.
              </dd>
            </div>

            <div className="border-t border-[#111111]/12 pt-8 md:border-l md:border-t-0 md:pl-10">
              <dt className="text-xs uppercase tracking-[0.18em] text-[#8A8A84]">
                What I created
              </dt>
              <dd className="mt-5 text-[1.1rem] leading-[1.5] text-[#2E2E2B]">
                Concepts for a receipt, savings app, in-store messaging, a film and social media.
              </dd>
            </div>
          </dl>
        </section>

        <section
          id="challenge"
          className="case-study-anchor"
        >
          <div className="flex items-baseline justify-between gap-4 border-t border-[#111111]/15 pt-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#6B6B6B] md:text-sm">
              The Challenge
            </p>
            
          </div>

          <h2 className="font-display mt-14 max-w-[56rem] text-[2.4rem] font-medium leading-[0.98] tracking-[-0.055em] md:mt-20 md:text-[4rem]">
            How could Aldi give people another reason to keep coming back, beyond low prices?
          </h2>

          <p className="mt-10 max-w-2xl text-xl leading-[1.5] text-[#2E2E2B] md:mt-12 md:text-2xl">
            Many supermarkets use loyalty cards, points and member discounts to encourage people to return. Aldi takes a simpler approach: offering low prices to everyone. The challenge was to build on that approach, not change it. Could Aldi give customers a more personal reason to return?
          </p>

          <p className="mt-4 max-w-2xl text-sm text-[#6B6B6B]"><a className="underline underline-offset-4" href="https://www.aldi.co.uk/save" target="_blank" rel="noopener noreferrer">See how Aldi communicates its savings ↗</a></p>

          <div className="mx-auto mt-16 grid max-w-5xl gap-10 border-y border-[#111111]/15 py-10 text-center md:mt-24 md:grid-cols-[0.65fr_1.35fr] md:items-center md:gap-16 md:text-left">
            <div className="flex flex-col items-center md:items-start">
              <p className="font-display text-[4.5rem] font-medium leading-none tracking-[-0.075em] md:text-[7rem]">
                78%
              </p>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#6B6B6B]">
                of shoppers feeling most financially pressured said they were
                actively buying cheaper groceries.
              </p>
              <a className="mt-3 text-xs uppercase tracking-[0.12em] text-[#8A8A84] underline underline-offset-4" href="https://www.kantar.com/uki/inspiration/fmcg/2024-wp-easter-sales-spring-early" target="_blank" rel="noopener noreferrer">
                Kantar Worldpanel LinkQ, January 2024 ↗
              </a>
            </div>

            <div className="grid gap-8 text-left sm:grid-cols-[1fr_auto_1fr] sm:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#6B6B6B]">
                  What Aldi offers
                </p>
                <p className="mt-4 leading-relaxed">
                  Affordable groceries and money left over after the shop.
                </p>
              </div>

              <p
                aria-hidden="true"
                className="justify-self-center text-2xl text-[#8A8A84] sm:rotate-[-90deg]"
              >
                ↓
              </p>

              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#6B6B6B]">
                  The opportunity
                </p>
                <p className="mt-4 leading-relaxed">
                  Helping customers see what that money could do for them.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="insight"
          className="case-study-anchor bg-[#F1F0EB] px-6 py-16 md:px-14 md:py-24"
        >
          <div className="section-heading-grid grid gap-10 md:grid-cols-[minmax(0,0.72fr)_minmax(0,1.8fr)]">
            <p className="section-eyebrow text-xs uppercase tracking-[0.18em] text-[#6B6B6B] md:text-sm">
              The idea behind saving
            </p>

            <div className="max-w-5xl">
              <p className="font-display text-4xl font-medium leading-[1.02] tracking-[-0.055em] md:text-6xl">
                Saving isn&apos;t always about spending less.
              </p>

              <p className="mt-8 font-display text-4xl font-medium leading-[1.02] tracking-[-0.055em] text-[#65655F] md:text-6xl">
                Sometimes it&apos;s about having more for something else.
              </p>
            </div>
          </div>

          <div className="-mx-6 mt-14 bg-[#E4E2D8] px-6 py-9 md:-mx-14 md:px-14 md:py-12">
            <div className="grid gap-9 md:grid-cols-[minmax(0,0.72fr)_minmax(0,1.8fr)]">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#6B6B6B]">
                  What savings can mean
                </p>
              </div>

              <div>
                <p className="font-display max-w-3xl text-3xl font-medium leading-tight tracking-[-0.045em] md:text-4xl">
                  A few pounds saved on groceries could make a difference elsewhere.
                </p>

                <div className="mt-9 grid gap-x-8 gap-y-0 sm:grid-cols-2">
                  {[
                    "A day out with the family",
                    "A child’s school trip",
                    "Something you’ve been saving for",
                    "A little money set aside for later",
                  ].map((observation) => (
                    <div
                      key={observation}
                      className="flex min-h-20 items-center gap-6 border-t border-[#111111]/15"
                    >
                      <p className="text-sm text-[#4F4F4A]">{observation}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-9 max-w-2xl text-lg leading-relaxed text-[#5F5F5A]">
                  Everyone has their own reasons for saving. Aldi doesn&apos;t need to know those reasons to help people make the most of what they save.
                </p>
              </div>
            </div>
          </div>
        </section>

        <AldiStrategySequence />

        <section id="expressions" className="case-study-anchor">
          <div className="section-heading-grid grid gap-10 md:grid-cols-[minmax(0,0.72fr)_minmax(0,1.8fr)]">
            <p className="section-eyebrow text-xs uppercase tracking-[0.18em] text-[#6B6B6B] md:text-sm">
              How it works
            </p>

            <div>
              <h2 className="font-display max-w-4xl text-4xl font-medium leading-[1.02] tracking-[-0.055em] md:text-6xl">
                Small changes to everyday shopping.
              </h2>

              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[#6B6B6B]">
                The idea is more than an advertising campaign. I explored how it could work in a receipt, an app, in stores, and through the stories Aldi tells in film and social media.
              </p>
            </div>
          </div>

          <div className="mt-14 space-y-20 md:space-y-28">
            <section className="grid gap-10 md:grid-cols-12 md:items-center">
              <div className="md:col-span-5">
                <p className="text-xs uppercase tracking-[0.14em] text-[#6B6B6B]">
                  01 · Receipt
                </p>
                <h3 className="font-display mt-5 text-4xl font-medium leading-tight tracking-[-0.05em] md:text-5xl">
                  Show customers what they saved.
                </h3>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#6B6B6B]">
                  Alongside the amount paid, the receipt would show how much the customer saved in total by shopping at Aldi compared with equivalent products at another named supermarket. A short message would remind them that the money they saved is theirs to put towards whatever matters to them.
                </p>
              </div>

              <div className="flex min-h-[520px] items-center justify-center bg-[#E8E5DB] p-8 md:col-span-7 md:p-14">
                <div className="w-full max-w-sm bg-[#FFFEFA] px-8 py-10 text-center">
                  <p className="text-sm font-bold tracking-[0.18em]">ALDI</p>
                  <div className="my-8 border-y border-dashed border-[#111111]/30 py-7">
                    <p className="text-xs uppercase tracking-[0.14em] text-[#6B6B6B]">
                      Today&apos;s saving
                    </p>
                    <p className="font-display mt-3 text-5xl font-medium tracking-[-0.06em]">
                      £8.40
                    </p>
                  </div>
                  <p className="font-display text-2xl font-medium leading-tight tracking-[-0.04em]">
                    More room for
                    <br />
                    whatever matters next.
                  </p>
                  <p className="mt-8 text-[0.65rem] uppercase tracking-[0.16em] text-[#8A8A84]">
                    Care, Not Compromise
                  </p>
                </div>
              </div>
            </section>

            <section className="grid gap-10 md:grid-cols-12 md:items-center">
              <div className="order-2 grid gap-5 bg-[#E8E5DB] p-7 sm:grid-cols-2 md:order-1 md:col-span-7 md:p-10">
                <div className="min-h-[420px] bg-[#102A43] p-7 text-[#F8F7F2]">
                  <p className="text-xs uppercase tracking-[0.14em] text-white/60">
                    Your savings
                  </p>
                  <p className="mt-2 text-sm text-white/70">This month</p>
                  <p className="font-display mt-12 text-6xl font-medium tracking-[-0.07em]">
                    £32.60
                  </p>
                  <div className="mt-28 border-t border-white/20 pt-5">
                    <p className="text-sm text-white/70">Over six months</p>
                    <p className="mt-2 text-2xl font-medium">£186.40</p>
                  </div>
                </div>

                <div className="min-h-[420px] bg-[#FFFEFA] p-7">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#6B6B6B]">
                    What matters to you?
                  </p>
                  <p className="font-display mt-8 text-3xl font-medium leading-tight tracking-[-0.045em]">
                    What are you saving for?
                  </p>
                  <div className="mt-16 space-y-3 text-sm">
                    <p className="border-b border-[#111111]/15 pb-3">Family</p>
                    <p className="border-b border-[#111111]/15 pb-3">
                      Future plans
                    </p>
                    <p className="border-b border-[#111111]/15 pb-3">
                      Personal goals
                    </p>
                  </div>
                </div>
              </div>

              <div className="order-1 md:order-2 md:col-span-5">
                <p className="text-xs uppercase tracking-[0.14em] text-[#6B6B6B]">
                  02 · App Experience
                </p>
                <h3 className="font-display mt-5 text-4xl font-medium leading-tight tracking-[-0.05em] md:text-5xl">
                  See the savings add up.
                </h3>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#6B6B6B]">
                  An app could add up the basket savings from each shopping trip so customers can see how much they have saved over time. They could also choose a personal goal and see how much their savings could contribute to it. No points to collect or rewards to redeem.
                </p>
              </div>
            </section>

            <section>
              <div className="grid gap-x-10 md:grid-cols-12">
                <p className="text-xs uppercase tracking-[0.14em] text-[#6B6B6B] md:col-span-12">
                  03 · In-store
                </p>
                <h3 className="font-display mt-5 text-4xl font-medium leading-tight tracking-[-0.05em] md:col-span-5 md:text-5xl">
                  A little encouragement in the store.
                </h3>
                <p className="mt-10 max-w-2xl text-lg leading-relaxed text-[#6B6B6B] md:col-span-7 md:mt-9">
                  Small messages around the store would remind people that an affordable shop can leave more room in their budget for other things. Prices would still be easy to find, and the messages would not get in the way of shopping.
                </p>
              </div>

              <div className="mt-12 grid gap-4 md:grid-cols-12 md:gap-5">
                {/* Dominant statement — the one you read first. Quiet setup,
                    bold payoff, centred so the space reads as intentional. */}
                <div className="flex min-h-[300px] flex-col justify-center bg-[#102A43] p-8 text-[#F8F7F2] md:col-span-8 md:min-h-[460px] md:p-14">
                  <p className="font-display text-2xl font-normal leading-[1.05] tracking-[-0.02em] text-white/40 md:text-[1.75rem]">
                    Good food today.
                  </p>
                  <p className="font-display mt-1 text-[2.6rem] font-medium leading-[0.94] tracking-[-0.05em] md:mt-2 md:text-[4.25rem]">
                    More room tomorrow.
                  </p>
                </div>

                {/* Secondary — smaller, cream, clearly subordinate */}
                <div className="flex min-h-[220px] flex-col justify-center bg-[#E8E5DB] p-8 text-[#111111] md:col-span-4 md:min-h-[460px] md:p-11">
                  <p className="font-display text-lg font-normal leading-[1.05] tracking-[-0.02em] text-[#6B6B6B] md:text-xl">
                    Value that leaves
                  </p>
                  <p className="font-display mt-1 text-[2rem] font-medium leading-[0.98] tracking-[-0.045em] md:mt-2 md:text-[2.6rem]">
                    space for what matters.
                  </p>
                </div>

                {/* Closing line — full width, inline emphasis */}
                <div className="flex min-h-[150px] items-center bg-[#102A43] p-8 text-[#F8F7F2] md:col-span-12 md:min-h-[190px] md:p-14">
                  <p className="font-display text-[2rem] font-medium leading-[1] tracking-[-0.045em] md:text-[3rem]">
                    <span className="font-normal text-white/40">
                      Your choices create{" "}
                    </span>
                    more than savings.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <div className="grid gap-10 md:grid-cols-12">
                <div className="md:col-span-5">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#6B6B6B]">
                    04 · Hero Film
                  </p>
                  <h3 className="font-display mt-5 text-4xl font-medium leading-tight tracking-[-0.05em] md:text-5xl">
                    The yes that matters.
                  </h3>
                  <p className="mt-6 max-w-md text-lg leading-relaxed text-[#6B6B6B]">
                    The film tells the story of a parent making small, careful choices while shopping, and how those savings help them say yes to a child&apos;s school trip.
                  </p>
                </div>

                <div className="md:col-span-7">
                  <div className="mt-9">
                    <HeroFilmFrames />
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div className="grid gap-10 md:grid-cols-12 md:items-end">
                <div className="md:col-span-5">
                  <CaseStudyImage
                    src="/images/aldi/aldi-everyday-2.webp"
                    alt="A quiet family moment at home"
                    className="aspect-[3/4]"
                  />
                </div>

                <div className="md:col-span-7 md:pb-4">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#6B6B6B]">
                    05 · Social
                  </p>
                  <p className="font-display max-w-2xl text-3xl font-medium leading-tight tracking-[-0.045em] md:text-5xl">
                    Small choices. More room for the moments that matter.
                  </p>
                  <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#6B6B6B]">
                    Social posts would tell simple stories about everyday life and the things people might make possible by saving a little on their groceries.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </section>

        <section
          id="journey"
          className="case-study-anchor"
        >
          <div className="section-heading-grid grid gap-10 md:grid-cols-[minmax(0,0.72fr)_minmax(0,1.8fr)]">
            <p className="section-eyebrow text-xs uppercase tracking-[0.18em] text-[#6B6B6B] md:text-sm">
              The shopping journey
            </p>

            <h2 className="font-display max-w-4xl text-4xl font-medium leading-[1.02] tracking-[-0.055em] md:text-6xl">
              How it fits into a normal shopping trip.
            </h2>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden bg-[#111111]/15 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                number: "01",
                phase: "Before the shop",
                action: "See what saving can mean",
                description:
                  "Films and social posts show what everyday savings could help make possible.",
                touchpoint: "Campaign + Social",
              },
              {
                number: "02",
                phase: "During the shop",
                action: "Shop as usual",
                description:
                  "Small reminders in the store sit alongside the usual low prices.",
                touchpoint: "In-store",
              },
              {
                number: "03",
                phase: "At checkout",
                action: "See the saving",
                description:
                  "The receipt tells customers how much they saved on their shop.",
                touchpoint: "Receipt",
              },
              {
                number: "04",
                phase: "After the shop",
                action: "Watch savings add up",
                description:
                  "Customers can see their savings over time and link them to a personal goal in the app.",
                touchpoint: "App experience",
              },
            ].map(({ number, phase, action, description, touchpoint }) => (
              <article
                key={number}
                className="flex min-h-72 flex-col bg-[#E9E7DE] p-7 md:p-8"
              >
                <div className="flex items-center justify-between gap-5 text-xs uppercase tracking-[0.12em] text-[#6B6B6B]">
                  <p>{number}</p>
                  <p>{phase}</p>
                </div>

                <h3 className="font-display mt-12 text-3xl font-medium leading-tight tracking-[-0.045em] md:min-h-[2.5em]">
                  {action}
                </h3>
                <p className="mt-5 text-sm leading-relaxed text-[#5F5F5A]">
                  {description}
                </p>

                <p className="mt-auto border-t border-[#111111]/15 pt-5 text-xs uppercase tracking-[0.12em] text-[#6B6B6B]">
                  {touchpoint}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="reflection"
          className="case-study-anchor bg-[#F1F0EB] px-6 py-16 md:px-14 md:py-24"
        >
          <p className="text-xs uppercase tracking-[0.18em] text-[#6B6B6B] md:text-sm">
            Reflection
          </p>

          <h2 className="font-display mt-8 max-w-4xl text-4xl font-medium leading-[1.02] tracking-[-0.055em] md:text-5xl">
            Building loyalty through the shopping experience.
          </h2>

          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-[#5F5F5A]">
            I wanted to build on what Aldi already does well, rather than ask the brand to change its business model. The aim is for customers to feel supported in their day-to-day lives, not to give them another reason to spend money.
          </p>

          <div className="mt-14 grid gap-8 border-t border-[#111111]/15 pt-7 md:grid-cols-3">
            <div>
              <h3 className="text-xs uppercase tracking-[0.14em] text-[#6B6B6B]">
                What I wanted to keep
              </h3>
              <p className="mt-4 leading-relaxed">
                Affordable groceries and a simple shopping experience remain at the heart of the brand.
              </p>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.14em] text-[#6B6B6B]">
                What I had to consider
              </h3>
              <p className="mt-4 leading-relaxed">
                People save for different reasons. The campaign should leave them free to decide what their own savings mean.
              </p>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.14em] text-[#6B6B6B]">
                What I would test
              </h3>
              <p className="mt-4 leading-relaxed">
                I would speak to shoppers about what saving means to them, then test whether the new receipt feels more helpful and makes Aldi feel more trustworthy than a receipt showing only the price.
              </p>
            </div>
          </div>

          <p className="mt-12 max-w-2xl text-lg font-medium leading-relaxed tracking-[-0.02em]">
            A loyalty programme can reward a purchase. I wanted to explore whether the shopping experience itself could give customers a reason to feel loyal.
          </p>
        </section>

        <section className="pb-4 pt-8 text-center">
          <p className="font-display mx-auto max-w-5xl text-4xl font-medium leading-[1.03] tracking-[-0.055em] md:text-7xl">
            A reason to come back.
          </p>
          <p className="font-display mx-auto mt-6 max-w-5xl text-4xl font-medium leading-[1.03] tracking-[-0.055em] text-[#6B6B6B] md:text-7xl">
            Because Aldi has your back.
          </p>

          <p className="mt-12 text-xs uppercase tracking-[0.18em] text-[#6B6B6B]">
            Care, Not Compromise
          </p>

          <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-9">
            <a
              href="/presentations/aldi-brand-strategy-deck.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-3 border-b border-[#111111] py-2 text-sm font-medium"
            >
              Open strategy deck (PDF, new tab) <span aria-hidden="true">↗</span>
            </a>

            <a href="/presentations/aldi-brand-strategy-deck.pdf" download="Adhvaid-MV-Aldi-Strategy.pdf" className="inline-flex min-h-11 items-center gap-3 border-b border-[#111111]/35 py-2 text-sm text-[#6B6B6B]">
              Download deck (PDF) <span aria-hidden="true">↓</span>
            </a>

            <Link
              href="/work/move-softly"
              className="inline-flex min-h-11 items-center gap-3 border-b border-[#111111]/35 py-2 text-sm text-[#6B6B6B] transition-colors hover:text-[#111111]"
            >
              Next investigation <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </article>
      <CaseStudyContact />
    </main>
  );
}
