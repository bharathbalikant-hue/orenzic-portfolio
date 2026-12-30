import {useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import '@fontsource/anton/latin-400.css'
import '@fontsource/space-grotesk/latin-400.css'
import '@fontsource/space-grotesk/latin-700.css'
import './style.css'
import logo from './logo.png'
gsap.registerPlugin(ScrollTrigger)
const mail='mailto:orenzic_technologies@viastra.in?subject=Project%20enquiry',site='https://www.orenzic.in'
const domains=[['Frontend development','Responsive interfaces, modern web experiences and interactive layouts.'],['Backend development','Scalable APIs, database architecture, authentication and reliable server-side applications.'],['Full stack development','End-to-end applications joining interfaces, backend services and databases.'],['Agentic AI and artificial intelligence','AI applications, autonomous agents and contextual chatbots.']]
const more=[['Responsive interfaces for desktop and mobile','Interactive layouts and modern web experiences','Tools: React, HTML, CSS, JavaScript'],['APIs designed to scale','Database architecture and authentication','Tools: Node.js, Python, REST APIs'],['Interface, backend and database built together','One application, from the first screen to the stored data'],['Autonomous agents and contextual chatbots','AI applications and AI-powered solutions','Areas: machine learning, LLMs, AI agents']]
const More=({items})=><details onToggle={()=>ScrollTrigger.refresh()}><summary>View details</summary><ul>{items.map(x=><li key={x}>{x}</li>)}</ul></details>
const tech=[
 {
  name:'Frontend',
  summary:'Crafting fast, accessible, and interactive user interfaces across desktop and mobile.',
  items:[
   ['React','UI Architecture','Component-driven SPAs, reusable UI systems, and reactive state management.'],
   ['HTML5','Semantic Markup','Accessible document structure, SEO metadata, and native media integration.'],
   ['CSS3','Design & Layout','Responsive Grid & Flexbox, fluid typography, glassmorphism, and mobile-first styling.'],
   ['JavaScript (ES6+)','Client Logic','Async API orchestration, dynamic DOM control, and interactive user flows.'],
   ['Vite & GSAP','Build & Motion','Fast bundling, ScrollTrigger choreography, and smooth scroll experiences.']
  ]
 },
 {
  name:'Backend',
  summary:'Engineering reliable APIs, secure authentication, and scalable server architectures.',
  items:[
   ['Node.js','Server Runtime','Event-driven services, real-time endpoints, and high-concurrency backends.'],
   ['Python','Services & Data','FastAPI/Flask backends, automation pipelines, and AI service orchestration.'],
   ['REST APIs','Integration','Clean versioned endpoints, request validation, and token-based authentication.'],
   ['Databases & Cloud','Data Layer','Structured & NoSQL storage, Firebase, edge hosting, and production monitoring.']
  ]
 },
 {
  name:'Artificial intelligence',
  summary:'Building practical AI systems, autonomous agents, and context-aware applications.',
  items:[
   ['LLMs','Language & Reasoning','Prompt engineering, structured outputs, function calling, and contextual chat.'],
   ['AI Agents','Autonomous Workflows','Multi-step task planning, tool execution, and automated decision pipelines.'],
   ['Machine Learning','Predictive Models','Classification, pattern recognition, embeddings, and custom model pipelines.'],
   ['RAG & Vector Search','Knowledge Retrieval','Grounding AI responses in private documents and live domain data.']
  ]
 }
]
const team=[['Jalla Rohith Krishna','Founder'],['Balikanti Bharath','Co-Founder'],['T. Swathi Priya','Member'],['T. Vyshnavi','Member'],['P. Rasagna','Member']]
const steps=[['Understand','The problem and the project requirements.'],['Design','The architecture and the experience.'],['Engineer','The solution, with appropriate technologies.'],['Deliver','Test, refine and deliver the product.']]
const projects=[
 {
  title:'VIASTRA',
  category:'Travel Safety & Emergency Response',
  url:'https://viastra.in',
  img:'./projects/viastra.png',
  desc:'Real-time incident reporting, live mapping, and connected emergency response platform.',
  features:['Emergency response & SOS','Live location and incident tracking','Emergency QR & trusted contacts','Community-powered road safety']
 },
 {
  title:'NEXORA',
  category:'AI Website Builder',
  url:'https://nexora-7ai.web.app/',
  img:'./projects/nexora.jpg',
  desc:'AI-powered website builder that turns natural-language prompts into modern, responsive web layouts.',
  features:['Prompt-to-website generation','Live interactive studio canvas','Modern responsive templates','Instant deployment workflow']
 },
 {
  title:'SWAZORA',
  category:'E-Commerce Platform',
  url:'https://swazora.vercel.app/',
  img:'./projects/swazora.jpg',
  desc:'Modern online shopping destination featuring curated essentials, fast browsing, and seamless checkout.',
  features:['1000+ curated products','Category & deal discovery','Responsive mobile-first storefront','Fast cart and checkout flow']
 },
 {
  title:'CHEAT SHIKARII',
  category:'Food Discovery & Ordering',
  url:'https://cheat-shikarii.vercel.app/',
  img:'./projects/cheat-shikari.png',
  desc:'Vibrant food discovery and ordering experience built around fresh ingredients and community picks.',
  features:['Interactive menu & popular picks','Explore & community food stories','Multi-language & search support','Responsive desktop & mobile UI']
 },
 {
  title:'OPTIQUE',
  category:'Premium Eyewear Store',
  url:'https://glasses-95954.web.app/',
  img:'./projects/glasses.png',
  desc:'Luxury eyewear storefront blending classic aesthetics with interactive frame collections and cart.',
  features:['Signature eyewear showcase','Interactive collection explorer','Live shopping cart & account','Minimalist dark-mode UI']
 },
 {
  title:'MRDU RIDE',
  category:'Campus Mobility (GOMATE)',
  url:'https://mrduride.web.app/',
  img:'./projects/mrduride.png',
  desc:'Campus-verified ride-sharing PWA built for university students with institutional email authentication.',
  features:['Verified university email login','Installable mobile PWA experience','Campus ride matching','Secure student authentication']
 },
 {
  title:'RB VERTIXO',
  category:'Cloud Hosting & Deployments',
  url:'https://rb-vretixo.web.app/',
  img:'./projects/vretixo.png',
  desc:'High-performance static hosting and zero-config deployment platform with global edge delivery and auto-SSL.',
  features:['Drag-and-drop ZIP/TAR deployments','Global edge CDN & 99.99% uptime','Auto-SSL & instant rollbacks','Real-time infrastructure status']
 },
 {
  title:'SUPRAA',
  category:'Automotive & Racing Concept',
  url:'https://kaleidoscopic-torte-28b043.netlify.app/',
  img:'./projects/kaleidoscopic.png',
  desc:'High-contrast racing division concept showcase engineered around pure performance, telemetry, and precision.',
  features:['Interactive garage & spec explorer','Performance & design storytelling','Book a drive booking flow','Sleek dark-mode editorial UI']
 }
]
const nav=['about','services','work','technology','team','internships','contact']
function App(){
 const[pct,setPct]=useState(0),[open,setOpen]=useState(false),[group,setGroup]=useState(0)
 const videoRef=useRef(null)
 useEffect(()=>{
  let done=0;const tick=()=>{setPct(p=>Math.max(p,Math.round(++done/2*100)))}
  document.fonts.ready.then(tick)
  const vid=videoRef.current
  let vidReady=false
  const markVid=()=>{if(vidReady)return;vidReady=true;tick()}
  const fallbackTimer=setTimeout(markVid,1500)
  const tryPlay=()=>{
   if(!vid)return
   vid.muted=true
   vid.defaultMuted=true
   const p=vid.play()
   if(p&&typeof p.catch==='function')p.catch(()=>{})
  }
  if(vid){
   if(vid.readyState>=2){markVid();tryPlay()}
   else{
    vid.addEventListener('loadeddata',markVid,{once:true})
    vid.addEventListener('canplay',()=>{markVid();tryPlay()},{once:true})
   }
   tryPlay()
  }else{markVid()}
  const unlockPlay=()=>{tryPlay();removeEventListener('pointerdown',unlockPlay);removeEventListener('touchstart',unlockPlay)}
  addEventListener('pointerdown',unlockPlay,{passive:true})
  addEventListener('touchstart',unlockPlay,{passive:true})

  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  if(reduced){
   if(vid)vid.pause()
   return()=>{clearTimeout(fallbackTimer);removeEventListener('pointerdown',unlockPlay);removeEventListener('touchstart',unlockPlay)}
  }

  let targetRate=1
  const l=new Lenis({anchors:true})
  l.on('scroll',e=>{
   ScrollTrigger.update()
   const v=Math.abs(e.velocity||0)
   targetRate=Math.min(3.5,1+v*0.09)
  })
  const raf=t=>{
   l.raf(t*1000)
   if(vid&&!vid.paused){
    targetRate+=(1-targetRate)*0.06
    const next=Math.max(0.75,Math.min(3.5,vid.playbackRate+(targetRate-vid.playbackRate)*0.15))
    if(Math.abs(vid.playbackRate-next)>0.01)vid.playbackRate=next
   }
  }
  gsap.ticker.add(raf)

  const ctx=gsap.context(()=>{
   const A=(sel,from,trigger=sel,more={})=>gsap.from(sel,{...from,duration:.9,ease:'power3.out',...more,scrollTrigger:{trigger,start:'top 75%',toggleActions:'play none none reverse'}})
   // About: two sides meet, tagline stamps in
   A('#about h2',{x:-300,opacity:0},'#about');A('#about p:not(.tag)',{x:300,opacity:0},'#about');A('#about .tag',{scale:3,rotate:-12,opacity:0},'#about',{delay:.5,ease:'back.out(2)'})
   // Services: heading rises, cards swing open
   A('#services h2',{y:120,skewY:8,opacity:0},'#services');gsap.utils.toArray('.d').forEach((e,i)=>A(e,{rotateY:i%2?70:-70,x:i%2?200:-200,opacity:0,transformPerspective:900},e))
   // Work: project opens from a circle
   A('#work h2',{letterSpacing:'.3em',opacity:0},'#work');gsap.utils.toArray('.case').forEach(e=>gsap.fromTo(e,{clipPath:'circle(0% at 10% 20%)'},{clipPath:'circle(150% at 10% 20%)',duration:1.4,scrollTrigger:{trigger:e,start:'top 75%',toggleActions:'play none none reverse'}}))
   // Technology: nodes burst into the network
   A('#technology h2',{scale:.3,opacity:0},'#technology');A('.net li',{scale:0,y:-80},'.net',{stagger:.12,ease:'elastic.out(1,.5)',duration:1.4})
   // Team: rows flip up one by one
   A('#team h2',{x:200,opacity:0},'#team');A('.team li',{rotateX:-90,opacity:0,transformOrigin:'top',transformPerspective:700},'.team',{stagger:.15});A('.team i',{rotate:-360,scale:0},'.team',{stagger:.15,delay:.2})
   // Internships: words climb like steps
   A('#internships h2',{y:200,rotate:8,opacity:0},'#internships');A('#internships p',{y:80,opacity:0},'#internships',{delay:.3})
   // Process: steps drop onto the timeline
   A('#process h2',{y:-100,opacity:0},'#process');A('.steps li',{y:-160,opacity:0},'.steps',{stagger:.25,ease:'bounce.out'})
   // Contact: lime panel wipes in, headline zooms
   gsap.fromTo('#contact',{clipPath:'circle(0% at 50% 100%)'},{clipPath:'circle(150% at 50% 100%)',ease:'none',scrollTrigger:{trigger:'#contact',scrub:true,start:'top bottom',end:'top 15%'}});A('#contact h2',{scale:2,opacity:0},'#contact')
   gsap.to('.bar',{scaleX:1,ease:'none',scrollTrigger:{scrub:true,start:0,end:'max'}})
   gsap.from('.line',{scaleX:0,ease:'none',scrollTrigger:{trigger:'.steps',scrub:true,start:'top 80%',end:'top 30%'}})

   // Slide-to-slide background animation movement for Desktop & Mobile
   const mm=gsap.matchMedia()
   const buildBgSlideTimeline=(keyframes)=>{
    const tl=gsap.timeline({
     scrollTrigger:{
      trigger:'main',
      start:'top top',
      end:'bottom bottom',
      scrub:0.8
     }
    })
    keyframes.forEach(kf=>tl.to('.bg-video-motion',{...kf,ease:'sine.inOut',duration:1}))
   }
   mm.add('(min-width: 769px)',()=>{
    gsap.set('.bg-video-motion',{xPercent:0,yPercent:0,scale:1,rotate:0})
    buildBgSlideTimeline([
     {xPercent:-5,yPercent:-1.5,scale:1.06,rotate:-1.5}, // about (right-aligned)
     {xPercent:5,yPercent:-2.5,scale:1.1,rotate:2},     // services
     {xPercent:-3.5,yPercent:2,scale:1.14,rotate:-2},   // work
     {xPercent:-6,yPercent:-1,scale:1.08,rotate:1.5},   // technology (right-aligned)
     {xPercent:0,yPercent:2.5,scale:1.05,rotate:0},     // team
     {xPercent:4.5,yPercent:-2,scale:1.12,rotate:2},    // internships
     {xPercent:-4,yPercent:1.5,scale:1.07,rotate:-1.5}, // process
     {xPercent:0,yPercent:0,scale:1.16,rotate:0}        // contact
    ])
   })
   mm.add('(max-width: 768px)',()=>{
    gsap.set('.bg-video-motion',{xPercent:0,yPercent:0,scale:1.02,rotate:0})
    buildBgSlideTimeline([
     {xPercent:-3,yPercent:-2,scale:1.08,rotate:-1.2},
     {xPercent:3,yPercent:-3,scale:1.12,rotate:1.5},
     {xPercent:-2.5,yPercent:2,scale:1.15,rotate:-1.5},
     {xPercent:-3.5,yPercent:-1.5,scale:1.1,rotate:1},
     {xPercent:0,yPercent:2.5,scale:1.06,rotate:0},
     {xPercent:3,yPercent:-2,scale:1.13,rotate:1.5},
     {xPercent:-2.5,yPercent:1.5,scale:1.09,rotate:-1},
     {xPercent:0,yPercent:0,scale:1.16,rotate:0}
    ])
   })
  })

  const dot=document.querySelector('.dot')
  const fine=matchMedia('(pointer: fine)').matches
  const move=e=>{
   if(dot)gsap.to(dot,{x:e.clientX,y:e.clientY,duration:.25})
   if(fine){
    const nx=(e.clientX/innerWidth-.5)*2
    const ny=(e.clientY/innerHeight-.5)*2
    gsap.to('.bg-video-parallax',{xPercent:-nx*1.8,yPercent:-ny*1.8,duration:.9,ease:'power2.out',overwrite:'auto'})
   }
  }
  addEventListener('pointermove',move)
  return()=>{
   clearTimeout(fallbackTimer)
   ctx.revert()
   l.destroy()
   gsap.ticker.remove(raf)
   removeEventListener('pointermove',move)
   removeEventListener('pointerdown',unlockPlay)
   removeEventListener('touchstart',unlockPlay)
  }
 },[])
 return <>
  {pct<100&&<div className="load" role="status"><b>{pct}%</b>Orenzic</div>}
  <div className="bg-stage" aria-hidden="true">
   <div className="bg-video-parallax">
    <div className="bg-video-motion">
     <video ref={videoRef} className="bg-video" src="./bg-animation.mp4" autoPlay muted loop playsInline preload="auto"/>
    </div>
   </div>
  </div>
  <div className="dot"/><div className="bar"/>
  <header><a href="#home" className="brand"><img src={logo} alt=""/>Orenzic<small>Technologies</small></a><button aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button><nav className={open?'open':''}>{nav.map(n=><a key={n} href={'#'+n} onClick={()=>setOpen(false)}>{n[0].toUpperCase()+n.slice(1)}</a>)}<a className="btn nav-cta" href={mail} onClick={()=>setOpen(false)}>Start a project</a></nav><a className="btn start" href={mail}>Start a project<i/></a></header>
  <main>
   <section id="home"><p className="pill">Orenzic Technologies · 2026 internship program</p><h1>Design<br/>Without<br/>Limits<i/></h1><p className="glass">Orenzic Technologies (orenzic.in): practical learning, real-world projects and technical skills. Explore our official project-based internship tracks for 2026.</p><a className="btn explore" href="#internships">Explore internships →</a></section>
   <section id="about" className="right"><h2>Technology with purpose.</h2><p>Orenzic Technologies LLP focuses on <mark>software engineering</mark>, <mark>artificial intelligence</mark> and <mark>modern digital solutions</mark>. We turn creative ideas into practical software, websites and mobile apps.</p><p className="tag">Innovate. Build. Transform.</p></section>
   <section id="services"><h2>Engineering what’s next.</h2>{domains.map(([t,d],i)=><article key={t} className={'d d'+i}><h3>{t}</h3><p>{d}</p><More items={more[i]}/></article>)}</section>
   <section id="work"><h2>Built with intelligence.</h2><div className="work-grid">{projects.map(p=><article key={p.title} className="case"><a className="case-media" href={p.url} target="_blank" rel="noopener noreferrer"><img src={p.img} alt={p.title+' project preview'} loading="lazy"/><span>{p.category}</span></a><div className="case-body"><h3>{p.title}</h3><p>{p.desc}</p><More items={p.features}/><a className="btn" href={p.url} target="_blank" rel="noopener noreferrer">View project →</a></div></article>)}</div></section>
   <section id="technology" className="right"><h2>Tools behind the thinking.</h2><p className="tech-summary">{tech[group].summary}</p><div className="tech-tabs">{tech.map((g,i)=><button key={g.name} aria-pressed={group===i} onClick={()=>setGroup(i)}>{g.name}</button>)}</div><ul className="net">{tech[group].items.map(([title,role,desc])=><li key={title}><span className="tech-role">{role}</span><h3>{title}</h3><p>{desc}</p></li>)}</ul></section>
   <section id="team"><h2>People behind Orenzic.</h2><ul className="team">{team.map(([n,role])=><li key={n}><i aria-hidden="true">{n.replace(/^.\. /,'')[0]}</i><h3>{n}</h3>{role}</li>)}</ul></section>
   <section id="internships"><h2>Learn by building.</h2><p><mark>Project-based learning</mark> with <mark>practical tasks</mark> in frontend, backend, full stack, and agentic AI and artificial intelligence.</p><a className="btn" href={site}>Explore internship opportunities →</a></section>
   <section id="process"><h2>From an idea to engineering.</h2><div className="steps"><div className="line"/><ol>{steps.map(([t,d])=><li key={t}><h3>{t}</h3>{d}</li>)}</ol></div></section>
   <section id="contact"><h2>Have an idea? Let’s engineer it.</h2><p><mark>Tell us what you want to build.</mark></p><a className="btn" href={mail}>Start a conversation →</a></section>
  </main>
  <footer><b>ORENZIC TECHNOLOGIES LLP</b><a href={site}>orenzic.in</a><a href={mail}>orenzic_technologies@viastra.in</a><a href="#home">Back to top</a><span>© 2026 Orenzic Technologies LLP</span></footer>
 </>
}
createRoot(document.getElementById('root')).render(<App/>)
