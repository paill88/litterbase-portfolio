const URLS={
  cleanPick:'https://www.cleanwalkerrobotics.com/demos/pick-and-compact',
  clean3d:'https://www.cleanwalkerrobotics.com/demos/3d-robot-viewer',
  paper:'https://arxiv.org/pdf/2603.10529',
  tai:'https://www.sixthtone.com/news/1016069',
  independent:'https://www.independent.co.uk/news/ap-kathmandu-mount-everest-nepal-sherpas-b2575088.html',
  ha:'https://haexpeditions.com/news/rubbish-on-mount-everest/',
  everest:'https://everestchronicle.com/everests-highest-camp-is-becoming-a-rubbish-dump',
  wef:'https://www.weforum.org/stories/nature-and-biodiversity/sherpa-climbers-carried-out-the-highest-ever-spring-clean-this-is-what-they-found',
  eocoa:'https://www.eocaconservation.org/projects/clean-up-tour-switzerland-italy-2024-2025/',
  canva:'https://www.canva.com/design/DAHbEZ-eeCA/4Y4gzNGPamlAbu1rd0kkiQ/edit?ui=e30',
  doc:'https://docs.google.com/document/d/1Pwv7ehd7a2ZWLAcNWAtnitruwk6Dl_aOCobgDo9KJMA/edit?tab=t.0',
  nvidia:'https://images.nvidia.com/nvimages/gtc/pdf/GTC2025_Highlights_v2.pdf',
  spacex:'https://content.spacex.com/cms-assets/FINAL_Documents%20and%20Updates/SpaceX%20IPO%20Roadshow.pdf',
  gecko:'https://www.geckorobotics.com/',
  chat1:'https://chatgpt.com/c/6afac5a5-ea2c-83ed-81f5-da182fffc90c',
  chat2:'https://chatgpt.com/g/g-p-6af9c5102f708191a36b8aeae2c93694-hackathon-pitch/c/6afac6f7-4e68-83eb-9caa-0afef23cf641',
  chat3:'https://chatgpt.com/c/6af9b8b7-efb8-83eb-a872-fe3995192ab2',
  lerobot:'https://huggingface.co/docs/lerobot/index',
  il:'https://huggingface.co/docs/lerobot/en/il_robots',
  real:'https://huggingface.co/docs/lerobot/main/en/getting_started_real_world_robot'
};

const IMAGES={
  mountain:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  lab:'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80',
  robot:'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
  pitch:'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
  trash:'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80',
  team:'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
  field:'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
  code:'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80'
};

const references=[
  {title:'Hugging Face LeRobot',type:'Official documentation',group:'Technical',url:URLS.lerobot,desc:'Framework overview: teleoperate, record demonstrations, train a policy, and deploy it.',insight:'Core background for the SO-101 and manipulation workflow.'},
  {title:'Imitation learning on real-world robots',type:'Official tutorial',group:'Technical',url:URLS.il,desc:'Reference for recording and training robotic policies with demonstration data.',insight:'Useful for understanding how grasping behavior can be learned.'},
  {title:'Real-world robot setup and teleoperation',type:'Official tutorial',group:'Technical',url:URLS.real,desc:'SO-101 leader/follower setup, calibration, camera configuration and deployment guidance.',insight:'Most directly related to the calibration story documented in the portfolio.'},
  {title:'BinWalker — Quadruped Manipulator for Litter Collection',type:'Robotics paper',group:'Technical',url:URLS.paper,desc:'Research on a legged litter-collection robot with manipulation and onboard storage.',insight:'Closest architectural parallel to the Hannibal concept.'},
  {title:'CleanWalker — Pick & Compact',type:'Interactive demo',group:'Technical',url:URLS.cleanPick,desc:'A collection-cycle visualization showing detect → approach → grip → deposit.',insight:'Great inspiration for visually showing a robotics loop.'},
  {title:'CleanWalker — 3D robot viewer',type:'Interactive demo',group:'Technical',url:URLS.clean3d,desc:'An early concept viewer of a litter-collecting quadruped.',insight:'Supports the idea of making the robot tangible with interactive visuals.'},
  {title:'Robot dogs transporting rubbish on Mount Tai',type:'Field precedent',group:'Competitors',url:URLS.tai,desc:'Coverage of robot dogs being used to transport supplies and waste on mountain terrain.',insight:'A strong precedent for mountain robotics, though not for autonomous picking.'},
  {title:'Everest cleanup reporting',type:'Reporting',group:'Problem evidence',url:URLS.independent,desc:'Real conditions, cleanup effort and difficulty in extreme terrain.',insight:'Useful for showing urgency and human burden.'},
  {title:'Rubbish on Mount Everest',type:'Article',group:'Problem evidence',url:URLS.ha,desc:'Context around litter accumulation on Everest.',insight:'Supports visual problem framing.'},
  {title:'Everest’s highest camp becoming a rubbish dump',type:'Reporting',group:'Problem evidence',url:URLS.everest,desc:'Evidence of severe waste accumulation at altitude.',insight:'A visually striking example of the problem.'},
  {title:'Sherpa climbers’ spring clean',type:'World Economic Forum',group:'Problem evidence',url:URLS.wef,desc:'Reporting on the people doing difficult cleanup work.',insight:'Strong for human-centered storytelling.'},
  {title:'EOCA Clean-Up Tour Switzerland / Italy 2024–2025',type:'Conservation project',group:'Market evidence',url:URLS.eocoa,desc:'Alpine cleanup project. Research notes cite 9.2 tonnes removed across 85 events.',insight:'Grounds the problem in regional alpine cleanup activity.'},
  {title:'NVIDIA GTC 2025 Highlights',type:'Presentation reference',group:'Presentation',url:URLS.nvidia,desc:'Reference for visual hierarchy, event storytelling, and product-stage presentation style.',insight:'Useful for a modern, design-driven technical narrative.'},
  {title:'SpaceX IPO Roadshow',type:'Presentation reference',group:'Presentation',url:URLS.spacex,desc:'High-contrast storytelling and information architecture reference.',insight:'Good inspiration for a bold pitch sequence.'},
  {title:'Gecko Robotics',type:'Design reference',group:'Presentation',url:URLS.gecko,desc:'Industrial robotics visual language with strong field imagery and bold typography.',insight:'Primary design inspiration for this portfolio.'},
  {title:'Final hackathon pitch — Canva',type:'Working presentation',group:'Presentation',url:URLS.canva,desc:'Your linked Canva presentation.',insight:'The linked deck is referenced, not imported.'},
  {title:'Pitch working outline — Google Doc',type:'Research notes',group:'Presentation',url:URLS.doc,desc:'Your evolving pitch notes, structure and supporting evidence.',insight:'Informed the narrative sequence used in the site.'},
  {title:'Hackathon conversation archive 01',type:'ChatGPT conversation',group:'Process archive',url:URLS.chat1,desc:'User-shared conversation link.',insight:'Direct chat content is not publicly embedded.'},
  {title:'Hackathon conversation archive 02',type:'ChatGPT conversation',group:'Process archive',url:URLS.chat2,desc:'User-shared project conversation link.',insight:'Best used as a reference trail rather than public content.'},
  {title:'Hackathon conversation archive 03',type:'ChatGPT conversation',group:'Process archive',url:URLS.chat3,desc:'Additional user-shared conversation link.',insight:'Pairs well with your field notes and retrospective story.'}
];

