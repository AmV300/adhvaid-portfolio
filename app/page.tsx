"use client";

import { useLayoutEffect, useRef } from "react";
import brun from "@/src/assets/brun/hero-film.webp";
import moveSoftly from "@/src/assets/move-softly/campaign-hero.webp";
import "./homepage.css";

export default function Home() {
  const home = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    
    if(!home.current)return;
    const root=home.current;
    const get=(s:string)=>root.querySelector<HTMLElement>(s)!;
    const controller=new AbortController();
    const {signal}=controller;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let running:Animation[]=[],active=false;
    function finish(){
      running.forEach(a=>a.cancel());
      running=[];
      get('.flight')?.remove();
      active=false;
      root.classList.remove('intro-pending');
    }
    function intro(){
      finish();
      if(reduced.matches || scrollY>10)return;
      const origin=get('.brand-dot').getBoundingClientRect();
      const target=get('.disc').getBoundingClientRect();
      const dx=target.x+target.width/2-origin.x-origin.width/2;
      const dy=target.y+target.height/2-origin.y-origin.height/2;
      const dot=document.createElement('div');
      dot.className='flight';
      dot.setAttribute('aria-hidden','true');
      Object.assign(dot.style,{left:(origin.x+scrollX)+'px',top:(origin.y+scrollY)+'px',width:origin.width+'px',height:origin.height+'px'});
      root.append(dot);
      active=true;
      function play(el:Element,frames:Keyframe[],start:number,duration:number,easing='ease-in-out'){
        const anim=el.animate(frames,{delay:start,duration,easing,fill:'both'});
        running.push(anim);
        return anim;
      }
      const fade=[{opacity:0},{opacity:1}];
      play(get('.brand'),fade,0,800);
      // One moving gradient in page coordinates keeps the reveal continuous
      // across the three text lines and the transparent portrait.
      const headline=get('h1 span:last-child b').getBoundingClientRect();
      const portrait=get('figure img').getBoundingClientRect();
      const feather=headline.width*.40;
      const begin=headline.left;
      const stacked=portrait.top>=headline.bottom;
      const photoStart=stacked?headline.right-portrait.width*.18:portrait.left;
      const end=photoStart+portrait.width+feather;
      const start=850, duration=3600;
      function wave(el:Element,left:number){
        const w=el.getBoundingClientRect().width;
        const edge=end-begin+feather;
        const mask='linear-gradient(90deg,#000 0px,#000 '+edge+'px,transparent '+(edge+feather)+'px)';
        function frame(x:number){
          const pos=(x-left-edge-feather)+'px 0px';
          return {maskImage:mask,maskRepeat:'no-repeat',maskSize:(edge+w+feather)+'px 100%',maskPosition:pos};
        }
        play(el,[frame(begin),frame(end)],start,duration,'cubic-bezier(.28,.14,.64,.96)');
      }
      for(const line of root.querySelectorAll('h1 b,article p'))wave(line,begin);
      wave(get('figure img'),photoStart);
      // Match the wipe easing at the centre of the face.
      const bez=(a:number,b:number,t:number)=>3*(1-t)*t*((1-t)*a+t*b)+t*t*t;
      const reveal=(photoStart+.43*portrait.width+.5*feather-begin)/(end-begin);
      let lo=0,hi=1;
      for(let i=0;i<18;i++){
        const t=(lo+hi)/2;
        if(bez(.14,.96,t)<reveal)lo=t;else hi=t;
      }
      const depart=start+duration*bez(.28,.64,hi);
      const em=parseFloat(getComputedStyle(get('h1 b')).fontSize);
      const r=Math.max(5,Math.min(10,em*.073));
      const ox=origin.left+origin.width/2,oy=origin.top+origin.height/2;
      // Use the actual typeset character positions. Oswald caps reach .81em.
      function landing(line:Element,index:number,fraction:number){
        const range=document.createRange();
        range.setStart(line.firstChild!,index);
        range.setEnd(line.firstChild!,index+1);
        const box=range.getBoundingClientRect(),row=line.getBoundingClientRect();
        return [box.x+box.width*fraction,row.y+row.height/2+(.452-.81)*em-r];
      }
      const e=landing(get('h1 b'),7,.69);
      const tee=landing(get('h1 span:last-child b'),9,.54);
      const center=[ox+dx,oy+dy];
      const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
      const sample=(count:number,fn:(t:number)=>Keyframe)=>Array.from({length:count+1},(_,i)=>fn(i/count));
      const hop=(a:number[],b:number[],h:number,t:number)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)-4*h*t*(1-t)];
      function frame([x,y]:number[],scale:number,squash=0){
        return {transform:'translate(' + x + 'px,' + y + 'px) scale(' + scale*(1+squash) + ',' + scale*(1-squash) + ')'};
      }
      const first=900,second=620,third=stacked?920:760;
      const impact=(t:number)=>.16*Math.max(0,1-Math.abs(t)/45);
      const path=sample(110,t=>{
        const ms=t*(first+second);
        const [x,y]=ms<first?hop([ox,oy],e,.31*em,ms/first):hop(e,tee,.57*em,(ms-first)/second);
        const squash=impact(ms-first)+impact(ms-first-second);
        return {...frame([x-ox,y-oy+r*squash],mix(1,2*r/origin.width,Math.min(1,t*4)),squash),opacity:1};
      });
      const handoff=depart+first+second;
      const flight=play(dot,path,depart,first+second,'linear');
      flight.effect?.updateTiming({fill:'none'});
      dot.style.opacity='0';
      flight.onfinish=()=>dot.remove();
      // Continue with the real disc under the transparent portrait.
      const radius=target.width/2;
      const grow=350;
      const behind=sample(146,t=>{
        const ms=t*(third+grow),u=Math.min(1,ms/third);
        const [x,y]=hop(tee,center,.53*em,u);
        const bend=stacked?Math.sin(Math.PI*u)*Math.min(em*.82,innerWidth-tee[0]-r):0;
        // Start growing at takeoff and ease into the final radius.
        const size=mix(r,radius,t*(.65+t*(1.7-1.35*t)));
        return {...frame([x-center[0]+bend,y-center[1]+r*impact(ms)],size/radius,impact(ms)),opacity:1};
      });
      const disc=get('.disc');
      play(disc,[{opacity:0},{opacity:0}],0,handoff,'linear');
      const settle=play(disc,behind,handoff,third+grow,'linear');
      settle.effect?.updateTiming({fill:'forwards'});
      const done=handoff+third+grow;
      play(get('nav'),fade,done-470,900).onfinish=finish;
    }
    const skip=()=>{finish();controller.abort()};
    window.addEventListener('scroll',()=>{if(scrollY>15)skip()},{passive:true,signal});
    window.addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='Tab')skip()},{signal});
    const width=innerWidth;
    window.addEventListener('resize',()=>{if(active&&width!==innerWidth)skip()},{signal});
    reduced.addEventListener('change',skip,{signal});
    if(location.hash||reduced.matches||scrollY>10)skip();
    else {
      const portrait=root.querySelector<HTMLImageElement>('figure img')!;
      Promise.race([Promise.allSettled([document.fonts.ready,portrait.decode()]),new Promise(resolve=>setTimeout(resolve,1200))]).then(()=>{
        if(!signal.aborted)intro();
      });
    }
    return skip;
  }, []);
  return (
    <div ref={home} className="portfolio-home intro-pending">
      <style>{`.portfolio-home .brand:after{display:none}
.portfolio-home .brand,.portfolio-home nav a{white-space:nowrap}
.portfolio-home .brand-dot{display:inline-block;width:.42em;height:.42em;margin-left:5px;background:var(--accent);border-radius:50%}
.portfolio-home .flight{position:absolute;z-index:10;background:var(--accent);border-radius:50%;pointer-events:none}
.portfolio-home h1 b{width:max-content;padding-inline-end:.06em;margin-inline-end:-.06em}
.portfolio-home article p{width:fit-content}
@media(prefers-reduced-motion:no-preference){
.portfolio-home.intro-pending :is(header,.disc,figure img,h1 b,article p){animation:home-wait 1.6s step-end}
@keyframes home-wait{from{opacity:0}to{opacity:1}}
}
@media(max-width:740px){
.portfolio-home .hero{min-height:min(calc(90svh - 74px),145vw)}
.portfolio-home figure{width:100%;margin-right:-10%}
}
@media(max-width:380px){
.portfolio-home nav{gap:2.6vw}
.portfolio-home header{font-size:clamp(8px,2.7vw,10px)}
.portfolio-home .brand{font-size:3.55vw}
}`}</style>
      <div className="portfolio-wrap">
<header id="top"><a className="brand" href="#top">Adhvaid MV<span className="brand-dot" aria-hidden="true" /></a><nav><a href="#work">Work</a><a href="#about">About</a><a href="#connect">Let’s connect</a></nav></header>
<main><div className="hero"><figure><div className="disc"></div><img src="/images/homepage/portrait.webp" alt="Adhvaid MV" width="1292" height="1218" /></figure><article><h1><span><b>Creative</b></span> <span><b>Strategist<i>.</i></b></span></h1><p>Curious about people. Intentional about brands.</p></article></div>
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
