"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ---------- CONTENT ---------- */
const CL=["How it works","Arrangements needed","Student responsibilities","Visitor experience","Educational benefits","Implementation tips"];
const CONCEPTS=[
["Student Startup Street","🏪","Students create mini-businesses with their own brand names, logos and prices, selling crafts, stationery, accessories, custom gifts and snacks.",["Teams of 2–4 choose a product, name, logo and price, then run a stall for the day.","Table, banner, price list, cash box, fair currency and a display board.","Make or source products, price them, sell, handle change and record sales.","Browse a street of young brands, compare products and buy directly from founders.","Costing, pricing, selling, teamwork and basic bookkeeping.","Approve ideas two weeks ahead, set a small start-up budget and give every stall a mentor teacher."]],
["Stock Market Arena","📈","A simulated stock market where visitors get virtual money and invest in imaginary companies as share prices rise and fall.",["Visitors receive virtual cash, buy shares in 6–8 fictional companies and watch prices change after each news round.","Large price board or projector, news cards, share slips, a spreadsheet for calculations.","Run the market, announce news, update prices and calculate each investor's profit or loss.","Make real-time investment decisions and see gains and losses in minutes.","Risk, return, diversification and how news moves markets.","Run a new 10-minute round every half hour and reward the top investor."]],
["Brand Creation Challenge","🎨","Participants turn an ordinary product into a premium brand through naming, logo, packaging, slogan and advertisement.",["Each team gets a plain product, such as a pen or bottle, and designs a complete brand identity.","Plain products, chart paper, colours, scissors, craft material and a display table.","Guide teams, keep time and prepare a short brand presentation sheet.","Watch ordinary products become desirable brands and vote on favourites.","Branding, creativity, design thinking and persuasive communication.","Allow 45 minutes and judge on originality, packaging, slogan and presentation."]],
["Shark Tank – School Edition","🦈","Students pitch startup ideas to teachers or invited judges acting as investors, with hypothetical offers and equity negotiation.",["Teams pitch for 3 minutes, answer questions, then negotiate an imaginary investment for a share of equity.","Stage, judges' table, timer, projector, play-money investment cards.","Prepare a pitch, know costs and revenue, and negotiate calmly.","Watch live pitches, offers and counter-offers like a real investor panel.","Public speaking, valuation basics, confidence and negotiation.","Shortlist 6–8 teams in advance and brief judges on the rules."]],
["Future Business & Technology Zone","🤖","A showcase of AI, robotics, e-commerce, digital payments, automation and the future of business.",["Students demonstrate simple AI tools, robotics models and an online store demo, and explain how technology changes business.","Laptops, tablets, Wi-Fi, posters, demo models and safe demo accounts.","Research a technology, build a demo and explain it simply to visitors.","Try hands-on demos and see how jobs and shopping may change.","Digital literacy, innovation and awareness of future careers.","Partner with the computer teacher and use only offline or safe demos."]],
["Eco-Friendly Business Zone","🌱","Stalls of sustainable products made from reusable and recycled materials, showing that green ideas can be profitable.",["Teams turn waste into products, such as bags, planters or stationery, and explain the business model behind them.","Recycled materials, tables, signboards and a cost-and-profit chart per product.","Collect materials, make products, calculate cost and explain the environmental benefit.","Buy creative eco-products and learn how reuse saves money and nature.","Sustainability, circular economy and green entrepreneurship.","Run a waste-collection drive before the fair and display the savings."]],
["Mini Foodpreneur Festival","🍕","Student-managed food stalls with menus, pricing, branding, customer service and basic profit calculation.",["Teams prepare simple approved snacks, design a menu, set prices and serve customers.","Covered stalls, clean water, gloves, dustbins, menu boards and teacher supervision.","Plan the menu, buy ingredients, keep hygiene, serve politely and calculate profit.","Taste student-made food and enjoy service at a real-style food court.","Costing, customer service, teamwork and food-safety awareness.","Approve menus in advance, ban unsafe items and check allergy information on every stall."]],
["Marketing & Advertising Studio","📣","Students create advertisements, posters, promotional videos, slogans and full marketing campaigns for products.",["Teams receive a product, study its audience and produce a poster, slogan and a short ad.","Chart paper, markers, a few phones or tablets for filming, a screen to play ads.","Plan the message, create the ads and present the campaign to judges and visitors.","Watch ads on screen, vote for the most persuasive and try making a slogan.","Persuasion, media skills, creativity and understanding customers.","Set a 60-minute creation window and show the best ads on the TV."]]];