const defaultProfile={
  robotName:'Robot: Hannibal',
  author:'',
  built:'I worked on SO-101 setup, training the machine learning model, and building the pitch and presentation for LitterBase.',
  obstacle:'The hardest technical challenge was calibrating the two arms for teleoperation so they behaved consistently, while also dealing with camera obstruction and not enough data for training.',
  event:'Hackathon 2026 · Startup: LitterBase'
};

const baselineNotes=[
  {area:'SO-101 arm',title:'Calibration took repetition before it clicked',date:'HACKATHON / 2026',problem:'Both arms needed to be calibrated in a compatible way so the follower could correctly mirror the leader during teleoperation.',solution:'I went through the Hugging Face documentation and practiced the procedure several times before doing it properly.',outcome:'Calibration became a documented turning point in making the integrated prototype possible.'},
  {area:'Machine learning',title:'Training the arm to pick cans and bottles',date:'HACKATHON / 2026',problem:'The goal was to train the SO-101 arm to understand how to approach an object, estimate depth, position the gripper and apply the right grip force for bottles and cans.',solution:'I explored the LeRobot-style pipeline: collecting examples, thinking about grasp geometry, and framing the task as learned manipulation rather than simple object detection.',outcome:'The problem became clearer as a manipulation-learning task, but performance data and final policy metrics were not recorded in the available notes.'},
  {area:'Machine learning',title:'The RGB camera was blocked',date:'HACKATHON / 2026',problem:'The RGB camera was not working at first because the green screen was obstructing it.',solution:'The issue was identified as a setup/environment problem rather than a model problem. Camera visibility became part of the troubleshooting process before reliable recording.',outcome:'This clarified that data quality starts with the physical setup, not just the training script.'},
  {area:'Machine learning',title:'Not enough data for confident generalization',date:'HACKATHON / 2026',problem:'There was not enough data for the model to learn the task robustly.',solution:'The obvious next step was expanding the demonstration set across more object placements, angles and backgrounds.',outcome:'Data scarcity remained one of the main limitations during the hackathon.'},
  {area:'Integration',title:'From separate modules to an integrated prototype',date:'HACKATHON / 2026',problem:'The challenge was connecting setup, learning and story into a coherent demo rather than isolated parts.',solution:'I focused on the arm setup, ML task and pitch so the system could be presented as one prototype direction.',outcome:'Integrated prototype demonstrated.'}
];

