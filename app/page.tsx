import "./homepage.css";

export default function Home() {
  return (
    <div className="dark-homepage" id="top">
<header><div className="wrap"><a className="brand" href="#top">ADHVAID MV</a><nav aria-label="Main"><a href="#investigations">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
</div></header>

<main>
<section className="hero wrap" aria-labelledby="hero-title"><div className="copy"><h1 id="hero-title">Creative <span>Strategist.</span></h1><p className="tagline">Curious about people. Intentional about brands.</p><p className="intro">Exploring the relationship between human behaviour, culture and brands, and turning those insights into ideas that resonate.</p><a className="cta" href="#investigations">View my work <b aria-hidden="true">↓</b></a></div>
<figure className="visual"><svg viewBox="0 0 764 720" role="img" aria-label="Your new black-and-white portrait against a flat red circle"><circle cx="326" cy="302" r="247" fill="#d72720"/><image href="/images/homepage/portrait.webp" width="764" height="720"/></svg></figure>
</section>


<section className="wrap work" id="investigations"><div className="work-head"><span className="section-label" aria-hidden="true">01 /</span><h2>Selected Work</h2></div><p className="work-intro">A collection of strategic explorations, creative concepts and different ways of looking at familiar challenges.</p><div className="grid"><a className="card aldi" href="/work/aldi"><div className="card-top"><span>01</span><span className="card-arrow" aria-hidden="true">↗</span></div><div className="cover"><img alt="" src="/images/homepage/aldi.webp" /></div><h3>Aldi</h3><p>Exploring the emotional value behind everyday spending decisions.</p></a><a className="card thorntons" href="/work/thorntons"><div className="card-top"><span>02</span><span className="card-arrow" aria-hidden="true">↗</span></div><div className="cover"><img alt="" src="/images/homepage/thorntons.webp" /></div><h3>Thorntons</h3><p>Reclaiming a heritage brand&apos;s relevance by rediscovering its emotional value.</p></a><a className="card move-softly" href="/work/move-softly"><div className="card-top"><span>03</span><span className="card-arrow" aria-hidden="true">↗</span></div><div className="cover"><img alt="" src="/images/homepage/move-softly.webp" /></div><h3>Move Softly</h3><p>Turning everyday comfort into a compelling brand narrative.</p></a><a className="card brun" href="/work/brun"><div className="card-top"><span>04</span><span className="card-arrow" aria-hidden="true">↗</span></div><div className="cover"><img alt="" src="/images/homepage/brun.webp" /></div><h3>BRUN</h3><p>Exploring cultural identity through the relationship between clothing, individuality and belonging.</p></a></div></section>


<section className="about wrap" id="about"><div><span className="section-label" aria-hidden="true">02 /</span><h2>About</h2><p>I&apos;ve always been drawn to the reasons behind people&apos;s choices. What makes something desirable, what gives it meaning, and why certain brands become part of our lives.</p><p>My approach brings together curiosity, consumer understanding and creative thinking to develop ideas that feel relevant, purposeful and distinctly human.</p></div><div id="contact"><span className="section-label" aria-hidden="true">03 /</span><h2>Contact</h2><p>Good ideas often begin with a conversation.</p><a className="cta" href="mailto:adhvaidnandu@gmail.com">Let&apos;s connect.<b aria-hidden="true">↗</b></a></div></section>
</main>
<footer><div className="wrap">Adhvaid MV · Creative strategist</div></footer>

    </div>
  );
}
