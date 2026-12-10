import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

const root = "/images/thorntons/";
const applications = [
  ["cocoa-embossed.png", "Embossed", "Cocoa mark embossed into ivory packaging"],
  ["cocoa-engraved.png", "Engraved", "Cocoa mark engraved into a dark cocoa surface"],
  ["cocoa-stamped.png", "Stamped", "Cocoa mark stamped onto warm paper"],
];
const products = [
  ["packaging-origins.webp", "Origins", "Thorntons Origins chocolate bar on a warm textured surface"],
  ["packaging-indulgence.webp", "Indulgence", "A woman savouring a piece of chocolate"],
  ["packaging-gifting.webp", "Gifting", "Ribbon tied Thorntons chocolate gift box"],
];
const atelier = [
  { src: "atelier-discover.png", number: "01", title: "Discover", copy: "Explore cocoa, flavour notes and the ingredients that shape a chocolate’s character.", alt: "Chocolate bar with cocoa and hazelnuts" },
  { src: "atelier-temper.png", number: "02", title: "Make", copy: "Work with a chocolatier to see how tempering, texture and finishing come together.", alt: "Chocolatier tempering chocolate on a marble surface" },
  { src: "atelier-finish.png", number: "03", title: "Personalise", copy: "Choose the finishing touches, then make the label and message your own.", alt: "Hands holding a ribbon-tied Thorntons gift box" },
];