const EL=["Rules","How participants compete","Suggested duration","Participants or teams","Judging criteria","Arrangements","Winner selection"];
const EVENTS=[
["Business Quiz Competition","❓","Test knowledge of companies, brands, CEOs, economics, finance and business terms.",["No phones; one answer per round; judge's decision is final.","Teams of 2 answer written and rapid-fire rounds.","45 minutes","8–12 teams of 2","Accuracy and speed.","Question bank, buzzers, scoreboard, quizmaster.","Highest total score; tie-breaker question."]],
["Sell Me This Product","🛍️","Convince judges to buy a random product in 60 seconds.",["Product is drawn at random; exactly 60 seconds; no reading from notes.","Each participant gets a product and one minute of preparation, then pitches.","45 minutes","10–15 individuals","Persuasion, creativity, confidence and product knowledge.","Mystery bag of products, timer, judge sheets.","Highest average judge score."]],
["Business Negotiation Challenge","🤝","Two teams negotiate a simulated business deal.",["Each side gets a secret brief; 10 minutes to reach a fair deal; respectful language.","Teams of 3 negotiate while judges observe and note arguments.","45 minutes","6–8 teams","Communication, reasoning, fairness and result of the deal.","Scenario cards, tables, timer, judges.","Best total score across the negotiation rounds."]],
["Finance & Money Management Game","💰","Manage fictional monthly income, expenses, savings and investments within a budget.",["Everyone starts with the same income; choices appear as event cards; savings must stay positive.","Players make decisions over 6 simulated months and track a worksheet.","40 minutes","15–20 individuals","Budget discipline, savings rate and smart investments.","Worksheets, event cards, fake money, calculators.","Highest net worth after month six."]],
["Logo & Brand Naming Competition","✏️","Create a company name, logo and tagline in limited time.",["Original work only; 30 minutes; one entry per team.","Teams draw a logo, write a name and a tagline, and explain the idea in one minute.","45 minutes","8–10 teams","Originality, relevance, visual appeal and tagline.","Drawing sheets, colours, display wall.","Highest judge score, with a visitor vote as a tie-breaker."]],
["Business Case Study Challenge","📋","Solve realistic problems such as falling sales, rising costs or unhappy customers.",["Teams get a short case and 25 minutes to prepare a solution plan.","Teams present a 3-minute solution and answer questions.","60 minutes","6–8 teams of 3","Problem analysis, practicality and clear presentation.","Case sheets, charts, timer, judges.","Best-scoring practical solution."]],
["Business Treasure Hunt","🗺️","Solve clues about brands, products, companies and finance across the fair.",["Clues lead to zone checkpoints; no running; every clue must be solved before the next.","Teams of 4 follow the clue trail and collect stamps.","45 minutes","8–10 teams","First to finish with all answers correct.","Clue cards, checkpoint volunteers, stamps, a final answer sheet.","Fastest correct team; penalty for wrong answers."]],
["Best Startup Pitch","🚀","Present a business idea in three minutes.",["Three minutes strictly; cover customers, expenses, revenue and investment needed.","Teams pitch to judges, followed by two minutes of questions.","60 minutes","6–10 teams","Idea, market understanding, financial logic and delivery.","Stage, timer, slides or charts, judges' scorecards.","Highest total score; winner becomes Best Startup."]]];