const topics={
  ml:{label:'Machine learning',eyebrow:'01 / LEARNING TO GRASP',title:'Teaching the arm how to pick the object.',copy:'This part of the project was not about just detecting a can. It was about helping the SO-101 arm reason about approach, depth, placement and grip force so a bottle or can could be grasped correctly.',bullets:['Task framing: grasping bottles and cans with the SO-101 arm','Thinking about depth, end-effector placement and grip force','Challenge: limited data and an initially obstructed RGB camera','Research guided by Hugging Face LeRobot documentation'],docRef:[references[0],references[1]],image:IMAGES.lab},
  arm:{label:'SO-101 arm',eyebrow:'02 / HARDWARE SETUP',title:'Making the arms reliable enough to work together.',copy:'The hardware story was about setup and calibration. The important problem was not just getting the arm moving — it was getting both arms calibrated consistently enough for leader–follower teleoperation.',bullets:['SO-101 setup was one of my key contributions','Repeated calibration practice before the successful run','Consistency between two arms mattered more than a one-off motion test','Documentation-driven iteration played a major role'],docRef:[references[2]],image:IMAGES.robot},
  teleop:{label:'Teleoperation',eyebrow:'03 / CONTROL',title:'Leader–follower control only works when both sides agree.',copy:'Teleoperation was tied directly to calibration quality. If the neutral pose, ranges or joint directions do not line up, mirroring breaks down quickly.',bullets:['Teleoperation depends on matched arm behavior','Calibration is a prerequisite, not a detail','The portfolio shows the logic of the workflow even where exact logs were not preserved','Integrated prototype means the pieces came together sufficiently for a demonstration'],docRef:[references[2],references[4]],image:IMAGES.code},
  integration:{label:'Integration & testing',eyebrow:'04 / DEMO',title:'Turning isolated tasks into a project story.',copy:'The final milestone documented in the project is an integrated prototype demonstration. That makes the portfolio especially useful as a case study in engineering process: research, setup, troubleshooting, training and pitch design coming together in one arc.',bullets:['Integrated prototype demonstrated','LitterBase is presented as a startup concept','Hannibal is the robot identity anchoring the narrative','The pitch links technical effort to market need'],docRef:[references[3],references[14]],image:IMAGES.pitch}
};

const storyStages=[
  {title:'Problem framing',copy:'You started from mountain waste and cleanup difficulty, using Swiss and Everest references to understand the scale and urgency.',img:IMAGES.trash,accent:'var(--cyan)'},
  {title:'Technical benchmark',copy:'You investigated what already exists: quadruped manipulators, robot dog porters, collection-cycle demos and 3D concept viewers.',img:IMAGES.field,accent:'var(--violet)'},
  {title:'Arm setup & calibration',copy:'A very hands-on stage: getting the SO-101 hardware configured, then working through calibration until the two arms could align properly.',img:IMAGES.robot,accent:'var(--pink)'},
  {title:'Learning the grasp',copy:'The model had to support grasping bottles and cans, with camera reliability and demonstration quantity becoming major constraints.',img:IMAGES.lab,accent:'var(--lime)'},
  {title:'Prototype integration',copy:'Instead of isolated experiments, the goal became a coherent integrated prototype with a credible narrative.',img:IMAGES.team,accent:'var(--orange)'},
  {title:'Pitch construction',copy:'You turned the engineering process into a startup story for LitterBase, using bold presentation references and a stronger visual structure.',img:IMAGES.pitch,accent:'var(--cyan)'}
];

const productFlow=[
  {step:'01',title:'Sense the environment',desc:'Camera input matters because the system first needs reliable perception. The green screen obstruction showed how fragile this stage can be.'},
  {step:'02',title:'Map the grasp',desc:'The problem is not only “what is the object?” but “where should the arm go, at what depth, with what grip?”'},
  {step:'03',title:'Execute motion',desc:'SO-101 setup and teleoperation informed how the arm should physically move and reproduce intent.'},
  {step:'04',title:'Demonstrate the loop',desc:'The hackathon milestone was an integrated prototype demonstration, showing a credible system narrative rather than a final product.'}
];

const docShots=[
  {title:'Calibration practice',text:'Inspired by the Hugging Face documentation path you followed repeatedly before the successful calibration run.',label:'Documentation-inspired visual'},
  {title:'Training loop',text:'A simplified interpretation of the LeRobot flow: collect demonstrations → train → evaluate → improve data.',label:'Workflow sketch'},
  {title:'Pitch skeleton',text:'Based on your Google Doc and reference decks: problem, urgency, technical direction, demo, and market narrative.',label:'Portfolio storyboard'}
];

const $=(s,el=document)=>el.querySelector(s);
const $$=(s,el=document)=>[...el.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[m]));
const a=(href,label,cls='inline-link')=>`<a class="${cls}" href="${href}" target="_blank" rel="noreferrer">${label} ↗</a>`;
const stored=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const saved=()=>stored('fieldnotes_entries',[]);
const profile=()=>({...defaultProfile,...stored('fieldnotes_profile',{})});
const allNotes=()=>[...saved(),...baselineNotes];