export function ThorntonsExperience() {
  return <main className="thornton-editorial">
    <SiteHeader />
    <section className="te-hero te-wrap" aria-labelledby="te-title">
      <div className="te-hero-logo">
        <Image src={`${root}wordmark-emblem-combined.png`} width={644} height={188} priority alt="Thorntons wordmark and cocoa emblem" />
        <h1 id="te-title">Heritage Reimagined.</h1>
      </div>
    </section>
    <div className="te-project-meta te-wrap">
      <p>Independent speculative project · Unaffiliated with Thorntons</p>
    </div>

    <article>
      <section className="te-section te-wrap te-problem" id="problem" aria-labelledby="te-problem-title">
        <div className="te-problem-heading">
          <h2 id="te-problem-title">The problem.</h2>
          <p className="te-positioning-label">A positioning challenge</p>
        </div>
        <div className="te-problem-grid">
          <div className="te-problem-copy">
            <p>Once distinguished by its specialist chocolate shops, Thorntons gradually moved away from its exclusive retail model as it expanded into supermarkets and wider distribution.</p>
            <p>The closure of its remaining owned shops in 2021 marked the end of its own high-street presence, leaving the brand with the challenge of maintaining its distinction as a premium chocolatier.</p>
          </div>
          <aside className="te-positioning" aria-label="Positioning challenge and company-owned shop count">
            <p className="te-positioning-statement"><span>More accessible.</span><span>Less distinctive.</span></p>
            <div className="te-shop-count-block">
              <div className="te-shop-count" aria-label="Company-owned shops: 377 in 2010, zero after the 2021 closures">
                <div><strong>377</strong><span>2010</span></div><span className="te-count-arrow" aria-hidden="true">→</span><div><strong>0</strong><span>2021</span></div>
              </div>
              <p className="te-count-label">Company-owned shops</p>
            </div>
          </aside>
        </div>
        <div className="te-evidence" aria-label="Sources for shop counts">
          <a href="https://find-and-update.company-information.service.gov.uk/company/00174706/filing-history/MzAyNTkwNzM0OGFkaXF6a2N4/document#page=9" target="_blank" rel="noreferrer">2010 annual report ↗</a>
          <a href="https://find-and-update.company-information.service.gov.uk/company/00174706/filing-history/MzM0MTI4NTU3MWFkaXF6a2N4/document#page=4" target="_blank" rel="noreferrer">2021 accounts (61 closures) ↗</a>
        </div>
      </section>

      <section className="te-section te-wrap te-solution" id="solution" aria-labelledby="te-solution-title">
        <h2 id="te-solution-title">The strategic solution.</h2>
        <div className="te-solution-intro">
          <p>While specialists such as Hotel Chocolat bring craftsmanship to life through products and experiences, Thorntons has its own heritage to build upon.</p>
          <p className="te-solution-aim">The aim is to restore its distinction as a specialist chocolatier through three areas.</p>
        </div>
        <div className="te-solution-columns">
          <div><span>01</span><h3>Identity</h3><p>A refined visual identity that expresses craftsmanship and premium character.</p></div>
          <div className="te-solution-accent"><span>02</span><h3>Gift Concierge</h3><p>A more thoughtful way to choose and personalise chocolate gifts.</p></div>
          <div><span>03</span><h3>Chocolate Atelier</h3><p>An experience that invites consumers to discover and participate in the craft.</p></div>
        </div>
        <div className="te-evidence"><a href="https://www.hotelchocolat.com/uk/i/in-store-events.html" target="_blank" rel="noreferrer">Hotel Chocolat experiences ↗</a></div>
      </section>

      <section className="te-section te-wrap te-first-opportunity" id="opportunity" aria-labelledby="te-opportunity-title">
        <div className="te-opportunity-grid">
          <div><p className="te-eyebrow" id="te-opportunity-title">The first opportunity</p><h3>A gift that feels considered.</h3><p>Imagine someone buying chocolates to thank a host. The purchase may be simple, but the gift needs to feel thoughtful.</p><p>Thorntons could offer the reassurance of a familiar name, with the personal touch of a specialist chocolatier.</p></div>
          <div className="te-shift" aria-label="Proposed strategic shift"><div><span>From</span><strong>Familiar heritage</strong></div><span className="te-shift-arrow" aria-hidden="true">↓</span><div><span>Towards</span><strong>Contemporary craft</strong></div></div>
        </div>
        <p className="te-priority"><strong>Start with gifting.</strong><span>Test the value of personalisation before pursuing a wider premium repositioning.</span></p>
      </section>

      <section className="te-section te-wrap" id="identity" aria-labelledby="te-identity-title">
        <div className="te-identity-grid">
          <div><h2 id="te-identity-title">The identity.</h2><h3>Retaining the familiar. Making the craft visible.</h3><p>The cocoa mark becomes a signature of craft, expressed through the materials, finishes and products that define the brand.</p></div>
          <div className="te-lockup" aria-label="Thorntons identity lockup, established 1911"><Image src={`${root}wordmark-emblem-combined.png`} width={644} height={188} alt="Thorntons wordmark and cocoa emblem" /><span>Est. 1911</span></div>
        </div>
        <h3 className="te-gallery-heading">One identity, different expressions.</h3>
        <div className="te-three-grid te-applications">{applications.map(([src,label,alt]) => <figure key={label}><Image src={`${root}${src}`} width={1254} height={1254} alt={alt} /><figcaption>{label}</figcaption></figure>)}</div>
      </section>

      <section className="te-section te-wrap" id="packaging" aria-labelledby="te-packaging-title">
        <h2 id="te-packaging-title">Packaging &amp; gifting.</h2><p className="te-subtitle">One identity. Different expressions of chocolate.</p>
        <div className="te-three-grid te-products">{products.map(([src,label,alt]) => <figure key={label}><Image src={`${root}${src}`} width={1673} height={940} alt={alt} /><figcaption>{label}</figcaption></figure>)}</div>
        <div className="te-gifting-grid"><Image src={`${root}gift-box-open.png`} width={1672} height={941} alt="Open box of assorted Thorntons concept chocolates" /><div><h3>For someone worth<br />savouring it with.</h3><p>In this proposed gifting experience, a recipient’s favourite flavours guide the selection. A personal message and finishing touches make the box feel made for them.</p></div></div>
        <div className="te-voice-grid"><p>For sharing, or keeping entirely to yourself.</p><p>Dark cocoa, a little crunch, one more piece. The words on the pack invite the same pleasure as opening it.</p></div>
      </section>

      <section className="te-section te-wrap" id="atelier" aria-labelledby="te-atelier-title">
        <h2 id="te-atelier-title">The Chocolate Atelier.</h2><p className="te-intro">Taking personalisation beyond choosing a gift, by inviting people to participate in creating it.</p>
        <div className="te-atelier-list">{atelier.map(item => <div className="te-atelier-row" key={item.number}><Image src={`${root}${item.src}`} width={1536} height={1024} alt={item.alt} /><div><span>{item.number}</span><h3>{item.title}</h3><p>{item.copy}</p></div></div>)}</div>
      </section>

      <section className="te-section te-wrap te-conclusion" id="way-forward" aria-labelledby="te-conclusion-title">
        <h2 id="te-conclusion-title">The way forward.</h2><p className="te-intro">Thorntons’ familiarity and chocolate-making history are already there. The opportunity is to let people discover, experience and share more of that craft in ways that matter to them now.</p>
        <div className="te-three-grid te-next-steps"><div><span>01</span><h3>Introduce</h3><p>Pilot personalised gifting with a focused product and service offer.</p></div><div><span>02</span><h3>Learn</h3><p>Measure consideration, conversion and willingness to pay against the current offer.</p></div><div><span>03</span><h3>Expand</h3><p>Explore the Atelier and wider range only if the pilot shows value.</p></div></div>
      </section>
    </article>
    <nav className="te-end-nav te-wrap" aria-label="Next project"><Link href="/work/aldi">Next project: Aldi <span aria-hidden="true">→</span></Link></nav>
    <section className="te-contact" aria-labelledby="te-contact-title">
      <div className="te-contact-inner te-wrap">
        <div className="te-contact-copy">
          <p className="te-contact-eyebrow">Next step</p>
          <h2 id="te-contact-title">Interested in how I think?</h2>
          <p>See my experience in the CV, or get in touch to discuss the work.</p>
        </div>
        <nav className="te-contact-links" aria-label="Contact and portfolio links">
          <a href="/documents/adhvaid-resume.pdf" download="Adhvaid Resume.pdf">Download CV (PDF) <span aria-hidden="true">↓</span></a>
          <a href="mailto:adhvaidmv@gmail.com">Email me <span aria-hidden="true">↗</span></a>
          <Link href="/#investigations">All work <span aria-hidden="true">↗</span></Link>
        </nav>
      </div>
    </section>
  </main>;
}