const ATT=[
["Fake Currency Market","🪙","Fictional fair currency for educational games and selected activities.","Visitors exchange a small entry amount for fair notes, spend them on games, and learn about exchange rates and saving."],
["Mystery Shopping","🕵️","Judges secretly evaluate stalls.","Hidden judges buy something and score customer service, presentation and product knowledge."],
["Auction House","🔨","A simulated auction with fictional currency.","An auctioneer sells fun items; visitors bid with fair currency and learn demand, value and strategy."],
["Business Monopoly","🎲","A large board game about properties, rent and decisions.","Teams act as tokens on a floor-sized board, buying, renting and trading under time limits."],
["Digital Payment Zone","📱","See how UPI, QR codes and digital payments work.","Safe demo transactions with dummy accounts show scanning, confirming and receipts."],
["Bankruptcy Challenge","📉","Rescue a fictional company in financial trouble.","Teams study a case, cut costs, raise revenue and present a recovery strategy."],
["Build Your Own Company","🏗️","Visitors design a company in minutes.","Visitors choose a name, logo, tagline and simple business model on a template card."],
["Customer Feedback Wall","🗳️","Visitors vote for favourite stalls and give feedback.","Stickers and comment notes on a wall, or a QR voting form, feed the People's Choice Award."]];

const ZONES=[
["Startup Zone","🏪","#2f7bff","Student businesses, products and entrepreneurial stalls.","Rows of branded 6-foot stalls along a wide walkway.","Selling, pricing, branding and customer service.","Browse, buy and talk to founders."],
["Finance Zone","💹","#f5c451","Stock market simulation, banking activities and money games.","Price board in the centre with banking desks around it.","Stock Market Arena, Finance Game, Fake Currency Market.","Invest, bank and compare results live."],
["Marketing Zone","📣","#ff5ca8","Advertising, branding and promotional challenges.","Studio tables with a screen wall for ads.","Brand Creation, ad making, Logo competition.","Create and vote for campaigns."],
["Innovation Zone","🤖","#22e6ff","AI, digital technology and future business concepts.","Demo tables with laptops and a seating corner.","Tech demos, Digital Payment Zone, Build Your Own Company.","Try hands-on technology."],
["Food Zone","🍕","#ff8a3d","Student-managed food businesses and food stalls.","Covered court with dining tables and handwashing station.","Food stalls, menu design, hygiene checks.","Eat, queue, pay and rate service."],
["Competition Zone","🏆","#8e6bff","Quizzes, pitches, negotiations and interactive games.","Central stage with judges' table, seating and scoreboard.","Shark Tank, Pitch, Quiz, Negotiation, Treasure Hunt start.","Watch live contests and cheer teams."]];
const ZL=["Stall arrangement","Activities","Visitor experience"];

const ORG=[
["A. Organizing Committee","👥",["Event coordinator","Teacher supervisors","Student management team","Finance and budgeting team","Decoration and infrastructure team","Marketing and publicity team","Registration and visitor management team","Technical support team","Discipline and safety team"]],
["B. Pre-event planning","📝",["Decide the date and venue","Invite student registrations","Allocate stalls","Approve business ideas","Prepare budgets","Arrange decorations","Organize event publicity","Prepare judging criteria"]],
["C. During the event","🎯",["Manage visitor entry","Guide visitors between zones","Monitor stalls","Manage competitions","Maintain cleanliness","Provide announcements","Handle technical issues"]],
["D. After the event","📊",["Calculate stall revenue and expenses","Collect feedback","Announce winners","Distribute certificates","Prepare an event report"]]];

const MG=[
["Business Fair Passport","🛂","Visitors get a small passport and collect stamps from each zone, which encourages them to visit every part."],
["Business Fair Currency","💱","Fictional currency for selected games and educational transactions."],
["Live Leaderboard","📺","Scores and leading teams are shown on a projector or TV for excitement."],
["Best Stall Awards","🏅","Outstanding stalls are recognized publicly."],
["Professional Stall Design","🪧","Each stall shows its business name, logo, price list, product details and basic financials."],
["Visitor Voting","✅","Visitors vote for a favourite stall using a QR code or a physical voting box."],
["Guest Entrepreneurs","💼","Local business owners share practical experiences with students."],
["Certificates and Prizes","📜","Recognize both participation and achievement."],
["Social Media Coverage","📸","An approved school photography and video team documents the event."],
["Real Business Learning","🧾","Teams prepare a basic income-expense statement or profit calculation."]];

