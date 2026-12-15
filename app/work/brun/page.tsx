import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import brunHero from "@/src/assets/brun/hero-film.webp";
import currentFeed from "@/src/assets/brun/current-feed.webp";
import bigIdea from "@/src/assets/brun/big-idea.webp";
import socialFeed from "@/src/assets/brun/social-feed.webp";
import "./brun-editorial.css";

const description = "An independent Instagram launch concept for BRUN’s Drishti Bommai capsule. A strategy case study from feed review to rollout.";

export const metadata: Metadata = {
  title: "BRUN · Drishti Bommai",
  description,
  alternates: { canonical: "/work/brun" },
  openGraph: { title: "BRUN · Drishti Bommai — Adhvaid MV", description, url: "/work/brun" },
  twitter: { title: "BRUN · Drishti Bommai — Adhvaid MV", description },
};

export default function BrunStudy() {
  return (
    <div className="brun-editorial">

<header className="wrap nav"><Link href="/#investigations">← Adhvaid MV</Link><nav aria-label="Case study"><a href="#strategy">Strategy</a><a href="#rollout">Rollout</a></nav></header>
<main>
<header className="wrap"><div className="hero"><div><span className="kicker">BRUN · Instagram launch concept</span><h1>Drishti <span>Bommai.</span></h1><p className="line">Belong without blending in.</p><p className="lede">A two-week launch concept for a Tamil streetwear capsule. The street comes first, then the people, then the tee.</p></div><figure><Image src={brunHero} alt="Six characters in a Tamil street, with garlands and a temple tower" sizes="(max-width: 660px) calc(100vw - 32px), (max-width: 1280px) 54vw, 670px" preload /><figcaption className="caption">Hero-film concept frame · AI-generated visual</figcaption></figure></div>
<dl className="meta"><div><dt>My role</dt><dd>Research, strategy and creative concept</dd></div><div><dt>Deliverables</dt><dd>Hero film concept and Instagram rollout</dd></div><div><dt>Status</dt><dd>Independent concept · Unlaunched</dd></div></dl></header>
<section className="wrap section" id="strategy" aria-labelledby="opportunity"><div className="audit"><div><div className="section-heading"><span className="kicker">The opportunity</span><h2 id="opportunity">Change what people see first.</h2></div><p>BRUN’s studio posts made the fit and graphics easy to see. In the posts I reviewed, there was less of a sense of where the clothes belonged outside the studio.</p><p className="decision"><strong>The decision:</strong> Open with Tamil street life and the Drishti Bommai motif so the tee has a context when it finally appears.</p></div><figure id="starting-point"><Image src={currentFeed} alt="Existing BRUN Instagram posts reviewed for the case study" sizes="(max-width: 660px) calc(100vw - 32px), (max-width: 1280px) 54vw, 670px" /><figcaption className="caption"><a href="https://www.instagram.com/wear.brun/">BRUN’s original Instagram feed</a> · Posts reviewed</figcaption></figure></div></section>
<section className="story" id="film"><div className="wrap"><div><span className="kicker">The hero film concept</span><h2 id="idea">Part of the place.<br />Still your own.</h2><p>The film opens on the movement of the street. The camera finds the characters one by one, at home in the setting but unmistakably themselves. The full tee is saved for the reveal.</p></div><figure className="film-frame"><Image src={bigIdea} alt="A close-up of a young man’s eyes alongside the painted eyes of the Drishti Bommai motif" sizes="(max-width: 660px) calc(100vw - 32px), (max-width: 1280px) 54vw, 670px" /></figure></div></section>
<section className="wrap section rollout" id="rollout"><div><span className="kicker">Instagram · Two weeks</span><h2>Reveal it in stages.</h2><ol className="steps"><li><b>01</b><div><strong>Establish the world</strong> Street details, colour and the protective motif.</div></li><li><b>02</b><div><strong>Introduce the individuals</strong> Portraits and glimpses of the tee.</div></li><li><b>03</b><div><strong>Reveal the collection</strong> Hero film, full tee and a link to the drop.</div></li><li><b>04</b><div><strong>Keep the drop in view</strong> Styling, garment details and creator interpretations.</div></li></ol></div><figure id="feed"><Image src={socialFeed} alt="Proposed BRUN Instagram feed with street scenes, portraits and the product reveal" sizes="(max-width: 660px) calc(100vw - 32px), (max-width: 1280px) 54vw, 670px" /><figcaption className="caption">Proposed feed · AI-generated campaign mockups</figcaption></figure></section>
<section className="wrap test"><div><span className="kicker">How I’d test it</span><h2>Place first or product first?</h2></div><p>Run two otherwise identical teasers and compare product-page visits per impression. If traffic allows, check add-to-bags per visit too. The campaign hasn’t run, so there are no results to report.</p></section>
</main><footer className="wrap footer"><span>BRUN · Editorial layout preview</span><Link href="/#investigations">All work</Link></footer>
    </div>
  );
}
