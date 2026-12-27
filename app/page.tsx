"use client";

import { useLayoutEffect, useRef } from "react";
import brun from "@/src/assets/brun/hero-film.webp";
import moveSoftly from "@/src/assets/move-softly/campaign-hero.webp";
import "./homepage.css";

export default function Home() {
  const home = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const root = home.current;
    if (!root || window.location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const disc = root.querySelector(".disc");
    if (!disc) return;
    const animations: Animation[] = [];
    const play = (selector: string, frames: Keyframe[], delay: number, duration: number, easing = "cubic-bezier(.22,.75,.25,1)") => {
      const node = root.querySelector(selector);
      if (node) animations.push(node.animate(frames, {delay, duration, easing, fill:"backwards"}));
    };
    const r = disc.getBoundingClientRect();
    const x = innerWidth / 2 - r.x - r.width / 2;
    const y = innerHeight * .45 - r.y - r.height / 2;
    play('.disc',[{transform:'translate('+x+'px,'+y+'px) scale(.001)'},{transform:'translate('+x+'px,'+y+'px) scale(.046)',offset:.23},{transform:'translate('+x+'px,'+y+'px) scale(.046)',offset:.36},{transform:'translate(0,0) scale(1)'}],0,1450,'cubic-bezier(.45,0,.25,1)');
play('figure img',[{opacity:0,clipPath:'circle(0% at 46% 42%)'},{opacity:1,clipPath:'circle(85% at 46% 42%)'}],990,1080);
play('h1 span:first-child b',[{opacity:0,transform:'translateX(-25%)'},{opacity:1,transform:'none'}],1240,990);
play('h1 span:last-child b',[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)'}],1450,920);
['header','article p','.link'].forEach((s,i)=>play(s,[{opacity:0},{opacity:1}],1820+i*125,650,'ease-in-out'))
    return () => animations.forEach(animation => animation.cancel());
  }, []);
  return (
    <div ref={home} className="portfolio-home">
      <div className="portfolio-wrap">
<header id="top"><a className="brand" href="#top">Adhvaid MV</a><nav><a href="#work">Work</a><a href="#about">About</a><a href="#connect">Let’s connect</a></nav></header>
<main><div className="hero"><figure><div className="disc"></div><img src="/images/homepage/portrait.webp" alt="Adhvaid MV" width="1292" height="1218" /></figure><article><h1><span><b>Creative</b></span> <span><b>Strategist<i>.</i></b></span></h1><p>Curious about people. Intentional about brands.</p><a className="link" href="#work">View my work <em>↓</em></a></article></div>
<section id="work"><span id="investigations" /><h2>Selected work</h2><div className="projects">
<a href="/work/aldi"><div><img src="/images/aldi/aldi-cover.png" alt="" /></div><h3>Aldi</h3><p>Brand strategy · Campaign concept</p></a>
<a href="/work/thorntons"><div><img src="/images/thorntons/packaging-gifting.webp" alt="" /></div><h3>Thorntons</h3><p>Brand repositioning</p></a>
<a href="/work/move-softly"><div><img src={moveSoftly.src} alt="" /></div><h3>Move Softly</h3><p>Creative campaign</p></a>
<a href="/work/brun"><div><img src={brun.src} alt="" /></div><h3>BRUN</h3><p>Brand identity</p></a>
</div></section>
<section id="about" className="center" aria-label="About"><h2>Why?</h2><div>
<p className="first">I’ve always been curious about how much of what we consider normal today was once someone’s marketing idea.</p>
<p>I have a habit of overthinking things that probably don’t need that much thought. Like how a song can remind you of a place you’ve been to just once. Or how two people buying the exact same thing could have entirely different reasons for doing so.</p>
<p>I like to entertain the different possibilities of why people do what they do. And every once in a while, one of those possibilities makes for a really good idea.</p></div></section></main>
<footer id="connect"><span id="contact" /><h2>Let’s connect<i>.</i></h2><div><a href="https://www.instagram.com/adhvaid_m.v/" target="_blank" rel="noopener noreferrer">Instagram <i aria-hidden="true">↗</i></a><a href="https://www.linkedin.com/in/adhvaid-mv" target="_blank" rel="noopener noreferrer">LinkedIn <i aria-hidden="true">↗</i></a><a href="mailto:adhvaidmv@gmail.com">Email <i>↗</i></a></div></footer>

      </div>
    </div>
  );
}
