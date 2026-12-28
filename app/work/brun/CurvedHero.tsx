"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import hero from "@/src/assets/brun/hero-film.webp";

export default function CurvedHero() {
 const ref = useRef<HTMLDivElement>(null);
 useEffect(() => {
 const screen = ref.current!;
 const img = screen.querySelector("img")!;
 const canvas = screen.querySelector("canvas")!;
 const ctx = canvas.getContext("2d");
 if (!ctx) return;
 const render = () => {

   if (!img.naturalWidth || !screen.clientWidth) return;
   const w = canvas.width = Math.min(3600, Math.round(screen.clientWidth * Math.max(2,devicePixelRatio)));
   const h = canvas.height = Math.round(w * screen.clientHeight / screen.clientWidth);
   const depth = w/h < 2 ? .105 : .172;
   const sourceWidth = Math.min(img.naturalWidth,img.naturalHeight*w/(h*(1-depth)));
   const left = (img.naturalWidth-sourceWidth)/2;
   // A shallow concave screen, with the centre receding from the viewer.
   function project(t: number) {return left+sourceWidth*(.5+.5*t*(1+.065*(1-t*t)))}
   for(let x=0;x<w;x++) {
     const t=2*(x+.5)/w-1;
     const inset=h*.5*depth*(1-t*t);
     const sx=project(t-1/w);
     ctx.drawImage(img,sx,0,project(t+1/w)-sx,img.naturalHeight,x,inset,1,h-2*inset);
   }
   screen.classList.add('ready');
 };
 const observer = new ResizeObserver(render);
 observer.observe(screen);
 img.addEventListener("load",render);
 render();
 return () => {
   observer.disconnect();
   img.removeEventListener("load",render);
 };
 }, []);
 return <div className="screen" ref={ref}>
   <Image src={hero} alt="A group of people in a Tamil street, framed by garlands, a temple tower and slashes of red" unoptimized preload />
   <canvas aria-hidden="true" />
 </div>;
}