const AW=[
["Best Startup","🚀","Strongest idea, business model, sales and future potential."],
["Best Entrepreneur","🧑‍💼","Leadership, initiative, problem solving and teamwork."],
["Best Stall Design","🎨","Creativity, layout, branding, cleanliness and neat price display."],
["Best Marketing Strategy","📣","Clear message, promotion effort, customer attraction and originality."],
["Best Financial Management","🧮","Accurate records, sensible pricing and a correct profit statement."],
["Best Customer Experience","😊","Politeness, speed, helpfulness and mystery-shopper scores."],
["People's Choice Award","❤️","Most visitor votes from the feedback wall or QR voting."],
["Most Innovative Idea","💡","Novelty, usefulness and how realistic the idea is."]];

const SCH=[["09:00 AM","Welcome and inauguration"],["09:30 AM","Business fair and stall opening"],["10:00 AM","Business Quiz Competition"],["10:45 AM","Sell Me This Product"],["11:30 AM","Shark Tank presentations"],["12:30 PM","Lunch break"],["01:15 PM","Business Treasure Hunt"],["02:00 PM","Business Negotiation Challenge"],["02:45 PM","Final stall evaluations and visitor voting"],["03:30 PM","Results and prize distribution"],["04:00 PM","Closing ceremony"]];

const REC=[
["Student Startup Street","🏪","Gives every student a real business role. It fills the fair with products, which gives visitors something to buy and talk about."],
["Shark Tank – School Edition","🦈","Builds confidence and presentation skills, and gives the audience a dramatic main event."],
["Stock Market Arena","📈","Makes finance fun and visual; fast rounds keep visitors returning to play."],
["Business Treasure Hunt","🗺️","Sends visitors through every zone, so every stall gets footfall while teams learn."],
["Business Fair Passport","🛂","A cheap, simple stamp system that increases participation and makes the fair feel organized."]];
const WHY=[
["Educational","📚","Turns textbook business studies and maths into practice."],
["Social","🤝","Brings students, teachers and parents together in a positive event."],
["Entrepreneurial","💡","Lets students test real ideas safely and learn from results."],
["Practical","🛠️","Builds money, teamwork and speaking skills that help every career."]];

const VIS=[["Entrepreneurship","🌱","Spot opportunities and turn ideas into action."],["Practical business learning","🧪","Run real stalls with real customers."],["Financial literacy","💰","Budget, price, save and calculate profit."],["Marketing and branding","📣","Create names, logos and promotions."],["Teamwork and leadership","🤝","Share roles and make group decisions."],["Creativity and innovation","💡","Design new products and solutions."],["Communication and negotiation","🗣️","Pitch, persuade and reach fair deals."],["Real-world exposure","🌍","Meet local entrepreneurs and real customers."]];
const FLOW=[["Imagine","Pick an idea"],["Plan","Budget and brand"],["Build","Make the product"],["Sell","Serve customers"],["Reflect","Profit and feedback"]];

