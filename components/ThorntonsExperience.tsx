import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { CaseStudyContact } from "@/components/CaseStudyContact";

const root = "/images/thorntons/";
const applications = [
  ["cocoa-embossed.png", "Embossed", "Cocoa mark embossed into ivory packaging"],
  ["cocoa-engraved.png", "Engraved", "Cocoa mark engraved into a dark cocoa surface"],
  ["cocoa-stamped.png", "Stamped", "Cocoa mark stamped onto warm paper"],
];
const products = [
  ["bar-mockup.png", "Origins", "Thorntons Origins concept chocolate bar wrapper"],
  ["indulgence.jpg", "Indulgence", "A woman savouring a piece of chocolate"],
  ["box-mockup.png", "Gifting", "Thorntons chocolate gift box held in two hands"],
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
      <div className="te-hero-wordmark">
        <Image src={`${root}wordmark-cocoa.png`} width={1863} height={903} priority alt="Thorntons" />
        <h1 id="te-title">Heritage Reimagined.</h1>
      </div>
      <Image className="te-hero-emblem" src={`${root}emblem-cocoa.png`} width={407} height={498} priority alt="Original Thorntons cocoa pod emblem" />
    </section>
    <div className="te-project-meta te-wrap">
      <p>Independent speculative project · Brand strategy, identity &amp; experience</p>
      <p>Concept by Adhvaid MV · Not affiliated with Thorntons or Ferrero</p>
    </div>

    <article>
      <section className="te-section te-wrap" id="opportunity" aria-labelledby="te-opportunity-title">
        <div className="te-strategy-grid">
          <div><p className="te-eyebrow">01 / The opportunity</p><h2 id="te-opportunity-title">A familiar name. A new way to encounter it.</h2></div>
          <div className="te-strategy-copy">
            <p>Thorntons has been making confectionery since 1911, with chocolate craft and personalisation woven into its history. In 2021, its 61 remaining owned shops closed as the business shifted away from its high street retail estate.</p>
            <p>That change raises a question: without those shops, where can people encounter the making behind the familiar name? A potential gap between recognition and contemporary relevance is the hypothesis behind this project, not a measured consumer perception.</p>
            <p>Hotel Chocolat’s tasting events show one way the category makes chocolate craft experiential. This proposal explores how Thorntons could make its own heritage relevant through discovering, experiencing and gifting chocolate today.</p>
            <div className="te-source-links" aria-label="Strategy sources">
              <a href="https://www.ferrero.com/uk/en/our-brands/thorntons" target="_blank" rel="noreferrer">Ferrero brand history ↗</a>
              <a href="https://find-and-update.company-information.service.gov.uk/company/00174706/filing-history/MzM0MTI4NTU3MWFkaXF6a2N4/document#page=4" target="_blank" rel="noreferrer">Thorntons Limited accounts, 2021 ↗</a>
              <a href="https://www.hotelchocolat.com/uk/i/in-store-events.html" target="_blank" rel="noreferrer">Hotel Chocolat events ↗</a>
            </div>
          </div>
        </div>
        <div className="te-opportunity-grid">
          <div><p className="te-eyebrow">The first opportunity</p><h3>A gift that feels considered.</h3><p>You want to thank a host. You know they love chocolate, but a standard box feels impersonal. A specialist helps you choose flavours they might enjoy, add a message and finish a gift that feels chosen for them.</p></div>
          <div className="te-shift" aria-label="Proposed strategic shift"><div><span>From</span><strong>Familiar heritage</strong></div><div><span>Towards</span><strong>Contemporary craft</strong></div></div>
        </div>
        <p className="te-priority">Start with gifting. Test the value of personalisation before pursuing a wider premium repositioning.</p>
      </section>

      <section className="te-section te-wrap" id="identity" aria-labelledby="te-identity-title">
        <div className="te-identity-grid">
          <div><p className="te-eyebrow">02 / Identity</p><h2 id="te-identity-title">The identity.</h2><h3>Retaining the familiar. Making the craft visible.</h3><p>The cocoa mark becomes a signature of craft, expressed through the materials, finishes and products that define the brand.</p></div>
          <div className="te-lockup" aria-label="Thorntons identity lockup, established 1911"><Image src={`${root}wordmark-cocoa.png`} width={1863} height={903} alt="Thorntons handwritten wordmark" /><Image src={`${root}emblem-cocoa.png`} width={407} height={498} alt="Cocoa pod emblem" /><span>Est. 1911</span></div>
        </div>
        <h3 className="te-gallery-heading">One identity, different expressions.</h3>
        <div className="te-three-grid te-applications">{applications.map(([src,label,alt]) => <figure key={label}><Image src={`${root}${src}`} width={1254} height={1254} alt={alt} /><figcaption>{label}</figcaption></figure>)}</div>
      </section>

      <section className="te-section te-wrap" id="packaging" aria-labelledby="te-packaging-title">
        <p className="te-eyebrow">03 / Packaging &amp; gifting</p><h2 id="te-packaging-title">Packaging &amp; gifting.</h2><p className="te-subtitle">One identity. Different expressions of chocolate.</p>
        <div className="te-three-grid te-products">{products.map(([src,label,alt]) => <figure key={label}><Image src={`${root}${src}`} width={1536} height={1024} alt={alt} /><figcaption>{label}</figcaption></figure>)}</div>
        <div className="te-gifting-grid"><Image src={`${root}gift-box-open.png`} width={1672} height={941} alt="Open box of assorted Thorntons concept chocolates" /><div><h3>For someone worth savouring it with.</h3><p>In this proposed gifting experience, a recipient’s favourite flavours guide the selection. A personal message and finishing touches make the box feel made for them.</p></div></div>
        <div className="te-voice-grid"><p>For sharing, or keeping entirely to yourself.</p><p>Dark cocoa, a little crunch, one more piece. The words on the pack invite the same pleasure as opening it.</p></div>
      </section>

      <section className="te-section te-wrap" id="atelier" aria-labelledby="te-atelier-title">
        <p className="te-eyebrow">04 / Experience</p><h2 id="te-atelier-title">The Chocolate Atelier.</h2><p className="te-intro">Taking personalisation beyond choosing a gift, by inviting people to participate in creating it.</p>
        <div className="te-atelier-list">{atelier.map(item => <div className="te-atelier-row" key={item.number}><Image src={`${root}${item.src}`} width={1536} height={1024} alt={item.alt} /><div><span>{item.number}</span><h3>{item.title}</h3><p>{item.copy}</p></div></div>)}</div>
      </section>

      <section className="te-section te-wrap te-conclusion" id="way-forward" aria-labelledby="te-conclusion-title">
        <p className="te-eyebrow">05 / The way forward</p><h2 id="te-conclusion-title">The way forward.</h2><p className="te-intro">Thorntons’ familiarity and chocolate-making history are already there. The opportunity is to let people discover, experience and share more of that craft in ways that matter to them now.</p>
        <div className="te-three-grid te-next-steps"><div><span>01</span><h3>Introduce</h3><p>Pilot personalised gifting with a focused product and service offer.</p></div><div><span>02</span><h3>Learn</h3><p>Measure consideration, conversion and willingness to pay against the current offer.</p></div><div><span>03</span><h3>Expand</h3><p>Explore the Atelier and wider range only if the pilot shows value.</p></div></div>
      </section>
    </article>
    <nav className="te-end-nav te-wrap" aria-label="More work"><Link href="/#investigations">All work <span aria-hidden="true">↗</span></Link><Link href="/work/aldi">Next project: Aldi <span aria-hidden="true">→</span></Link></nav>
    <CaseStudyContact />
  </main>;
}
