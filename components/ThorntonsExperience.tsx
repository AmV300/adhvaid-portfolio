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
        <p className="te-hero-intro">Rebuilding a British chocolate brand’s specialist appeal through identity, personalised gifting and hands-on experiences.</p>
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
            <p>Thorntons built its name through specialist chocolate shops. Expansion into supermarkets made it more accessible; the closure of its remaining owned shops in 2021 removed its own high-street showcase.</p>
            <p>With those shops gone, how can Thorntons make its chocolate-making expertise visible—and give people a reason to choose it?</p>
          </div>
          <aside className="te-positioning" aria-label="Positioning challenge and company-owned shop count">
            <p className="te-positioning-statement"><span>Beyond the shops.</span><span>Make craft visible.</span></p>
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

      <section className="te-section te-wrap te-first-opportunity" id="opportunity" aria-labelledby="te-opportunity-title">
        <div className="te-opportunity-grid">
          <div><h2 id="te-opportunity-title">The gifting opportunity.</h2><h3>A gift that feels considered.</h3><p>Imagine buying chocolates to thank a host. A familiar box is easy to choose; a selection shaped around their tastes feels more considered.</p><p>This is the opportunity: combine Thorntons’ familiarity with expert guidance and a personal touch.</p></div>
          <div className="te-shift" aria-label="Proposed strategic shift"><div><span>From</span><strong>A familiar gift</strong></div><span className="te-shift-arrow" aria-hidden="true">↓</span><div><span>Towards</span><strong>A gift chosen for them</strong></div></div>
        </div>
        <p className="te-priority"><strong>Start with gifting.</strong><span>Test whether personalisation gives people a stronger reason to choose Thorntons.</span></p>
      </section>

      <section className="te-section te-wrap te-solution" id="solution" aria-labelledby="te-solution-title">
        <h2 id="te-solution-title">The strategic solution.</h2>
        <div className="te-solution-intro">
          <p>Make the craft recognisable, useful when choosing a gift, and something people can experience themselves.</p>
        </div>
        <div className="te-solution-columns">
          <div><span>01</span><h3>Identity</h3><p>Make the craft recognisable.</p></div>
          <div><span>02</span><h3>Gift Concierge</h3><p>Make the gift feel chosen for them.</p></div>
          <div><span>03</span><h3>Chocolate Atelier</h3><p>Let people experience the craft themselves.</p></div>
        </div>
      </section>

      <section className="te-section te-wrap" id="identity" aria-labelledby="te-identity-title">
        <div className="te-identity-grid">
          <div><h2 id="te-identity-title">The identity.</h2><h3>Make the craft recognisable.</h3><p>The familiar script keeps the connection to Thorntons. A cocoa emblem adds a signature of craft across packaging, finishes and chocolate.</p></div>
          <div className="te-lockup" aria-label="Thorntons identity lockup, established 1911"><Image src={`${root}wordmark-emblem-combined.png`} width={644} height={188} alt="Thorntons wordmark and cocoa emblem" /><span>Est. 1911</span></div>
        </div>
        <h3 className="te-gallery-heading">One identity, different expressions.</h3>
        <div className="te-three-grid te-applications">{applications.map(([src,label,alt]) => <figure key={label}><Image src={`${root}${src}`} width={1254} height={1254} alt={alt} /><figcaption>{label}</figcaption></figure>)}</div>
        <h3 className="te-gallery-heading">The identity in use.</h3>
        <p className="te-subtitle">Concept packaging and imagery, from cocoa origins to the pleasure of giving.</p>
        <div className="te-three-grid te-products">{products.map(([src,label,alt]) => <figure key={label}><Image src={`${root}${src}`} width={1673} height={940} alt={alt} /><figcaption>{label}</figcaption></figure>)}</div>
      </section>

      <section className="te-section te-wrap" id="packaging" aria-labelledby="te-packaging-title">
        <h2 id="te-packaging-title">The Gift Concierge.</h2><h3 className="te-purpose">Make the gift feel chosen for them.</h3><p className="te-intro">A proposed online guide that recommends a chocolate selection around the recipient’s tastes and the occasion.</p>
        <div className="te-gifting-grid"><Image src={`${root}gift-box-open.png`} width={1672} height={941} alt="Open box of assorted Thorntons concept chocolates" /><div><ol className="te-concierge-steps"><li><h3>Tell us who it’s for.</h3><p>Choose the occasion and their favourite flavours.</p></li><li><h3>Find their selection.</h3><p>Thorntons recommends a mix, with room to swap pieces.</p></li><li><h3>Make it personal.</h3><p>Add a message and choose the finishing touches.</p></li></ol></div></div>
        <p className="te-priority"><strong>A thank-you for a dark-chocolate lover.</strong><span>A cocoa-rich selection, their favourite crunch, and a note from you.</span></p>
      </section>

      <section className="te-section te-wrap" id="atelier" aria-labelledby="te-atelier-title">
        <h2 id="te-atelier-title">The Chocolate Atelier.</h2><h3 className="te-purpose">Experience the craft yourself.</h3><p className="te-intro">A proposed bookable pop-up workshop in a partner venue: discover chocolate, make it with a chocolatier, and take home a personalised gift.</p>
        <div className="te-atelier-list">{atelier.map(item => <div className="te-atelier-row" key={item.number}><Image src={`${root}${item.src}`} width={1536} height={1024} alt={item.alt} /><div><span>{item.number}</span><h3>{item.title}</h3><p>{item.copy}</p></div></div>)}</div>
      </section>

      <section className="te-section te-wrap te-conclusion" id="way-forward" aria-labelledby="te-conclusion-title">
        <h2 id="te-conclusion-title">The way forward.</h2><p className="te-intro">Start with the Gift Concierge and its refreshed packaging. Use what people choose—and what they are willing to pay—to decide what comes next.</p>
        <div className="te-three-grid te-next-steps"><div><span>01</span><h3>Introduce</h3><p>Pilot the online guide with a small gifting range.</p></div><div><span>02</span><h3>Learn</h3><p>Measure consideration, conversion and willingness to pay against the current offer.</p></div><div><span>03</span><h3>Expand</h3><p>Trial an Atelier pop-up only if the gifting pilot shows value.</p></div></div>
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