function sectionTitle(eyebrow,title,copy=''){return `<div class="section-head reveal"><div><p class="eyebrow">${eyebrow}</p><h2>${title}</h2></div>${copy?`<p class="side-copy">${copy}</p>`:''}</div>`}
function resourceCard(r){return `<article class="resource-card reveal tilt"><div class="meta"><span>${esc(r.type)}</span><span>${esc(r.group)}</span></div><h3>${esc(r.title)}</h3><p>${esc(r.desc)}</p><p class="note">${esc(r.insight)}</p>${a(r.url,'Open source')}</article>`}
function imageCard(img,title,text){return `<article class="image-card reveal tilt" style="background-image:linear-gradient(180deg,transparent,rgba(7,16,24,.92)),url('${img}')"><div class="photo-overlay"><span class="badge">Visual checkpoint</span><h3>${title}</h3><p>${text}</p></div></article>`}
function noteCard(n){return `<article class="journal-note reveal tilt"><div class="metadata"><span>${esc(n.area)}</span><span>${esc(n.date||'FIELD NOTE')}</span></div><h3>${esc(n.title)}</h3><p><strong>Challenge — </strong>${esc(n.problem)}</p><p><strong>Approach — </strong>${esc(n.solution)}</p>${n.outcome?`<p><strong>Outcome — </strong>${esc(n.outcome)}</p>`:''}${n.url?a(n.url,'Evidence link'):''}</article>`}

const robotSVG=`<svg class="robot-svg" viewBox="0 0 560 420" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Animated concept model of Hannibal">
  <defs>
    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#57D7FF"/><stop offset="1" stop-color="#8F7CFF"/></linearGradient>
    <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#C8FF5A"/><stop offset="1" stop-color="#57D7FF"/></linearGradient>
  </defs>
  <circle cx="280" cy="210" r="145" stroke="rgba(255,255,255,.12)" stroke-width="1" class="orbit"/>
  <circle cx="280" cy="210" r="108" stroke="rgba(255,255,255,.10)" stroke-width="1" class="orbit"/>
  <circle class="pulse-node" cx="104" cy="120" r="7" fill="#57D7FF"/>
  <circle class="pulse-node" cx="462" cy="298" r="7" fill="#C8FF5A"/>
  <g transform="translate(112 108)">
    <rect x="88" y="76" width="162" height="82" rx="26" fill="url(#g1)" opacity=".17"/>
    <rect x="102" y="90" width="134" height="58" rx="18" stroke="url(#g1)" stroke-width="2"/>
    <rect x="130" y="64" width="52" height="34" rx="10" fill="#132A47" stroke="#57D7FF" stroke-width="2"/>
    <circle cx="160" cy="81" r="8" fill="#57D7FF" class="pulse-node"/>
    <g class="arm-group">
      <path d="M182 90 L242 62" stroke="url(#g2)" stroke-width="8" stroke-linecap="round"/>
      <path d="M242 62 L286 94" stroke="url(#g2)" stroke-width="8" stroke-linecap="round"/>
      <path d="M286 94 L316 80" stroke="#C8FF5A" stroke-width="8" stroke-linecap="round"/>
      <path d="M316 80 L334 102" stroke="#C8FF5A" stroke-width="6" stroke-linecap="round"/>
      <path d="M316 80 L342 74" stroke="#57D7FF" stroke-width="6" stroke-linecap="round"/>
    </g>
    <path d="M122 148 L92 214" stroke="#57D7FF" stroke-width="8" stroke-linecap="round"/>
    <path d="M214 148 L230 214" stroke="#57D7FF" stroke-width="8" stroke-linecap="round"/>
    <path d="M150 148 L132 214" stroke="#8F7CFF" stroke-width="8" stroke-linecap="round"/>
    <path d="M238 148 L264 214" stroke="#8F7CFF" stroke-width="8" stroke-linecap="round"/>
    <path d="M86 214 L112 238" stroke="#C8FF5A" stroke-width="8" stroke-linecap="round"/>
    <path d="M130 214 L112 238" stroke="#C8FF5A" stroke-width="8" stroke-linecap="round"/>
    <path d="M214 214 L238 238" stroke="#C8FF5A" stroke-width="8" stroke-linecap="round"/>
    <path d="M262 214 L238 238" stroke="#C8FF5A" stroke-width="8" stroke-linecap="round"/>
    <rect x="122" y="104" width="16" height="16" rx="8" fill="#57D7FF" class="pulse-node"/>
    <rect x="198" y="118" width="16" height="16" rx="8" fill="#8F7CFF" class="pulse-node"/>
  </g>
</svg>`;

function hero(title,subtitle,copy,demoLink){
  return `<section class="hero"><div class="container hero-inner"><div class="hero-copy reveal"><p class="eyebrow">LITTERBASE / HACKATHON PORTFOLIO</p><h1>${title}</h1><p class="hero-sub">${copy}</p><div class="hero-actions"><a href="#journal" class="btn-primary">See the journey ↗</a>${demoLink ? `<a href="${demoLink}" class="btn-ghost">Explore in 3D</a>` : '<a href="#product" class="btn-ghost">Explore the build</a>'}</div><div class="hero-stat-row"><div class="hero-stat"><strong>01</strong><span>Integrated prototype demonstrated</span></div><div class="hero-stat"><strong>03</strong><span>Main contributions: SO-101, ML, pitch</span></div><div class="hero-stat"><strong>04</strong><span>Core phases: research → setup → train → pitch</span></div></div></div><div class="hero-visual reveal"><article class="glass-card tall-card tilt"><div class="mountain-photo"><div class="floating-pill pill-cyan" style="top:18px;left:18px">⛰ Problem in the field</div><div class="floating-pill pill-violet" style="top:94px;right:18px">🤖 Robotics direction</div><div class="photo-overlay"><span class="badge">Narrative anchor</span><h3>${subtitle}</h3><p>From mountain-waste urgency to a robotic cleanup concept: this portfolio explains what you researched, built, and learned.</p></div></div></article><article class="glass-card mini-card tilt"><div class="robot-photo"><div class="photo-overlay"><span class="badge">Robot identity</span><h4>Hannibal</h4><p>The robot identity makes the concept memorable while the site documents the real technical process behind it.</p></div></div></article><article class="glass-card mini-card tilt"><div class="lab-photo"><div class="photo-overlay"><span class="badge">Workbench story</span><h4>Calibration + training</h4><p>A visual record of getting the arm setup, training logic and demo story to line up.</p></div></div></article></div></div></section>`;
}

