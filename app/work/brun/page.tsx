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
    <div className="brun">
      <header className="rail width">
        <Link href="/#investigations">← Adhvaid MV</Link>
        <nav aria-label="Case study">
          <a href="#strategy">Strategy</a>
          <a href="#film">Film</a>
          <a href="#rollout">Rollout</a>
        </nav>
      </header>
      <main>
        <header className="cover width">
          <div>
            <span className="label">BRUN / Streetwear</span>
            <h1>Drishti <em>Bommai.</em></h1>
            <p>Belong without blending in.</p>
          </div>
          <figure>
            <Image src={brunHero} alt="A group of people in a Tamil street, framed by garlands, a temple tower and slashes of red" sizes="(max-width: 760px) 90vw, 58vw" preload />
            <figcaption>Hero film concept · AI-generated frame</figcaption>
          </figure>
        </header>

        <section className="width split space" id="strategy">
          <div>
            <span className="label">The starting point</span>
            <h2>Where would I wear this?</h2>
            <p>Looking through BRUN’s Instagram, I could tell how the tees fit and what was printed on them. I found it harder to picture the people who’d wear them out on the street.</p>
            <p>For this two-week Instagram launch, I wanted to start with a place those people might recognise. The graphic on the tee gave me a way in.</p>
          </div>
          <figure id="starting-point">
            <Image src={currentFeed} alt="BRUN posts showing studio portraits, flat lays and graphic tees" sizes="(max-width: 760px) 90vw, 46vw" />
            <figcaption>Posts I reviewed on <a href="https://www.instagram.com/wear.brun/">BRUN’s Instagram</a></figcaption>
          </figure>
        </section>

        <section className="cinema space" id="film">
          <div className="width">
            <span className="label">The film concept</span>
            <h2 id="idea">Follow the eyes.</h2>
            <p>In Tamil Nadu, you might spot a Drishti Bommai outside a home, its wide eyes painted to ward off the evil eye. What happens when the same face turns up on someone’s back?</p>
          </div>
          <Image src={bigIdea} alt="A young man’s gaze lined up with the painted eyes of a Drishti Bommai" sizes="100vw" />
          <div className="width cut">
            <p>I’d open on a busy street, hold on the painted eyes, then cut to a pair of eyes looking straight into the lens. For a moment, one person has your full attention. That’s what I mean by <i>belong without blending in.</i></p>
            <p>As they turn away, we see the full print for the first time. By then, we’ve already met that face on the street.</p>
          </div>
        </section>

        <section className="width space" id="rollout">
          <span className="label">Instagram / Two weeks</span>
          <h2>The street, then the tee.</h2>
          <div className="sequence">
            <figure id="feed">
              <Image src={socialFeed} alt="Proposed feed pairing garlands, temple details and portraits with the printed tee" sizes="(max-width: 760px) 90vw, 51vw" />
              <figcaption>Proposed feed · AI-generated mockups</figcaption>
            </figure>
            <ol>
              <li><h3>Start with the street</h3><p>Garlands, a temple bell, a painted face. I’d repeat the red across these posts so they feel connected even when someone sees them days apart.</p></li>
              <li><h3>Move in closer</h3><p>Pair portraits with glimpses of a sleeve or collar. A viewer coming across BRUN here should know it’s a clothing launch, even with the print still hidden.</p></li>
              <li><h3>Show the full print</h3><p>Release the film alongside a clear back view and a link to the drop. Anyone who missed the teasers can see the reference and the tee together.</p></li>
              <li><h3>Show it worn</h3><p>Invite creators to style the same tee their own way. That brings us back to the question I started with. Where would I wear this?</p></li>
            </ol>
          </div>
        </section>

        <section className="experiment space">
          <div className="width">
            <span className="label">How I’d test it</span>
            <h2>Street first or tee first?</h2>
            <p>I’d run two cuts of the same teaser, changing only the opening shot. Which one gets more people to the product page per 1,000 impressions?</p>
            <p>With enough visits, I’d also compare how often visitors add the tee to their bag. A striking opening might earn a click without making someone want the tee.</p>
          </div>
        </section>
      </main>
      <footer className="width">
        <div>Independent concept · Unlaunched<br />My role — Research, strategy, film concept and Instagram rollout</div>
        <Link href="/#investigations">All work ↗</Link>
      </footer>
    </div>
  );
}
