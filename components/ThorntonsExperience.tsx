import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

const root = "/images/thorntons/";

export function ThorntonsExperience() {
  return (
    <main className="thornton-feature">
      <SiteHeader />
      <header className="masthead">
        <div className="hero">
          <Image
            className="hero-image"
            src={root + "packaging-gifting.webp"}
            alt="Thorntons rebranding concept: a chocolate gift box tied with a brown ribbon"
            width={1673}
            height={940}
            sizes="100vw"
            unoptimized
            preload
          />
        </div>
        <div className="hero-copy shell">
          <h1>Heritage <em>reimagined.</em></h1>
          <p className="lead">Rebranding Thorntons, a British chocolate brand founded in 1911, to make buying its chocolate feel special again.</p>
          <section className="project" id="overview" aria-label="Project overview">
            <div className="project-role">
              <h2>My role</h2>
              <p>Brand research, positioning, visual identity and customer experience.</p>
            </div>
            <p className="project-note">Independent concept project, not affiliated with Thorntons.</p>
          </section>
        </div>
      </header>

      <article>
        <section className="setup shell" id="problem" aria-labelledby="setup">
          <span id="opportunity" />
          <div className="history">
            <h2 id="setup">A brand that lost what made it special.</h2>
            <div className="story-copy">
              <p>Thorntons began as a sweet shop in Sheffield, England, in 1911. It became known for its chocolates, personalised gifts and dedicated shops, where choosing a box of chocolates could be part of the experience.</p>
              <p>By 2006, nearly 80% of its chocolate production was sold through its own shops and franchises. To reduce its reliance on the high street, Thorntons expanded its distribution through supermarkets and online. As shopping habits changed and its shops struggled, the company began closing them. In 2021, it announced the closure of all 61 remaining company-owned shops.</p>
              <p>Thorntons was easier to find, but in my view, what made it feel special became harder to see.</p>
              <div className="evidence" aria-label="Sources for Thorntons history and retail changes">
                <a href="https://www.thorntons.com/uk/en/our-story" target="_blank" rel="noopener noreferrer">Brand history</a>
                <a href="https://find-and-update.company-information.service.gov.uk/company/00174706/filing-history/MzA0NjIyNzczNGFkaXF6a2N4/document#page=4" target="_blank" rel="noopener noreferrer">2011 annual report</a>
                <a href="https://www.theguardian.com/business/2021/mar/15/thorntons-to-close-all-its-uk-high-street-stores-putting-600-jobs-at-risk" target="_blank" rel="noopener noreferrer">2021 shop closures</a>
              </div>
            </div>
          </div>
          <div className="competitor">
            <h3>Meanwhile, Hotel Chocolat.</h3>
            <div>
              <p>Hotel Chocolat, another British chocolate brand, opened its first shop in 2004. By 2018, it had 104 UK shops. Its specialist stores, tasting experiences, cafés and emphasis on cocoa gave people more ways to discover and enjoy chocolate.</p>
              <p>For me, the contrast raised a question: how could Thorntons become a brand people seek out, rather than one they simply come across?</p>
              <div className="evidence" aria-label="Sources for Hotel Chocolat">
                <a href="https://www.hotelchocolat.com/on/demandware.static/-/Sites-HotelChocolat-Library/default/dw4b0a9416/Annual%20Report%20FY18%2019th%20October%202018.pdf#page=4" target="_blank" rel="noopener noreferrer">Hotel Chocolat 2018 annual report</a>
                <a href="https://www.hotelchocolat.com/uk/i/about/Our-Story.html" target="_blank" rel="noopener noreferrer">Hotel Chocolat&apos;s approach</a>
              </div>
            </div>
          </div>
        </section>

        <section className="challenge" id="solution" aria-labelledby="challenge-title">
          <div className="shell">
            <h2 id="challenge-title">How can Thorntons make buying chocolate feel special again?</h2>
            <p className="lead">I wanted to bring back the sense of craft and personal attention that once made Thorntons distinctive. Not just through a new look, but through the way people choose, experience and gift its chocolate.</p>
          </div>
        </section>

        <section className="chapter identity" id="identity" aria-labelledby="identity-title">
          <div className="shell">
            <div className="chapter-top">
              <div>
                <h2 id="identity-title">A more personal identity.</h2>
                <p className="lead">I redesigned the wordmark with a refined, handwritten style to give it the character of a chocolatier’s signature. The cocoa emblem brings attention back to the ingredient itself. The words “Chocolate Atelier” suggest a chocolatier’s workshop rather than an everyday confectionery brand, while “Est. 1911” keeps the brand’s history visible.</p>
              </div>
              <figure className="lockup">
                <Image src={root + "wordmark-emblem-combined.png"} alt="Redesigned Thorntons wordmark and cocoa emblem" width={644} height={188} sizes="(max-width: 760px) 75vw, 340px" unoptimized />
                <figcaption>Est. 1911</figcaption>
              </figure>
            </div>
            <div className="gallery emblem-gallery">
              <figure><Image src={root + "cocoa-embossed-box.webp"} alt="Cocoa emblem embossed on an ivory chocolate gift box" width={688} height={688} sizes="(max-width: 760px) 30vw, 370px" /><figcaption>Embossed</figcaption></figure>
              <figure><Image src={root + "cocoa-engraved-tray.webp"} alt="Cocoa emblem engraved in a walnut chocolate presentation tray" width={688} height={688} sizes="(max-width: 760px) 30vw, 370px" /><figcaption>Engraved</figcaption></figure>
              <figure><Image src={root + "cocoa-stamped-tag.webp"} alt="Cocoa emblem stamped in burgundy on a paper gift tag" width={688} height={688} sizes="(max-width: 760px) 30vw, 370px" /><figcaption>Stamped</figcaption></figure>
            </div>
            <div className="identity-in-use">
              <h3>Beyond the logo.</h3>
              <p>The same visual identity carries through the packaging and imagery, making the chocolate feel considered as a gift or a personal indulgence.</p>
              <div className="gallery packaging-gallery">
                <figure><Image src={root + "packaging-origins.webp"} alt="Thorntons Origins chocolate bar packaging concept" width={1674} height={940} sizes="(max-width: 760px) 94vw, 560px" /><figcaption>Origins</figcaption></figure>
                <figure><Image src={root + "packaging-indulgence-ritual.webp"} alt="Hands gently breaking a piece of dark chocolate over cream linen" width={1536} height={1024} sizes="(max-width: 760px) 94vw, 560px" style={{ aspectRatio: "1674 / 940", objectFit: "cover" }} /><figcaption>Indulgence</figcaption></figure>
              </div>
            </div>
          </div>
        </section>

        <section className="chapter concierge" id="packaging" aria-labelledby="concierge-title">
          <div className="shell">
            <h2 id="concierge-title">The Gift Concierge.</h2>
            <p className="lead">Buying a gift in a specialist chocolate shop gives you the chance to ask for advice and choose something personal. I wanted to bring some of that experience online.</p>
            <p className="lead">The proposed online guide would recommend chocolates based on who the gift is for and the occasion, with the option to personalise the box and message.</p>
            <div className="gifting">
              <Image src={root + "gift-concierge.webp"} alt="A shopper holding flowers behind his back chooses the last chocolate for a gift box with a chocolatier" width={1254} height={1254} sizes="(max-width: 760px) 94vw, 600px" />
              <div className="worked">
                <h3>A thank-you for someone who loves dark chocolate.</h3>
                <dl>
                  <div><dt>Who it’s for</dt><dd>A host who likes dark chocolate and a bit of crunch.</dd></div>
                  <div><dt>Suggested selection</dt><dd>A cocoa-rich box with crunchy pieces, with room to swap.</dd></div>
                  <div><dt>Your finishing touch</dt><dd>“Thanks for having us. These made me think of you.”</dd></div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="chapter atelier" id="atelier" aria-labelledby="atelier-title">
          <div className="shell">
            <h2 id="atelier-title">The Chocolate Atelier.</h2>
            <p className="lead">A proposed chocolate-making pop-up that gives customers a reason to visit Thorntons again. Guests could learn about chocolate, work with a chocolatier and leave with something they helped make.</p>
            <ol className="frames">
              <li><Image src={root + "atelier-discover.png"} alt="Chocolate bar with cocoa and hazelnuts" width={1536} height={1024} sizes="(max-width: 760px) 94vw, 370px" /><div className="frame-copy"><h3>Discover</h3><p>Taste how cocoa and ingredients shape flavour.</p></div></li>
              <li><Image src={root + "atelier-temper.png"} alt="A chocolatier tempers chocolate on marble" width={1535} height={1024} sizes="(max-width: 760px) 94vw, 370px" /><div className="frame-copy"><h3>Make</h3><p>Temper and finish chocolate with a chocolatier.</p></div></li>
              <li><Image src={root + "atelier-finish.png"} alt="Hands holding a ribbon-tied Thorntons box" width={1536} height={1024} sizes="(max-width: 760px) 94vw, 370px" /><div className="frame-copy"><h3>Personalise</h3><p>Choose the finishing touches and take the gift home.</p></div></li>
            </ol>
          </div>
        </section>

        <section className="finish shell" id="way-forward" aria-labelledby="pilot-title">
          <h2 id="pilot-title">Making Thorntons worth seeking out again.</h2>
          <p className="lead">A new logo alone cannot restore a brand’s premium position. The identity, Gift Concierge and Chocolate Atelier are three ways to show people what makes its chocolate special.</p>
          <p>I would start by testing the Gift Concierge against the existing gift experience at the same price, before exploring willingness to pay for more personal and in-person experiences.</p>
        </section>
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