function overviewMetrics(){
  const cards=[
    ['9.2 t','Reported by research notes for EOCA Clean-Up Tour events, used here as problem evidence.'],
    ['2 arms','A paired-arm teleoperation story shaped the calibration challenge.'],
    ['1 prototype','You reported an integrated prototype demonstration by the end of the hackathon.'],
    ['∞ iterations','Documentation, practice, troubleshooting and presentation refinement formed the process.']
  ];
  return `<div class="metrics-grid">${cards.map(([n,t])=>`<article class="metric-card reveal tilt"><div class="metric-number">${n}</div><p>${t}</p></article>`).join('')}</div>`;
}

function storySection(){
  return `<section class="section section-alt"><div class="container">${sectionTitle('THE PROJECT ARC','What you visually went through.','This section turns your hackathon into a more cinematic process narrative — not just what the final concept was, but how you got there.')}<div class="story-grid">${storyStages.slice(0,4).map((s,i)=>`<article class="story-card reveal tilt"><div class="accent-bar" style="background:linear-gradient(90deg,${s.accent},transparent)"></div><div class="story-image" style="background-image:url('${s.img}')"></div><div class="card-pad"><span class="badge">Stage ${i+1}</span><h3>${s.title}</h3><p>${s.copy}</p></div></article>`).join('')}</div></div></section>`;
}

function productFlowSection(){
  return `<section class="section"><div class="container">${sectionTitle('SYSTEM OVERVIEW','A simplified robotics flow.',"This is a clean visual abstraction of the project logic. It is deliberately explanatory rather than pretending to be an exact software architecture diagram.")}<div class="visual-grid"><div class="diagram-wrap glass-card reveal">${robotSVG}<div class="floating-pill pill-lime" style="bottom:26px;left:24px">SO-101 setup</div><div class="floating-pill pill-cyan" style="top:24px;right:24px">ML training</div><div class="floating-pill pill-violet" style="bottom:94px;right:34px">Pitch story</div></div><div class="overview-grid">${productFlow.map(f=>`<article class="info-card reveal tilt"><span class="badge">Step ${f.step}</span><h3>${f.title}</h3><p>${f.desc}</p></article>`).join('')}</div></div></div></section>`;
}

function docWall(){
  return `<section class="section section-alt"><div class="container">${sectionTitle('DOC WALL','Visual notes from the process.','These are designed visuals inspired by your documentation trail, not literal screenshots from private workspaces. They help make the process easier to understand at a glance.')}<div class="doc-grid">${docShots.map(d=>`<article class="doc-card reveal tilt"><span class="badge">${d.label}</span><div class="doc-shot"><div class="windowbar"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div><div class="doc-lines"><div class="doc-line"></div><div class="doc-line mid"></div><div class="doc-line short"></div><div class="doc-line"></div><div class="doc-line tiny"></div></div></div><h3>${d.title}</h3><p>${d.text}</p></article>`).join('')}</div></div></section>`;
}

function home(){
  return `${hero('HANNIBAL.<br><em>A visual story of the build.</em>','The mountain-cleanup robot concept, told as a design + engineering journey.','This portfolio is now built to feel like a living project archive: more color, more motion, more imagery, and a clearer view of the obstacles, experiments and decisions behind LitterBase.','#home/demo')}
  ${studioSection()}
  <section class="section"><div class="container">${sectionTitle('PROJECT SNAPSHOT','A startup concept shaped by real hackathon work.','LitterBase is the startup concept. Hannibal is the robot identity. The work documented here centers your setup, training and storytelling contributions.')} ${overviewMetrics()}</div></section>
  ${storySection()}
  ${productFlowSection()}
  ${docWall()}
  <section class="section"><div class="container">${sectionTitle('IMAGE LED OVERVIEW','The portfolio as a visual storyboard.','If someone scrolls fast, they should still understand the arc immediately: field problem, hardware work, training trouble, and final pitch.')}<div class="gallery-grid">${imageCard(IMAGES.trash,'Problem evidence','Research on mountain waste framed the urgency.')} ${imageCard('assets/grasp.jpg','SO-101 pickup','The gripper reaches down to collect a bottle.')} ${imageCard('assets/deposit.jpg','Collection tray','The arm swings the bottle over the tray.')} ${imageCard(IMAGES.pitch,'Pitch building','The technical work had to be translated into a clear startup story.')} </div></div></section>`;
}

