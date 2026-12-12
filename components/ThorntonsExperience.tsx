import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export function ThorntonsExperience() {
  return (
    <main className="thornton-feature">
      <SiteHeader />
      <header className="masthead">
      <div className="hero shell">
      <div className="hero-copy">
      <Image className="wordmark" src="/images/thorntons/wordmark-emblem-combined.png" alt="Thorntons wordmark with cocoa emblem" width={644} height={188} sizes="(max-width: 760px) 175px, 265px" />
      <p className="label">Brand repositioning · Gifting</p>
      <h1>Heritage<br />reimagined.</h1>
      <p className="lead">Making Thorntons’ chocolate craft visible again, starting with a gift that feels chosen for someone.</p>
      <p className="hero-meta">Independent concept · Unaffiliated with Thorntons</p>
      </div>
      <figure className="hero-photo"><Image src="/images/thorntons/packaging-gifting.webp" alt="A Thorntons concept gift box tied with brown ribbon" width={1673} height={940} sizes="(max-width: 760px) 92vw, 600px" preload /></figure>
      </div></header>
      <article>
      <section className="setup shell" id="problem" aria-labelledby="setup">
      <span id="opportunity" />
      <div className="setup-inner"><div><p className="label">The opportunity</p><h2 id="setup">Make craft visible again.</h2></div>
      <div className="lead"><p>When Thorntons closed its remaining own shops, it lost a place where people could see what made it a chocolate specialist.</p><p>I’d start with the host gift. Thorntons already personalises chocolate; could making those options easier to see and choose give people a reason to pick it?</p>
      <div className="evidence" aria-label="Sources for shop counts">
      <a href="https://find-and-update.company-information.service.gov.uk/company/00174706/filing-history/MzAyNTkwNzM0OGFkaXF6a2N4/document#page=9">2010 annual report</a>
      <a href="https://find-and-update.company-information.service.gov.uk/company/00174706/filing-history/MzM0MTI4NTU3MWFkaXF6a2N4/document#page=4">2021 accounts</a>
      </div></div></div>
      <nav className="jump" id="solution" aria-label="Case chapters"><a href="#identity"><span>01</span>Identity</a><a href="#packaging"><span>02</span>Gift Concierge</a><a href="#atelier"><span>03</span>Chocolate Atelier</a></nav>
      </section>
      <section className="chapter identity" id="identity" aria-labelledby="identity-title">
      <div className="shell"><div className="chapter-top"><div><p className="label">01 / Brand identity</p><h2 id="identity-title">A signature of craft.</h2><p className="lead">Keep the familiar script. Give the cocoa emblem a consistent place across finishes and packaging.</p></div><div className="lockup"><Image src="/images/thorntons/wordmark-emblem-combined.png" alt="Thorntons identity lockup" width={644} height={188} sizes="(max-width: 760px) 175px, 265px" /><p>Est. 1911</p></div></div>
      <div className="gallery">
      <figure><Image src="/images/thorntons/cocoa-embossed.png" alt="Cocoa emblem embossed on ivory stock" width={1254} height={1254} sizes="(max-width: 760px) 30vw, 370px" /><figcaption>Embossed</figcaption></figure>
      <figure><Image src="/images/thorntons/cocoa-engraved.png" alt="Cocoa emblem engraved on a dark surface" width={1254} height={1254} sizes="(max-width: 760px) 30vw, 370px" /><figcaption>Engraved</figcaption></figure>
      <figure><Image src="/images/thorntons/cocoa-stamped.png" alt="Cocoa emblem stamped on warm paper" width={1254} height={1254} sizes="(max-width: 760px) 30vw, 370px" /><figcaption>Stamped</figcaption></figure>
      </div>
      <h3 className="gallery-caption">The identity in use</h3>
      <div className="gallery">
      <figure><Image src="/images/thorntons/packaging-origins.webp" alt="Thorntons Origins chocolate bar" width={1674} height={940} sizes="(max-width: 760px) 30vw, 370px" /><figcaption>Origins</figcaption></figure>
      <figure><Image src="/images/thorntons/packaging-indulgence.webp" alt="A woman savours a piece of chocolate" width={1673} height={940} sizes="(max-width: 760px) 30vw, 370px" /><figcaption>Indulgence</figcaption></figure>
      <figure><Image src="/images/thorntons/packaging-gifting.webp" alt="Thorntons concept gifting packaging" width={1673} height={940} sizes="(max-width: 760px) 92vw, 600px" /><figcaption>Gifting</figcaption></figure>
      </div></div></section>
      <section className="chapter concierge" id="packaging" aria-labelledby="concierge-title">
      <div className="shell"><div className="chapter-top"><div><p className="label">02 / Gift Concierge</p><h2 id="concierge-title">A gift chosen for them.</h2><p className="lead">An online guide proposes a selection around the recipient and the occasion, then makes the personal touches easy to find.</p></div></div>
      <div className="gifting"><Image src="/images/thorntons/gift-box-open.png" alt="Open box of assorted chocolates" width={1672} height={941} sizes="(max-width: 760px) 92vw, 600px" /><div className="worked">
      <p className="label">Example · A host gift</p><h3>A thank-you for a dark-chocolate lover.</h3>
      <dl><div><dt>Who it’s for</dt><dd>A host who likes dark chocolate and a bit of crunch.</dd></div>
      <div><dt>Suggested selection</dt><dd>A cocoa-rich box with crunchy pieces, with room to swap.</dd></div>
      <div><dt>Your finishing touch</dt><dd>“Thanks for having us. These made me think of you.”</dd></div></dl></div></div></div></section>
      <section className="chapter atelier" id="atelier" aria-labelledby="atelier-title">
      <div className="shell"><p className="label">03 / Chocolate Atelier</p><h2 id="atelier-title">Get closer to the craft.</h2><p className="lead">A bookable pop-up where guests work with a chocolatier and take home a gift they helped make.</p>
      <ol className="frames"><li><Image src="/images/thorntons/atelier-discover.png" alt="Chocolate bar with cocoa and hazelnuts" width={1536} height={1024} sizes="(max-width: 760px) 92vw, 370px" /><div className="frame-copy"><p className="label">01</p><h3>Discover</h3><p>Taste how cocoa and ingredients shape flavour.</p></div></li><li><Image src="/images/thorntons/atelier-temper.png" alt="A chocolatier tempers chocolate on marble" width={1535} height={1024} sizes="(max-width: 760px) 92vw, 370px" /><div className="frame-copy"><p className="label">02</p><h3>Make</h3><p>Temper and finish chocolate with a chocolatier.</p></div></li><li><Image src="/images/thorntons/atelier-finish.png" alt="Hands holding a ribbon-tied Thorntons box" width={1536} height={1024} sizes="(max-width: 760px) 92vw, 370px" /><div className="frame-copy"><p className="label">03</p><h3>Personalise</h3><p>Choose the finishing touches and take the gift home.</p></div></li></ol>
      </div></section>
      <section className="finish shell" id="way-forward" aria-labelledby="pilot-title"><p className="label">The next step</p><h2 id="pilot-title">Pilot the Concierge first.</h2><p>Compare a clearer personalisation option with the existing gift at the same price. See whether more people choose it before testing willingness to pay or expanding into an Atelier pop-up.</p></section>
      </article>
      <footer className="end shell">
      <span>Adhvaid MV · Thorntons</span>
      <nav aria-label="Contact and portfolio links">
      <Link href="/#investigations">All work</Link>
      <Link href="/work/aldi">Next project: Aldi</Link>
      <a href="/documents/adhvaid-resume.pdf" download="Adhvaid Resume.pdf">Download CV</a>
      <a href="mailto:adhvaidmv@gmail.com">Email me</a>
      </nav>
      </footer>
    </main>
  );
}