/* ---------- RENDER ---------- */
const art=(n,i)=>{let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%360;return `<div class="art" style="--h:${h}"><i></i><i></i><i></i><span>${i}</span></div>`};
const card=(n,i,d,rows)=>`<article class="card rv" tabindex="0">${art(n,i)}<div class="ct"><span class="ic">${i}</span><h3>${n}</h3></div><p>${d}</p>${rows?`<dl>${rows.map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join("")}</dl><button class="more" tabindex="-1">Tap for details</button>`:""}</article>`;
const put=(id,h)=>$(id).innerHTML=h;
put("#g-vision",VIS.map(v=>card(v[0],v[1],v[2])).join(""));
put("#g-concepts",CONCEPTS.map(c=>card(c[0],c[1],c[2],CL.map((l,k)=>[l,c[3][k]]))).join(""));
put("#g-events",EVENTS.map(e=>card(e[0],e[1],"Objective: "+e[2],EL.map((l,k)=>[l,e[3][k]]))).join(""));
put("#g-attractions",ATT.map(a=>card(a[0],a[1],a[2],[["How it works",a[3]]])).join(""));
put("#g-org",ORG.map(o=>card(o[0],o[1],o[2].length+" responsibilities",o[2].map(x=>["✔",x]))).join(""));
put("#g-mgmt",MG.map(m=>card(m[0],m[1],m[2])).join(""));
put("#g-awards",AW.map(a=>card(a[0],a[1],a[2])).join(""));
put("#g-recs",REC.map((r,k)=>card("Priority "+(k+1)+": "+r[0],r[1],r[2])).join(""));
put("#g-why",WHY.map(w=>card(w[0]+" benefits",w[1],w[2])).join(""));
put("#flow",FLOW.map(f=>`<li><b>${f[0]}</b><span>${f[1]}</span></li>`).join(""));
put("#tl",SCH.map(s=>`<li class="rv"><b contenteditable="true" spellcheck="false">${s[0]}</b><span contenteditable="true" spellcheck="false">${s[1]}</span></li>`).join(""));
put("#plan",ZONES.map((z,k)=>`<button style="--zc:${z[2]}" data-z="${k}"><span>${z[1]}</span>ZONE 0${k+1}<small>${z[0]}</small></button>`).join(""));
function zone(k){const z=ZONES[k];$$("#plan button").forEach((b,i)=>b.classList.toggle("on",i===k));
 put("#zinfo",`<div class="ct"><span class="ic">${z[1]}</span><h3>Zone 0${k+1} – ${z[0]}</h3></div><p>${z[3]}</p><dl>${ZL.map((l,i)=>`<dt>${l}</dt><dd>${z[4+i]}</dd>`).join("")}</dl>`);}
$("#plan").onclick=e=>{const b=e.target.closest("button");if(b)zone(+b.dataset.z)};zone(0);

/* ---------- NAVIGATION ---------- */
const SEC=$$("main>section"),NAMES=["Home","Vision","Concepts","Events","Attractions","Layout","Organization","Management","Awards","Schedule","Priorities","Finish"];
put("#menu",SEC.map((s,i)=>`<a href="#${s.id}">${NAMES[i]}</a>`).join(""));
let cur=0;
const setCur=i=>{cur=Math.max(0,Math.min(SEC.length-1,i));$("#ci").textContent=(cur+1)+" / "+SEC.length;$$("#menu a").forEach((a,k)=>a.classList.toggle("cur",k===cur))};
function go(i){setCur(i);if(document.body.classList.contains("pres")){SEC.forEach((s,k)=>s.classList.toggle("act",k===cur));scrollTo(0,0)}else SEC[cur].scrollIntoView({behavior:RM?"auto":"smooth"})}
$("#pv").onclick=()=>go(cur-1);$("#nx").onclick=()=>go(cur+1);
$("#hb").onclick=()=>$("#menu").classList.toggle("on");
$("#menu").onclick=e=>{const a=e.target.closest("a");if(a){$("#menu").classList.remove("on");if(document.body.classList.contains("pres")){e.preventDefault();go($$("#menu a").indexOf(a))}}};
function pres(on){document.body.classList.toggle("pres",on);if(on){SEC.forEach((s,k)=>s.classList.toggle("act",k===cur));scrollTo(0,0);document.documentElement.requestFullscreen?.().catch(()=>{})}else{SEC.forEach(s=>s.classList.remove("act"));document.fullscreenElement&&document.exitFullscreen?.()}}
$("#pm").onclick=()=>pres(true);$("#x").onclick=()=>pres(false);
$("#fs").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});
addEventListener("keydown",e=>{if(e.target.id==="q"||e.target.isContentEditable)return;if(!document.body.classList.contains("pres"))return;if(e.key==="ArrowRight")go(cur+1);if(e.key==="ArrowLeft")go(cur-1);if(e.key==="Escape")pres(false)});
$("#top").onclick=()=>scrollTo({top:0,behavior:RM?"auto":"smooth"});
$("#pr").onclick=()=>print();
document.documentElement.dataset.theme=localStorage.getItem("bwe-theme")||"dark";
$("#th").onclick=()=>{const t=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=t;try{localStorage.setItem("bwe-theme",t)}catch(e){}};
addEventListener("scroll",()=>{const h=document.documentElement,p=scrollY/(h.scrollHeight-innerHeight);$("#bar").style.width=(p*100)+"%";$("#top").classList.toggle("on",scrollY>600);
 if(!document.body.classList.contains("pres")){let k=0;SEC.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.4)k=i});setCur(k)}},{passive:true});

