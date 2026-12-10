"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { CaseStudyContact } from "@/components/CaseStudyContact";

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

function CocoaMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`thorntons-cocoa-mark ${className}`}
      role="img"
      aria-label="Thorntons cocoa pod mark"
    />
  );
}

export function ThorntonsExperience() {
  const rootRef = useRef<HTMLElement>(null);
  const positioningRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const sections = Array.from(root.querySelectorAll<HTMLElement>("[data-scroll-progress]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        // Let each composition complete while it is still comfortably in view.
        // The previous viewport-to-full-section calculation only reached 1 as
        // the section was leaving, which made the resolved state easy to miss.
        const travel = Math.max(rect.height - viewport, viewport);
        const rawProgress = (-rect.top + viewport * 0.15) / travel;
        const progress = clamp(rawProgress / 0.72);
        section.style.setProperty("--progress", progress.toFixed(4));
      });
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  useEffect(() => {
    const section = positioningRef.current;
    if (!section) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.style.setProperty("--positioning-reveal", "0%");
      section.classList.add("is-visible", "is-complete");
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;

      const rect = section.getBoundingClientRect();
      const viewport = window.innerHeight;
      const start = viewport * 0.2;
      const end = viewport * -0.18;
      const progress = clamp((start - rect.top) / (start - end));

      section.style.setProperty(
        "--positioning-reveal",
        `${((1 - progress) * 100).toFixed(2)}%`,
      );

      section.classList.toggle("is-visible", progress > 0.01);
      section.classList.toggle("is-complete", progress >= 0.985);
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <main ref={rootRef} className="thorntons-page">
      <div className="thorntons-shell-header">
        <SiteHeader />
      </div>

      <section className="thorntons-hero" aria-labelledby="thorntons-title">
        <div className="thorntons-hero-grain" aria-hidden="true" />
        <p className="thorntons-kicker">Thorntons / Independent speculative rebrand</p>
        <div className="thorntons-hero-mark-wrap">
          <Image
            src="/images/thorntons/thorntons-logo.png"
            width={2400}
            height={953}
            priority
            alt="Thorntons wordmark with cocoa pod symbol"
            className="thorntons-hero-mark"
          />
        </div>
        <div className="thorntons-hero-copy">
          <h1 id="thorntons-title">Can heritage feel desirable again?</h1>
          <p>Brand repositioning · Visual identity · Brand experience</p>
        </div>
      </section>

      <section className="bg-[#FAFAF8] px-6 py-8 text-[#111] md:px-12" aria-label="Project role">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm leading-relaxed text-[#666]">
            <span className="font-semibold text-[#111]">My role:</span> I developed the positioning, visual identity, packaging system and atelier concept for this independent speculative rebrand.
          </p>
          <nav className="thorntons-jump-nav" aria-label="Thorntons case study sections">
            <span>Jump to</span>
            <a href="#thinking">Thinking</a>
            <a href="#identity">Identity</a>
            <a href="#packaging">Packaging</a>
            <a href="#experience">Experience</a>
            <a href="#measurement">Measurement</a>
          </nav>
        </div>
      </section>

      <section id="thinking" className="thorntons-anchor bg-[#EDE5DD] px-6 py-16 text-[#2E1C19] md:px-12 md:py-20" aria-labelledby="thorntons-evidence-title">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.18em]">Evidence to decision</p>
          <h2 id="thorntons-evidence-title" className="mt-4 max-w-3xl text-3xl leading-tight md:text-5xl">Make the craft behind the heritage tangible.</h2>
          <div className="mt-10 grid gap-8 border-t border-[#2E1C19]/25 pt-8 md:grid-cols-3">
            <div><p className="text-xs uppercase tracking-[0.14em]">Brand evidence</p><p className="mt-3 leading-relaxed">Thorntons dates to 1911, and Ferrero highlights its chocolate making and personalised gifts. That gave me a reason to build on the craft behind the brand, rather than relying on its age alone.</p><a className="mt-3 inline-block underline underline-offset-4" href="https://www.ferrero.com/uk/en/our-brands/thorntons" target="_blank" rel="noopener noreferrer">Ferrero brand history ↗</a></div>
            <div><p className="text-xs uppercase tracking-[0.14em]">Category signal</p><p className="mt-3 leading-relaxed">Hotel Chocolat pairs in-store tastings with a look behind the scenes. I used that as a reference for letting people experience Thorntons&apos; craft, rather than just read about it.</p><a className="mt-3 inline-block underline underline-offset-4" href="https://www.hotelchocolat.com/uk/i/in-store-events.html" target="_blank" rel="noopener noreferrer">Hotel Chocolat events ↗</a></div>
            <div><p className="text-xs uppercase tracking-[0.14em]">My hypothesis and decision</p><p className="mt-3 leading-relaxed">Could making that craft more tangible increase its appeal? I kept the recognisable signature and proposed a cocoa mark, product family and participatory atelier to explore the idea.</p><p className="mt-3 text-sm opacity-75">This is a speculative direction; consumer preference would need testing.</p></div>
          </div>
        </div>
      </section>

            <section className="bg-[#F5EFE9] px-6 py-16 text-[#2E1C19] md:px-12 md:py-20" aria-labelledby="thorntons-audience-title">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-[0.14em] text-[#765D51]">Priority opportunity · A hypothesis to test</p>
          <div className="mt-5 grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-16">
            <h2 id="thorntons-audience-title" className="max-w-2xl font-serif text-4xl leading-[1.08] tracking-tight md:text-6xl">
              Make the thank-you gift feel chosen, not picked up.
            </h2>
            <p className="max-w-xl text-lg leading-relaxed">
              I would start with someone bringing chocolate to thank a host. The gift needs to feel considered, even when the purchase is simple.
            </p>
          </div>
          <div className="mt-12 grid gap-8 border-t border-[#2E1C19]/25 pt-8 md:grid-cols-3">
            <div>
              <h3 className="text-sm uppercase tracking-[0.14em] text-[#765D51]">The choice to change</h3>
              <p className="mt-3 leading-relaxed">My hypothesis: a familiar box may be easy to buy, but a host gift may send the shopper toward a specialist that makes craft and personalisation more visible. Hotel Chocolat&apos;s in-store experiences show one way the category signals craft.</p>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-[0.14em] text-[#765D51]">A reason to choose Thorntons</h3>
              <p className="mt-3 leading-relaxed">Pair the recognisable name with chocolate-making cues, a distinct gifting range and a label the buyer can personalise. Familiarity becomes the reassurance; the finishing touch makes it theirs.</p>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-[0.14em] text-[#765D51]">The strategic trade-off</h3>
              <p className="mt-3 leading-relaxed">Lead the first test with gifting, in gift-led retail displays and the online gift journey. Test the value of the personal finish before making a wider premium or pricing claim. Origins and Indulgence support the wider range.</p>
            </div>
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-[#765D51]">The audience, switching behaviour and willingness to pay are proposed assumptions. I would validate them against current packaging before treating this as a proven opportunity.</p>
        </div>
      </section>

<section
        ref={positioningRef}
        className="thorntons-positioning"
        aria-labelledby="thorntons-positioning-title"
      >
        <p className="thorntons-section-label">The positioning problem</p>
        <div className="thorntons-positioning-layout">
          <figure className="thorntons-map">
            <figcaption className="thorntons-map-caption">
              Illustrative strategy map, not measured consumer perception. The starting point and proposed direction are hypotheses to test.
            </figcaption>

            <span className="thorntons-map-axis thorntons-map-axis--x" aria-hidden="true" />
            <span className="thorntons-map-axis thorntons-map-axis--y" aria-hidden="true" />

            <span className="thorntons-map-label thorntons-map-label--traditional">Traditional</span>
            <span className="thorntons-map-label thorntons-map-label--craft">Contemporary craft</span>
            <span className="thorntons-map-label thorntons-map-label--mass">Mass</span>
            <span className="thorntons-map-label thorntons-map-label--premium">Premium</span>

            <svg
              className="thorntons-map-journey"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M 41 62 C 51 61, 64 44, 74.5 31.5" />
              <path className="thorntons-map-arrow" d="M 71.1 31.8 L 74.5 31.5 L 73.2 35.4" />
            </svg>

            <div className="thorntons-map-point thorntons-map-point--today">
              <span className="thorntons-map-dot" aria-hidden="true" />
              <p><strong>Starting hypothesis</strong><span>Familiar heritage</span></p>
            </div>
            <div className="thorntons-map-point thorntons-map-point--proposed">
              <span className="thorntons-map-dot" aria-hidden="true" />
              <p><strong>Proposed Thorntons</strong><span>Contemporary craft</span></p>
            </div>
          </figure>

          <div className="thorntons-positioning-statement">
            <h2 id="thorntons-positioning-title">
              From familiar heritage <em>to contemporary craft.</em>
            </h2>
            <p>The map shows the proposed shift in positioning. It illustrates an idea to test, not measured consumer perception.</p>
          </div>
        </div>
      </section>

      <section className="thorntons-insight">
        <p className="thorntons-section-label">Strategic interpretation</p>
        <div className="thorntons-insight-statement">
          <h2>
            Let people feel the craft
            <em>behind the familiar name.</em>
          </h2>
          <p className="thorntons-insight-copy">
            A cocoa mark anchors the identity. It carries across the packaging and into an atelier where visitors can make and personalise chocolate.
          </p>
        </div>
      </section>

      <section id="direction" className="thorntons-direction" data-scroll-progress>
        <div className="thorntons-direction-heading">
          <p className="thorntons-section-label">Creative direction</p>
          <h2>From confectionery to chocolate craft.</h2>
        </div>
        <div className="thorntons-collage" aria-label="Creative direction imagery">
          <figure className="thorntons-collage-a">
            <Image src="/images/thorntons/cocoa-pod.jpg" fill sizes="(max-width: 800px) 75vw, 34vw" alt="Cocoa pod and cocoa beans in warm low light" />
            <figcaption>Tactile</figcaption>
          </figure>
          <figure className="thorntons-collage-b">
            <Image src="/images/thorntons/dark-chocolate.jpg" fill sizes="(max-width: 800px) 70vw, 30vw" alt="Dark chocolate pieces arranged on a black surface" />
            <figcaption>Rich</figcaption>
          </figure>
          <figure className="thorntons-collage-c">
            <Image src="/images/thorntons/chocolate-still-life.jpg" fill sizes="(max-width: 800px) 65vw, 26vw" alt="Chocolate still life on a warm cream surface" />
            <figcaption>Warm</figcaption>
          </figure>
        </div>
      </section>

      <section id="identity" className="thorntons-anchor thorntons-identity" data-scroll-progress>
        <p className="thorntons-section-label">Identity idea</p>
        <h2>An identity rooted in the ingredient itself.</h2>
        <div className="thorntons-logo-stage">
          <div className="thorntons-logo-lockup">
            <Image src="/images/thorntons/thorntons-logo.png" width={2400} height={953} alt="Refined Thorntons signature with cocoa pod" />
            <Image src="/images/thorntons/thorntons-tagline.png" width={2400} height={189} alt="Chocolate Heaven since 1911" className="thorntons-identity-tagline" />
          </div>
          <p>A familiar name, given a more crafted expression.</p>
        </div>
        <div className="thorntons-symbol-grid">
          <div className="thorntons-symbol-copy">
            <p className="thorntons-section-label">The cocoa signature</p>
            <h3>From ingredient to imprint.</h3>
            <p>The symbol reconnects the finished chocolate with where its character begins.</p>
          </div>
          <div className="thorntons-symbol-stage">
            <CocoaMark className="thorntons-cocoa-svg" />
            <p className="thorntons-symbol-note">One signature, shaped by the material it meets.</p>
            <div className="thorntons-application-grid">
              <article className="thorntons-application">
                <div className="thorntons-application-surface thorntons-application-surface--engraved">
                  <Image
                    src="/images/thorntons/cocoa-engraved.png"
                    fill
                    sizes="(max-width: 800px) calc(100vw - 3rem), 24vw"
                    alt="Cocoa pod mark engraved into dark chocolate"
                  />
                </div>
                <h4>Engraved</h4>
                <p>Recessed into dark chocolate.</p>
              </article>
              <article className="thorntons-application">
                <div className="thorntons-application-surface thorntons-application-surface--embossed">
                  <Image
                    src="/images/thorntons/cocoa-embossed.png"
                    fill
                    sizes="(max-width: 800px) calc(100vw - 3rem), 24vw"
                    alt="Cocoa pod mark embossed into warm cream paper"
                  />
                </div>
                <h4>Embossed</h4>
                <p>Pressed into warm cream packaging.</p>
              </article>
              <article className="thorntons-application">
                <div className="thorntons-application-surface thorntons-application-surface--stamped">
                  <Image
                    src="/images/thorntons/cocoa-stamped.png"
                    fill
                    sizes="(max-width: 800px) calc(100vw - 3rem), 24vw"
                    alt="Cocoa pod mark stamped in brown ink on uncoated paper"
                  />
                </div>
                <h4>Stamped</h4>
                <p>Printed on an uncoated wrapper.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="thorntons-palette" aria-label="Thorntons colour palette">
        <div className="thorntons-palette-panel thorntons-palette-cocoa">
          <p>Cocoa</p><span>#2E1C19</span>
        </div>
        <div className="thorntons-gold-rule" aria-hidden="true" />
        <div className="thorntons-palette-panel thorntons-palette-cream">
          <p>Cream</p><span>#EDE5DD</span>
        </div>
        <p className="thorntons-palette-caption">A palette taken from chocolate itself.</p>
      </section>

      <section id="packaging" className="thorntons-anchor thorntons-packaging" data-scroll-progress>
        <div className="thorntons-packaging-copy">
          <p className="thorntons-section-label">Packaging system</p>
          <h2>One identity.<br />Different<br /><span>expressions of</span><br />chocolate.</h2>
          <p>A proposed range architecture turns the original mockups into a coherent product family.</p>
        </div>
        <div className="thorntons-pack-stack" aria-label="Concept packaging range">
          <article className="thorntons-pack thorntons-pack--dark">
            <div className="thorntons-pack-brand">
              <CocoaMark />
              <span className="thorntons-pack-name">Thorntons</span>
            </div>
            <div className="thorntons-pack-product">
              <span>Origins</span>
              <strong>70%<br />Dark</strong>
            </div>
            <div className="thorntons-pack-info">
              <span>Single origin</span>
              <small>Ecuador · 90g</small>
            </div>
          </article>
          <article className="thorntons-pack thorntons-pack--caramel">
            <div className="thorntons-pack-brand">
              <CocoaMark />
              <span className="thorntons-pack-name">Thorntons</span>
            </div>
            <div className="thorntons-pack-product">
              <span>Indulgence</span>
              <strong>Sea Salt<br />Caramel</strong>
            </div>
            <div className="thorntons-pack-info">
              <span>Milk chocolate</span>
              <small>36% cocoa · 90g</small>
            </div>
          </article>
          <article className="thorntons-pack thorntons-pack--signature">
            <div className="thorntons-pack-brand">
              <CocoaMark />
              <span className="thorntons-pack-name">Thorntons</span>
            </div>
            <div className="thorntons-pack-product">
              <span>Gifting</span>
              <strong>Signature<br />Collection</strong>
            </div>
            <div className="thorntons-pack-info">
              <span>Assorted chocolates</span>
              <small>24 pieces · 290g</small>
            </div>
          </article>
        </div>
      </section>

      <section className="thorntons-gifting">
        <div className="thorntons-gift-copy">
          <p className="thorntons-section-label">The gifting ritual</p>
          <h2>For someone worth savouring it with.</h2>
          <p>The brand becomes physical in the small pause before a box is opened.</p>
        </div>
        <figure className="thorntons-gift-stage">
          <Image
            src="/images/thorntons/gift-box-open.png"
            fill
            sizes="(max-width: 768px) 100vw, 58vw"
            alt="An open chocolate gift box with individually finished chocolates"
          />
          <figcaption>THE MOMENT BEFORE THE FIRST PIECE</figcaption>
        </figure>
      </section>

      <section className="thorntons-voice" aria-labelledby="thorntons-voice-title">
        <div className="thorntons-voice-layout">
          <div className="thorntons-voice-intro">
            <p className="thorntons-section-label">Brand voice</p>
            <h2 id="thorntons-voice-title">The craft speaks plainly.</h2>
            <p>A proposed tone that gives flavour the lead and makes room for the small ways people enjoy and share chocolate.</p>
          </div>
          <div className="thorntons-voice-examples">
            <article>
              <h3>Clear about flavour</h3>
              <blockquote>Dark cocoa, roasted hazelnut, a little sea salt.</blockquote>
            </article>
            <article>
              <h3>Indulgent, not excessive</h3>
              <blockquote>A square for now. Another for later.</blockquote>
            </article>
            <article>
              <h3>Warm, not ceremonial</h3>
              <blockquote>For sharing, or keeping entirely to yourself.</blockquote>
            </article>
          </div>
        </div>
      </section>

      <section id="experience" className="thorntons-anchor thorntons-atelier" data-scroll-progress>
        <div className="thorntons-atelier-sticky">
          <div className="thorntons-atelier-intro">
            <p className="thorntons-section-label">Brand experience</p>
            <h2>Make the craft visible.</h2>
            <p>Thorntons Chocolate Atelier turns the repositioning into something people can participate in.</p>
          </div>
          <div className="thorntons-workbench">
            <article>
              <span>01 / Discover</span><h3>Choose</h3><p>Explore cocoa, flavour notes and inclusions.</p>
              <Image src="/images/thorntons/atelier-discover.png" fill sizes="70vw" alt="Embossed dark chocolate bar surrounded by cocoa nibs and hazelnuts" />
            </article>
            <article>
              <span>02 / Make</span><h3>Temper</h3><p>Learn the movement, temperature and patience behind the finish.</p>
              <Image src="/images/thorntons/atelier-temper.png" fill sizes="70vw" alt="Chocolatier tempering melted chocolate on a marble slab" />
            </article>
            <article>
              <span>03 / Personalise</span><h3>Finish</h3><p>Create the bar, its label and the moment it is given.</p>
              <Image src="/images/thorntons/atelier-finish.png" fill sizes="70vw" alt="Hands holding a ribbon-tied Thorntons gift box" />
            </article>
          </div>
        </div>
      </section>

      <section id="measurement" className="thorntons-anchor thorntons-measure">
        <div>
          <p className="thorntons-section-label">What success would mean</p>
          <h2>Measures, not manufactured results.</h2>
        </div>
        <dl>
          <div><dt>Brand</dt><dd>Compare current and proposed packaging in a blinded perception study: craft, quality and willingness to pay.</dd></div>
          <div><dt>Engagement</dt><dd>Pilot the atelier; track bookings, attendance and what participants remember about the making.</dd></div>
          <div><dt>Commercial</dt><dd>In a controlled retail test, compare gifting conversion and basket value against the current presentation.</dd></div>
          <div><dt>Experience</dt><dd>Follow up after the event to measure repeat interest and purchase, rather than treating attendance as success alone.</dd></div>
        </dl>
      </section>

      <section className="thorntons-finale">
        <Image src="/images/thorntons/gift-box-open.png" fill sizes="100vw" alt="Open box of assorted dark chocolates dusted with cocoa" />
        <div className="thorntons-finale-shade" />
        <div>
          <p>Thorntons / Speculative rebrand</p>
          <h2>A century of heritage,<br /><em>expressed through craft.</em></h2>
          <span>Brand strategy · Identity · Experience</span>
        </div>
      </section>

      <CaseStudyContact />
    </main>
  );
}