function product(){
  return `${hero('PRODUCT.<br><em>What the system is trying to do.</em>','A robotics concept translated into understandable blocks.','This section explains the system at a high level, while staying honest about what was concept, what was research, and what you personally worked on.','#product/demo')}
  ${productFlowSection()}
  ${studioSection()}
  <section class="section"><div class="container">${sectionTitle('THE BUILD AS MODULES','Each part solved a different problem.','The website breaks the project into modules so viewers can understand your role, the dependencies between tasks, and the technical obstacles that mattered most.')}<div class="timeline-grid">${Object.entries(topics).map(([key,t],i)=>`<article class="timeline-card reveal tilt"><span class="phase">Module ${i+1}</span><h3>${t.label}</h3><p>${t.copy}</p><a class="inline-link" href="#${key}">Open section ↗</a></article>`).join('')}</div></div></section>`;
}

function topicPage(key){
  const t=topics[key];
  return `${hero(`${t.label.toUpperCase()}.<br><em>${t.title}</em>`,'A focused technical chapter within the project archive.',t.copy,`#product/demo/${key==='ml' ? 'vision' : key==='integration' ? 'rover' : 'gripper'}`)}
  <section class="section"><div class="container">${sectionTitle(t.eyebrow,t.title,'This page is designed as a self-contained visual explainer.')}<div class="sticky-two"><article class="sticky-panel glass-card reveal"><span class="badge">Why it mattered</span><h3>${t.label}</h3><p>${t.copy}</p><ul>${t.bullets.map(b=>`<li>${b}</li>`).join('')}</ul><div class="action-row">${t.docRef.map(r=>a(r.url,r.title,'btn-ghost')).join('')}</div></article><div class="visual-timeline">${imageCard(t.image,'Visual context',t.copy)}${allNotes().filter(n=>n.area.toLowerCase().includes(key==='arm'?'so-101':key==='ml'?'machine':key==='teleop'?'teleoperation':'integration')).slice(0,3).map(noteCard).join('')}</div></div></div></section>
  <section class="section section-alt"><div class="container">${sectionTitle('VISUAL TAKEAWAYS','What this stage teaches.','Even when exact logs or metrics are missing, the process still communicates technical maturity.')}<div class="feature-pair"><article class="feature-box reveal tilt"><span class="badge">Observed challenge</span><h3>${key==='ml'?'The model needed good examples':key==='arm'?'Calibration was a real bottleneck':key==='teleop'?'Control quality depends on setup':'Integration is a systems problem'}</h3><p>${key==='ml'?'The biggest issues recorded were camera obstruction and too little data. That tells a very believable story about why robotic manipulation training is difficult in practice.':key==='arm'?'The documented fix was repeated practice guided by Hugging Face docs. This is exactly the kind of practical engineering persistence worth showcasing.':key==='teleop'?'This stage explains why leader–follower control is not magical — it is downstream of calibration, consistent geometry and safe movement alignment.':'Putting modules together was already a meaningful result. The integrated prototype milestone gives the whole project structure.'}</p></article><article class="feature-box reveal tilt"><span class="badge">Portfolio value</span><h3>${key==='ml'?'It shows you understood the real task':key==='arm'?'It proves hands-on hardware involvement':key==='teleop'?'It shows systems thinking':'It turns a hackathon into a case study'}</h3><p>${key==='ml'?'Framing the task as “how to grasp correctly” is much more sophisticated than merely saying “I trained a model.”':key==='arm'?'Many portfolios skip the messy setup phase. Keeping it visible makes your work more credible.':key==='teleop'?'Explaining dependencies between calibration and behavior demonstrates stronger engineering understanding.':'A portfolio that explains integration decisions is often more useful than a polished but shallow final demo page.'}</p></article></div></div></section>`;
}

function research(){
  return `${hero('RESEARCH.<br><em>The evidence wall.</em>','Problem evidence, precedents and references gathered during the project.',"This library helps show that your concept was not invented in a vacuum. It is supported by field reporting, cleanup projects, robotics examples and pitch inspiration.")}
  <section class="section"><div class="container">${sectionTitle('SOURCE LIBRARY','Search the references.','Use filters to explore technical sources, problem evidence, presentation references and process archives.')}<div class="visual-banner">Technical docs · problem evidence · competitor signals · design inspiration</div><div class="topic-tabs" id="filters">${['All','Technical','Competitors','Problem evidence','Market evidence','Presentation','Process archive'].map((x,i)=>`<button class="tab ${i===0?'active':''}" data-filter="${x}">${x}</button>`).join('')}</div><div class="searchbar"><input id="resourceSearch" placeholder="Search references..." aria-label="Search references"><span class="readonly" id="resourceCount">${references.length} references</span></div><div class="resources" id="resourceGrid">${references.map(resourceCard).join('')}</div></div></section>
  <section class="section section-alt"><div class="container">${sectionTitle('REFERENCE MOODBOARD','The visual context behind the idea.','This is intentionally image-led to make the research feel more immediate.')}<div class="story-grid">${imageCard(IMAGES.field,'Mountain context','Remote terrain is part of what makes cleanup hard.')} ${imageCard(IMAGES.trash,'Waste problem','The need for cleanup is visually obvious.')} ${imageCard(IMAGES.robot,'Robotics precedent','The field already points toward mobile robotic assistance.')} ${imageCard(IMAGES.pitch,'Narrative framing','Strong communication mattered as much as the technical direction.')} </div></div></section>`;
}

function pitch(){
  return `${hero('PRESENTATION.<br><em>How the story was built.</em>','The portfolio side of the project matters too.',"This part of the archive shows how the final pitch evolved: what evidence you wanted, what styles inspired you, and how the presentation structure became more refined.")}
  <section class="section"><div class="container">${sectionTitle('PITCH DNA','The final deck draws from multiple references.','The Canva deck itself is linked, while the site distills the structure and visual intent around it.')}<div class="feature-pair"><article class="feature-box reveal tilt"><span class="badge">Narrative structure</span><h3>Problem → urgency → solution → demo → value</h3><p>The Google Doc and your earlier notes clearly point toward a classic but effective sequence: make the problem visible, prove it matters, then introduce the robot and show why it is plausible.</p><div class="action-row">${a(URLS.canva,'Open Canva deck','btn-ghost')} ${a(URLS.doc,'Open pitch notes')}<a class="inline-link" href="#product/demo">Prototype demo ↓</a></div></article><article class="feature-box reveal tilt"><span class="badge">Visual inspiration</span><h3>Gecko × NVIDIA × SpaceX</h3><p>The updated site borrows from bold robotics branding, conference-style technical storytelling, and strong slide hierarchy to create a more modern personal portfolio.</p><div class="action-row">${a(URLS.gecko,'Gecko Robotics','btn-ghost')}${a(URLS.nvidia,'NVIDIA GTC','btn-ghost')}${a(URLS.spacex,'SpaceX roadshow','btn-ghost')}</div></article></div></div></section>
  <section class="section section-alt"><div class="container">${sectionTitle('DESIGN REFERENCES','Visual references used for the portfolio redesign.')}<div class="resources">${references.filter(r=>r.group==='Presentation').map(resourceCard).join('')}</div></div></section>`;
}

function journal(){
  const p=profile(), notes=allNotes();
  return `${hero('BUILD JOURNAL.<br><em>The real engineering story.</em>','A personal archive of what happened during the hackathon.',"This is where the project becomes yours. The site now emphasizes visual storytelling, but this section remains the place for concrete problems, decisions, and outcomes.")}
  <section class="section"><div class="container">${sectionTitle('YOUR PROFILE','What you personally contributed.','This sticky summary anchors the rest of the journal and keeps your role visible.')}<div class="sticky-two"><article class="sticky-panel glass-card reveal"><span class="badge">Personal contribution</span><h3>${esc(p.robotName || 'Robot: Hannibal')}</h3><p>${esc(p.built || defaultProfile.built)}</p><p class="note">${esc(p.event || defaultProfile.event)}</p><p><strong>Biggest obstacle:</strong> ${esc(p.obstacle || defaultProfile.obstacle)}</p><div class="action-row"><button class="btn-primary" data-open="welcome">Edit my profile ↗</button>${p.repo ? a(p.repo,'View repository','btn-ghost') : ''}</div></article><div class="visual-timeline">${storyStages.map((s,i)=>`<article class="journey-card reveal tilt"><div class="journey-number">0${i+1}</div><div><span class="badge">${s.title}</span><p>${s.copy}</p></div></article>`).join('')}</div></div></div></section>
  <section class="section section-alt"><div class="container">${sectionTitle('FIELD NOTES','Problem → approach → outcome.','Core notes are embedded below. You can keep adding your own entries locally in the browser.')}<div id="journalEntries" class="journal-grid">${notes.length ? notes.map(noteCard).join('') : `<div class="empty-state"><h3>Your journal is ready.</h3><p>Add your first real build note to make the archive even more personal.</p><button class="btn-primary" data-open="editor">+ Add first note ↗</button></div>`}</div><div class="export-menu"><button data-open="editor">+ Add a field note</button><button id="exportJSON">↓ Export your notes + profile</button><button id="importButton">↑ Import archive JSON</button><input type="file" id="importFile" accept=".json,application/json" hidden></div><p class="readonly">Local edits are stored in your browser. If you want them to appear publicly for all visitors, merge them into the source files.</p></div></section>`;
}

let unmountStudio;
function route(){
  const [key, section, scene] = (location.hash.slice(1) || 'home').split('/');
  unmountStudio?.();
  unmountStudio = undefined;
  const html = key==='home' ? home() : key==='product' ? product() : topics[key] ? topicPage(key) : key==='research' ? research() : key==='pitch' ? pitch() : key==='journal' ? journal() : home();
  $('#app').innerHTML = html;
  document.title = `${(key==='home'?'Overview':topics[key]?.label || (key.charAt(0).toUpperCase()+key.slice(1)))} / LitterBase · Hannibal`;
  $$('[data-nav]').forEach(el=>el.setAttribute('aria-current',el.dataset.nav===key?'page':'false'));
  attachPageEvents();
  initMotion();
  const studio = $('#prototype-demo');
  if (studio) unmountStudio = mountStudio(studio, studioScenes.findIndex(item => item.id === scene));
  if (studio && section === 'demo') {
    const heading = $('#prototype-demo-title');
    heading.focus({preventScroll:true});
    studio.scrollIntoView({behavior:'instant'});
  } else {
    window.scrollTo({top:0,behavior:'instant'});
  }
}

function openProfile(){
  const form = $('#welcomeForm');
  Object.entries(profile()).forEach(([k,v])=>{ if(form.elements.namedItem(k)) form.elements.namedItem(k).value=v; });
  $('#welcomeDialog').showModal();
}

function attachPageEvents(){
  $$('[data-open]').forEach(btn=>btn.onclick=()=>btn.dataset.open==='welcome' ? openProfile() : $('#fieldDialog').showModal());

  let activeFilter='All', query='';
  const updateLibrary=()=>{
    const grid = $('#resourceGrid');
    if(!grid) return;
    const data = references.filter(r => (activeFilter==='All' || r.group===activeFilter) && `${r.title} ${r.desc} ${r.type} ${r.group}`.toLowerCase().includes(query.toLowerCase()));
    grid.innerHTML = data.length ? data.map(resourceCard).join('') : `<div class="empty-state">No matching sources. Try another filter.</div>`;
    const count = $('#resourceCount');
    if(count) count.textContent = `${data.length} references`;
    initMotion();
  };
  $$('[data-filter]').forEach(btn=>btn.onclick=()=>{activeFilter=btn.dataset.filter;$$('[data-filter]').forEach(el=>el.classList.toggle('active',el===btn));updateLibrary();});
  const search = $('#resourceSearch'); if(search) search.oninput=e=>{query=e.target.value;updateLibrary();};

  const exporter = $('#exportJSON');
  if(exporter) exporter.onclick=()=>{
    const blob = new Blob([JSON.stringify({profile:profile(),notes:saved(),exportedAt:new Date().toISOString()},null,2)],{type:'application/json'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download='litterbase-hannibal-archive.json'; link.click();
    setTimeout(()=>URL.revokeObjectURL(url),500);
  };
  const importBtn = $('#importButton'), fileInput = $('#importFile');
  if(importBtn && fileInput) importBtn.onclick=()=>fileInput.click();
  if(fileInput) fileInput.onchange = async e => {
    try{
      const data = JSON.parse(await e.target.files[0].text());
      if(!Array.isArray(data.notes) || typeof data.profile !== 'object') throw new Error('Invalid archive format');
      if(!confirm('Replace your saved local profile and notes with imported data?')) return;
      localStorage.setItem('fieldnotes_entries',JSON.stringify(data.notes));
      localStorage.setItem('fieldnotes_profile',JSON.stringify(data.profile));
      route();
    }catch(err){ alert('Could not import JSON: '+err.message); }
  };
}

function initMotion(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $$('.reveal').forEach(el => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }),{threshold:.14});
  $$('.reveal').forEach(el=>observer.observe(el));
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  $$('.tilt').forEach(card=>{
    card.onmousemove=e=>{
      const r=card.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5;
      const y=(e.clientY-r.top)/r.height-.5;
      card.style.transform=`perspective(900px) rotateX(${(-y*5).toFixed(2)}deg) rotateY(${(x*7).toFixed(2)}deg) translateY(-2px)`;
    };
    card.onmouseleave=()=>card.style.transform='';
  });
}

$('#fieldForm').onsubmit=e=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  data.date = new Date().toLocaleDateString('en-GB');
  const all = saved(); all.unshift(data);
  localStorage.setItem('fieldnotes_entries',JSON.stringify(all));
  e.target.reset(); $('#fieldDialog').close(); route();
};
$('#welcomeForm').onsubmit=e=>{
  e.preventDefault();
  localStorage.setItem('fieldnotes_profile',JSON.stringify(Object.fromEntries(new FormData(e.target))));
  $('#welcomeDialog').close(); route();
};
$('#openEditor').onclick=()=>$('#fieldDialog').showModal();
$('#closeDialog').onclick=()=>$('#fieldDialog').close();
$('#cancelDialog').onclick=()=>$('#fieldDialog').close();
$('#closeWelcome').onclick=()=>$('#welcomeDialog').close();
$('#skipWelcome').onclick=()=>$('#welcomeDialog').close();
$('#backTop').onclick=()=>{ location.hash='home'; window.scrollTo({top:0,behavior:'smooth'}); };
$('#productDrop').onclick=()=>{ const m=$('#productMenu'); m.classList.toggle('open'); $('#productDrop').setAttribute('aria-expanded',m.classList.contains('open')); };
$('#mobileMenu').onclick=()=>$('#mobileNav').classList.toggle('open');
$$('.mobile-nav a').forEach(a=>a.onclick=()=>$('#mobileNav').classList.remove('open'));
window.addEventListener('scroll',()=>{ const h=document.documentElement; $('#progress').style.width = (100*window.scrollY/Math.max(1,h.scrollHeight-innerHeight))+'%'; },{passive:true});
window.addEventListener('hashchange',route);
route();