/* cards: expand + keyboard */
document.addEventListener("click",e=>{const c=e.target.closest(".card");if(c&&!c.id&&c.querySelector("dl"))c.classList.toggle("open")});
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList?.contains("card")){e.preventDefault();e.target.click()}});

/* search */
$("#q").addEventListener("input",e=>{const v=e.target.value.trim().toLowerCase();if(v&&document.body.classList.contains("pres"))pres(false);
 let n=0,first=null;$$(".grid .card").forEach(c=>{const m=!v||c.textContent.toLowerCase().includes(v);c.classList.toggle("hide",!m);c.classList.toggle("open",!!v&&m&&!!c.querySelector("dl"));if(v&&m){n++;first=first||c}});
 const s=$("#sr");s.hidden=!v;s.textContent=v?(n?n+" result"+(n>1?"s":"")+" for “"+e.target.value+"”":"No matches. Try a different word, such as stock, pitch or food."):"";if(first)first.scrollIntoView({block:"center",behavior:RM?"auto":"smooth"})});

/* reveal, counters, flow */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.1});
$$(".rv").forEach(el=>io.observe(el));
function count(){$$("[data-n]").forEach(b=>{const t=+b.dataset.n;let i=0;const f=()=>{b.textContent=Math.min(t,++i);if(i<t)setTimeout(f,RM?0:110)};f()})}
let li=0;setInterval(()=>{if(RM){$$("#flow li").forEach(l=>l.classList.add("lit"));return}$$("#flow li").forEach((l,k)=>l.classList.toggle("lit",k<=li%7));li++},1100);

/* particles (lightweight, auto-off on reduced motion) */
(function(){const cv=$("#fx"),c=cv.getContext&&cv.getContext("2d");if(!c||RM)return;let W,H,P=[];const N=innerWidth<720?28:60;
 const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};rs();addEventListener("resize",rs);
 for(let i=0;i<N;i++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.4,v:Math.random()*.35+.1,g:Math.random()<.2});
 (function d(){c.clearRect(0,0,W,H);P.forEach(p=>{p.y-=p.v;if(p.y<0){p.y=H;p.x=Math.random()*W}c.fillStyle=p.g?"rgba(245,196,81,.7)":"rgba(34,230,255,.6)";c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()});if(!document.hidden)requestAnimationFrame(d);else setTimeout(d,500)})()})();

/* loader */
addEventListener("load",()=>{setTimeout(()=>{$("#ld").classList.add("off");count()},RM?0:700)});
setTimeout(()=>{$("#ld").classList.add("off")},4000);

