"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronLeft, ChevronRight, Search, Pause, Play } from "lucide-react";
const slides = [
 {label:"01 / SOUND", title:"Make space for your next big idea.", image:"photo-1598488035139-bdbb2231ce04", desc:"Discover recording rooms, production studios and spaces built for creative work."},
 {label:"02 / IMAGE", title:"Your vision deserves a stage.", image:"photo-1492691527719-9d1e07e534b4", desc:"Find photography spaces and film studios for your next production."},
 {label:"03 / VOICE", title:"Let your creativity be heard.", image:"photo-1590602847861-f357a9332bbc", desc:"Explore podcast lounges and recording spaces for your next conversation."},
];
export default function PremiumHero(){
 const [index,setIndex]=useState(0); const [playing,setPlaying]=useState(false); const [q,setQ]=useState(""); const [category,setCategory]=useState(""); const router=useRouter();
 useEffect(()=>{if(!playing)return;const id=window.setInterval(()=>setIndex(i=>(i+1)%slides.length),6500);return()=>window.clearInterval(id)},[playing]);
 const slide=slides[index];
 return <section className="mx-auto max-w-[1440px] px-4 pb-16 pt-5 md:px-10 lg:px-16">
  <div className="premium-hero relative isolate flex min-h-[560px] flex-col justify-end overflow-hidden rounded-[2rem] bg-[#211C30] p-7 text-white md:min-h-[650px] md:p-14" aria-roledescription="carousel" aria-label="Creative spaces">
   <div key={slide.image} className="premium-hero-image absolute inset-0 -z-20 bg-cover bg-center" style={{backgroundImage:`url(https://images.unsplash.com/${slide.image}?auto=format&fit=crop&w=1800&q=85)`}}/>
   <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#171124]/95 via-[#171124]/70 to-[#171124]/15"/>
   <div key={slide.label} className="premium-enter max-w-3xl" aria-live="polite"><p className="mb-5 text-xs font-bold uppercase tracking-[.25em] text-violet-200">StudioSpace / {slide.label}</p><h1 className="text-5xl font-semibold leading-[1.04] tracking-[-.055em] md:text-7xl lg:text-8xl">{slide.title}</h1><p className="mt-6 max-w-lg text-base leading-7 text-white/85 md:text-lg">{slide.desc}</p><div className="mt-8 flex flex-wrap gap-3"><Link href="/studios" className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-4 font-semibold text-[#201A2D] hover:bg-violet-100">Explore Studios <ArrowRight size={18}/></Link><Link href="/host/apply" className="rounded-full border border-white/50 px-6 py-4 font-semibold hover:bg-white/15">Host Your Space</Link></div></div>
   <div className="mt-12 flex flex-wrap items-center justify-between gap-4"><div className="flex gap-2">{slides.map((s,i)=><button key={s.label} type="button" aria-label={`Show slide ${i+1}`} aria-pressed={i===index} onClick={()=>setIndex(i)} className={`h-3 rounded-full transition-all ${i===index?'w-10 bg-white':'w-3 bg-white/45'}`}/>)}</div><div className="flex gap-2">{[{label:'Previous slide',icon:ChevronLeft,action:()=>setIndex(i=>(i+2)%3)},{label:playing?'Pause slideshow':'Play slideshow',icon:playing?Pause:Play,action:()=>setPlaying(v=>!v)},{label:'Next slide',icon:ChevronRight,action:()=>setIndex(i=>(i+1)%3)}].map(({label,icon:Icon,action})=><button key={label} type="button" aria-label={label} onClick={action} className="rounded-full border border-white/40 p-3 hover:bg-white/20"><Icon size={19}/></button>)}</div></div>
  </div>
  <form onSubmit={e=>{e.preventDefault();const params=new URLSearchParams();if(q.trim())params.set('q',q.trim());if(category)params.set('category',category);router.push(`/studios?${params.toString()}`)}} className="relative mx-auto -mt-3 grid max-w-5xl gap-4 rounded-3xl border border-violet-100 bg-white p-5 shadow-xl dark:border-white/10 dark:bg-[#211C30] md:grid-cols-[1fr_1fr_auto] md:p-7">
   <label className="grid gap-2 text-xs font-semibold uppercase tracking-wider">Location or studio<input value={q} onChange={e=>setQ(e.target.value)} placeholder="Where do you want to create?" className="min-w-0 rounded-xl border border-gray-200 bg-transparent p-3 text-sm font-normal normal-case tracking-normal dark:border-white/20"/></label>
   <label className="grid gap-2 text-xs font-semibold uppercase tracking-wider">Studio category<select value={category} onChange={e=>setCategory(e.target.value)} className="rounded-xl border border-gray-200 bg-transparent p-3 text-sm font-normal normal-case tracking-normal dark:border-white/20 dark:bg-[#211C30]"><option value="">All studios</option>{['Photography','Film & Production','Podcast Lounge','Music Suite','Art Workshop'].map(c=><option key={c}>{c}</option>)}</select></label>
   <button type="submit" className="flex items-center justify-center gap-2 self-end rounded-xl bg-[#6941C6] px-7 py-3.5 font-semibold text-white hover:bg-[#5230A5]"><Search size={18}/> Find a space</button>
  </form>
 </section>
}