/* ===== v3: 3D wireframe globe, tilt, parallax ===== */
(function(){
 $(".logo").textContent="BUSINESS WORLD EXPO";
 const orb=$(".orb"),cv=document.createElement("canvas");orb.appendChild(cv);const c=cv.getContext("2d");if(!c)return;
 const S=300,dpr=Math.min(devicePixelRatio||1,2);cv.width=cv.height=S*dpr;c.scale(dpr,dpr);
 let a=0,tx=0,vis=true;const N=[];
 for(let i=0;i<26;i++){const u=Math.random()*2-1,t=Math.random()*6.283,r=Math.sqrt(1-u*u);N.push([r*Math.cos(t),u,r*Math.sin(t),Math.random()<.25])}
 const P=(x,y,z,b)=>{const X=x*Math.cos(a)+z*Math.sin(a);let Z=-x*Math.sin(a)+z*Math.cos(a);const Y=y*Math.cos(b)-Z*Math.sin(b);Z=y*Math.sin(b)+Z*Math.cos(b);const k=1/(1-Z*.25);return[150+X*110*k,150+Y*110*k,Z]};
 function ring(f,b){let p=null;for(let i=0;i<=48;i++){const q=P(...f(i/48*6.2832),b);if(p){c.strokeStyle="rgba(34,230,255,"+(.1+.4*(q[2]+1)/2)+")";c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke()}p=q}}
 function draw(){const b=.4+tx;c.clearRect(0,0,S,S);
  const g=c.createRadialGradient(150,150,20,150,150,140);g.addColorStop(0,"rgba(47,123,255,.25)");g.addColorStop(1,"rgba(47,123,255,0)");c.fillStyle=g;c.beginPath();c.arc(150,150,140,0,7);c.fill();c.lineWidth=1;
  for(let l=-60;l<=60;l+=30){const y=Math.sin(l*Math.PI/180),r=Math.cos(l*Math.PI/180);ring(t=>[r*Math.cos(t),y,r*Math.sin(t)],b)}
  for(let m=0;m<6;m++){const ph=m*Math.PI/6;ring(t=>[Math.cos(t)*Math.cos(ph),Math.sin(t),Math.cos(t)*Math.sin(ph)],b)}
  const Q=N.map(n=>P(n[0],n[1],n[2],b));
  c.strokeStyle="rgba(245,196,81,.35)";for(let i=0;i<N.length-1;i+=2){if(Q[i][2]>0&&Q[i+1][2]>0){c.beginPath();c.moveTo(Q[i][0],Q[i][1]);c.lineTo(Q[i+1][0],Q[i+1][1]);c.stroke()}}
  Q.forEach((q,i)=>{if(q[2]<-.1)return;c.fillStyle=N[i][3]?"#f5c451":"#22e6ff";c.beginPath();c.arc(q[0],q[1],2+q[2]*1.5,0,7);c.fill()})}
 draw();if(RM)return;
 new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(orb);
 addEventListener("pointermove",e=>{tx=(e.clientY/innerHeight-.5)*.3},{passive:true});
 (function loop(){if(vis&&!document.hidden){a+=.005;draw()}requestAnimationFrame(loop)})();
 addEventListener("scroll",()=>{if(scrollY<innerHeight)orb.style.transform="translateY("+scrollY*.15+"px) scale("+(1-scrollY/3000)+")"},{passive:true});
 if(matchMedia("(hover:hover)").matches){
  document.addEventListener("pointermove",e=>{const k=e.target.closest&&e.target.closest(".card");if(!k||k.id)return;const r=k.getBoundingClientRect();k.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*8+"deg");k.style.setProperty("--rx",-((e.clientY-r.top)/r.height-.5)*8+"deg")});
  document.addEventListener("pointerout",e=>{const k=e.target.closest&&e.target.closest(".card");if(k){k.style.setProperty("--rx","0deg");k.style.setProperty("--ry","0deg")}});
 }
})();

/* ===== v4: liquid glass light that follows finger or mouse ===== */
(function(){
 const S=".card,.stats div,.flow li,.tl li,.btn,#top,#ctl,#nav";
 const f=e=>{const t=e.target.closest&&e.target.closest(S);if(!t)return;const r=t.getBoundingClientRect();t.style.setProperty("--mx",(e.clientX-r.left)+"px");t.style.setProperty("--my",(e.clientY-r.top)+"px")};
 document.addEventListener("pointermove",f,{passive:true});document.addEventListener("pointerdown",f,{passive:true});
})();
