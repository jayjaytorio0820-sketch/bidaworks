
{
const IND={
 food:{n:'Food & Cafe',k:['food','pagkain','restaurant','resto','kainan','cafe','café','kape','coffee','milk tea','milktea','boba','tea','bakery','cake','cakes','pastry','pastries','tinapay','dessert','desserts','burger','pizza','catering','food house','kitchen','eatery','bar','grill','samgyup','lugawan']},
 events:{n:'Events & Wedding',k:['event','events','wedding','kasal','debut','birthday','party','organizer','organizing','booth','photobooth','photo booth','360','coordinator','venue','celebration']},
 beauty:{n:'Beauty & Wellness',k:['perfume','pabango','scent','fragrance','skincare','skin care','cosmetics','makeup','make-up','beauty','salon','spa','nail','nails','hair','barber','barbershop','lashes','massage']},
 fashion:{n:'Fashion & Apparel',k:['clothing','damit','apparel','shirt','shirts','jersey','jerseys','fashion','boutique','shoes','sapatos','bag','bags','accessories','thrift','ukay','merch','streetwear']},
 fitness:{n:'Fitness & Sports',k:['gym','fitness','workout','yoga','boxing','crossfit','training','pilates','sports','coach']},
 travel:{n:'Travel & Hotel',k:['resort','hotel','travel','beach','staycation','villa','tour','tours','airbnb','inn','glamping','private pool']},
 realestate:{n:'Real Estate',k:['real estate','condo','house and lot','property','properties','subdivision','realty','broker','rent','paupahan','apartment']},
 tech:{n:'Tech & SaaS',k:['app','software','saas','startup','tech','system','platform','ai','automation','dashboard']},
 portfolio:{n:'Portfolio & Agency',k:['portfolio','freelancer','photographer','photography','designer','artist','personal website','agency','studio','creative','videographer']},
 baby:{n:'Baby & Kids',k:['baby','babies','bata','kids','toddler','infant','newborn','nanay','mom','moms','toys','laruan']},
 auto:{n:'Auto & Moto',k:['motor','motorcycle','rider','riders','riding','car','cars','kotse','auto','bike','cycling','parts','casa','talyer']},
 education:{n:'Education',k:['school','paaralan','tutorial','tutor','tutoring','review center','course','courses','learning','education','class','classes','academy']},
 health:{n:'Health & Clinic',k:['clinic','doctor','dental','dentist','medical','pharmacy','botika','health','therapy','wellness clinic','derma','vet','veterinary']}
};
const STY={
 minimal:{n:'Minimal',k:['minimal','minimalist','simple','malinis','clean','simple lang','neat']},
 luxury:{n:'Luxury',k:['luxury','luxurious','elegant','sosyal','premium','classy','high-end','high end','mamahalin','sophisticated']},
 cute:{n:'Cute / Pastel',k:['cute','pastel','kawaii','fun','masaya','friendly','soft','girly','pink']},
 bold:{n:'Bold / Colorful',k:['bold','makulay','colorful','vibrant','loud','matapang','energetic','lively']},
 modern:{n:'Modern',k:['modern','moderno','sleek','techy','futuristic','trendy','sophisticated modern']},
 dark:{n:'Dark',k:['dark','black','itim','night','madilim','dark mode','matte']},
 warm:{n:'Warm / Rustic',k:['warm','cozy','rustic','earthy','vintage','homey','natural','brown','retro','classic','filipino','native']}
};
const FEAT={
 menu:{n:'Menu',k:['menu','food list','price list']},
 order:{n:'Online order / Shop',k:['order','orders','umorder','delivery','pickup','pick-up','checkout','cart','bumili','buy','shop','online store','ecommerce','e-commerce','benta','sell','products','catalog']},
 booking:{n:'Booking',k:['book','booking','reserve','reservation','reservations','appointment','schedule','inquiry','inquire','availability','slot']},
 gallery:{n:'Gallery',k:['gallery','photos','pictures','larawan','litrato','showcase','works','lookbook']},
 pricing:{n:'Pricing / Packages',k:['price','prices','presyo','packages','package','rates','pricing','magkano']},
 location:{n:'Location / Map',k:['location','locations','map','branch','branches','address','store locator','saan','directions']},
 reviews:{n:'Reviews',k:['review','reviews','testimonial','testimonials','feedback','feedbacks']},
 contact:{n:'Contact',k:['contact','messenger','facebook','fb','viber','whatsapp','email','call','text us','inquire']},
 video:{n:'Video',k:['video','videos','reel','reels']},
 blog:{n:'Blog / News',k:['blog','articles','news','updates','announcements']},
 faq:{n:'FAQ',k:['faq','faqs','questions','tanong']},
 about:{n:'About / Our story',k:['about','about us','our story','kwento','history']},
 team:{n:'Team',k:['team','staff','our people','crew']},
 services:{n:'Services',k:['services','serbisyo','our offers']},
 newsletter:{n:'Newsletter / Sign up',k:['newsletter','subscribe','sign up','signup','mailing list']},
 account:{n:'Login / Account',k:['login','log in','account','accounts','sign in']},
 promo:{n:'Promo / Sale',k:['promo','promos','sale','discount','discounts','voucher','coupon']},
 social:{n:'Social media links',k:['instagram','ig','tiktok','social media','socials']},
 multilang:{n:'Multi-language',k:['multi-language','multilingual','language','languages','english at tagalog','english and filipino']},
 payment:{n:'Payment (GCash / bank details)',k:['payment','payments','gcash','maya','bank transfer','pay online','bayad']},
 filters:{n:'Product filters / Search',k:['filter','filters','search bar','sort','categories']},
 wishlist:{n:'Wishlist',k:['wishlist','favorites','save for later']},
 tracking:{n:'Order tracking',k:['tracking','track order','order status']},
 loyalty:{n:'Loyalty / Rewards',k:['loyalty','rewards','points']},
 giftcards:{n:'Gift cards',k:['gift card','gift cards','gift voucher','gift certificate']},
 bulk:{n:'Catering / Bulk orders',k:['catering','bulk','wholesale','reseller','resellers']},
 calendar:{n:'Calendar / Availability',k:['calendar','availability','available dates','available date']},
 countdown:{n:'Event countdown',k:['countdown','count down']},
 rsvp:{n:'RSVP',k:['rsvp','guest list','invitation','invitations']},
 quote:{n:'Quotation form',k:['quotation','quote','estimate','request a quote']},
 cases:{n:'Portfolio / Case studies',k:['case study','case studies','past projects','projects','previous work','past events']},
 beforeafter:{n:'Before & After',k:['before and after','before & after','transformation','results']},
 awards:{n:'Awards / Certifications',k:['awards','award','certified','certification','certifications','accredited']},
 partners:{n:'Partners / Client logos',k:['partners','our clients','trusted by','brands']},
 press:{n:'Press / Featured in',k:['press','featured in','as seen on','media mentions']},
 chat:{n:'Live chat / Chatbot',k:['live chat','chatbot','chat support','chat bot']},
 messenger:{n:'Messenger button',k:['messenger','fb chat','facebook chat']},
 quiz:{n:'Quiz / Product finder',k:['quiz','product finder','find your match']},
 calculator:{n:'Calculator',k:['calculator','compute','computation','loan']},
 tour:{n:'Virtual tour / 360 view',k:['virtual tour','3d tour','360 view','walkthrough']},
 membership:{n:'Membership / Subscription',k:['membership','memberships','subscription','monthly plan']},
 courses:{n:'Online courses / Classes',k:['online course','online courses','online classes','lessons','modules']},
 community:{n:'Community / Forum',k:['community','forum','group chat']},
 dashboard:{n:'Advanced dashboard / staff roles',k:['dashboard','portal','staff roles','admin roles','multiple admins']},
 darkmode:{n:'Dark mode',k:['dark mode']},
 animations:{n:'Animations',k:['animation','animations','animated','scroll effects','motion']},
 seo:{n:'SEO',k:['seo','google search','rank on google','lumabas sa google']},
 analytics:{n:'Analytics',k:['analytics','visitors','traffic']},
 cookies:{n:'Cookie consent',k:['cookie','cookies']},
 pwa:{n:'PWA / Installable',k:['pwa','installable','install as app','parang app']},
 admin:{n:'Admin panel (edit content)',k:['admin','admin panel','editable','i-edit','ma-edit','kami mag-edit','cms','update ourselves']},
 multipage:{n:'Multi-page (3–5 pages)',k:['multi-page','multipage','multiple pages','pages','ilang pages','separate pages']},
 email:{n:'Email notifications',k:['email notification','email notifications','email alert','notify us','notification']},
 fbpage:{n:'Facebook Page integration',k:['facebook page integration','fb integration','facebook feed','fb feed','connect fb page']},
 gateway:{n:'Automatic payment gateway',k:['payment gateway','paymongo','stripe','paypal','automatic payment','auto payment','card payment','credit card']},
 domain:{n:'Custom domain (.com)',k:['domain','.com','own domain','custom domain']},
 speed:{n:'Speed optimization',k:['speed','fast loading','mabilis mag-load','page speed']},
 rush:{n:'Rush delivery',k:['rush','asap','urgent','madalian','agad-agad']}
};



const SHOP=['food','fashion','beauty','baby','fitness','auto'];
function feats(s){
  if(s._f)return s._f;
  const i=s.industry,st=s.styles||[],f=new Set(s.features||[]),has=x=>f.has(x),inI=(...a)=>a.includes(i);
  const add=(k,c)=>{if(c)f.add(k)};
  ['about','social','seo','analytics','cookies'].forEach(k=>f.add(k));
  add('team',inI('portfolio','health','realestate','education','events'));
  add('services',inI('events','health','portfolio','realestate','fitness')||(i==='beauty'&&has('booking')));
  add('newsletter',has('order')||has('blog'));
  add('account',has('order')||has('booking')||(i==='tech'&&has('pricing')));
  add('promo',has('order')&&SHOP.concat('travel').includes(i));
  add('multilang',inI('travel','auto')||st.includes('luxury'));
  add('payment',has('order')||(has('booking')&&has('pricing')));
  add('filters',(has('order')&&inI('fashion','beauty','baby','auto','fitness'))||inI('realestate','travel'));
  add('wishlist',(has('order')&&inI('fashion','beauty','baby'))||i==='travel');
  add('tracking',has('order')&&SHOP.includes(i));
  add('loyalty',(has('order')&&inI('food','beauty'))||(i==='travel'&&st.includes('luxury'))||(i==='fitness'&&has('booking')));
  add('giftcards',(has('order')&&inI('food','beauty','fashion','baby'))||(i==='beauty'&&has('booking')));
  add('bulk',inI('food','events'));
  add('calendar',has('booking'));
  add('countdown',i==='events');
  add('rsvp',i==='events');
  add('quote',inI('events','realestate','portfolio')||(i==='auto'&&has('booking')));
  add('cases',inI('portfolio','tech'));
  add('beforeafter',inI('beauty','health','fitness'));
  add('awards',inI('portfolio','health','education')||st.includes('luxury'));
  add('partners',inI('tech','portfolio','events'));
  add('press',st.includes('luxury')||inI('fashion','beauty'));
  add('chat',inI('tech','health','travel','realestate'));
  add('messenger',has('contact')||has('order')||has('booking'));
  add('quiz',inI('beauty','health','baby')||(i==='fitness'&&has('order')));
  add('calculator',inI('realestate','auto')||((i==='health'||i==='tech')&&has('pricing')));
  add('tour',inI('realestate','travel'));
  add('membership',i==='fitness'||((i==='education'||i==='tech'||i==='health')&&has('pricing')));
  add('courses',i==='education'||(i==='fitness'&&has('video')));
  add('community',inI('education','fitness')||(i==='tech'&&st.includes('cute'))||(i==='portfolio'&&has('gallery')));
  add('dashboard',inI('tech','education')||(i==='fitness'&&has('pricing')));
  add('darkmode',st.includes('dark'));
  add('animations',i==='portfolio'||((i==='tech'||i==='auto')&&(st.includes('bold')||st.includes('modern')||st.includes('dark'))));
  add('pwa',(i==='food'&&has('order'))||i==='tech'||i==='fitness'||(i==='travel'&&has('booking')));
  return s._f=f;
}

const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>/^https:\/\//i.test(u||'')?u:'#';
const hex=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'#cccccc';
const host=u=>String(u||'').replace(/^https?:\/\//i,'').replace(/^www\./,'').replace(/\/$/,'');
const peso=n=>'₱'+Math.round(n||0).toLocaleString('en-PH');
const rx={};
const hit=(t,w)=>(rx[w]||(rx[w]=new RegExp('(^|[^a-z0-9])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z0-9]|$)','i'))).test(t);
const detect=(t,dict)=>Object.keys(dict).map(id=>({id,c:dict[id].k.filter(w=>hit(t,w)).length})).filter(x=>x.c).sort((a,b)=>b.c-a.c).map(x=>x.id);
const COLORS=['#e8a33d','#7b6cf0','#e57a8c','#2f7aa8','#0e4d3a','#c0783b','#3b6cff','#d14b8f'];
const colorOf=s=>{let h=0;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))|0;return COLORS[Math.abs(h)%COLORS.length]};
const initials=n=>String(n||'?').trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const ago=t=>{if(!t)return'';const m=Math.round((Date.now()-t)/60000);if(m<1)return'now';if(m<60)return m+'m';const h=Math.round(m/60);if(h<24)return h+'h';const d=Math.round(h/24);return d===1?'Yesterday':d+'d'};
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),1800)}

const STATUS=[['new','New'],['brief','Brief ready'],['inspo','Inspiration sent'],['quoted','Quoted'],['won','Won'],['lost','Lost']];
const SN=Object.fromEntries(STATUS);
const TIERS=[
 {id:'landing',n:'Professional Landing Page',p:999,d:'7–12 days',rev:'2 free revisions'},
 {id:'enhanced',n:'Professional Landing Page (Enhanced)',p:1500,d:'7–12 days',rev:'2 free revisions'},
 {id:'landing_admin',n:'Landing Page + Admin Panel',p:2500,d:'7–12 days',rev:'2 free revisions'},
 {id:'multi',n:'Multi-page Website (3–5 pages)',p:3000,d:'7–12 days',rev:'2–3 free revisions'},
 {id:'multi_admin',n:'Multi-page + Admin Panel',p:4000,d:'7–12 days',rev:'3 free revisions'},
 {id:'booking',n:'Booking System (Simple)',p:5000,d:'about 2 weeks (estimate)',rev:'3 free revisions'},
 {id:'ecom',n:'E-commerce (Online Store)',p:7500,d:'about 2 weeks (estimate)',rev:'3 free revisions'},
 {id:'advanced',n:'Advanced Booking / System',p:10000,d:'2–3 weeks',rev:'3 free revisions'},
 {id:'custom',n:'Custom Multi-feature',p:15000,d:'3–4 weeks (agreed on the call)',rev:''},
 {id:'full',n:'Full Custom Build',p:20000,d:'3–4 weeks (agreed on the call)',rev:''},
 {id:'enterprise',n:'Enterprise / Complex',p:30000,d:'Agreed on the call',rev:''}];
const L0=['about','services','contact','messenger','menu','pricing'],E0=[...L0,'gallery','reviews','faq','social','location','animations'],M0=[...E0,'multipage','quote','team','cases'];
const BK0=[...M0,'admin','booking','calendar','rsvp'],EC0=[...M0,'admin','order','payment','filters','tracking'],AD0=[...new Set([...BK0,...EC0,'email','calculator','fbpage'])],CU0=[...AD0,'dashboard','account','membership'];
const INCL={landing:L0,enhanced:E0,landing_admin:[...E0,'admin'],multi:M0,multi_admin:[...M0,'admin'],booking:BK0,ecom:EC0,advanced:AD0,custom:CU0,full:[...CU0,'loyalty','quote'],enterprise:[...CU0,'gateway']};
const GUIDE_ADDONS=['multipage','admin','booking','order','email','fbpage','domain','seo','speed','rush'];
const DEF_ADDONS={multipage:500,admin:1500,booking:2500,order:3000,email:1000,fbpage:500,domain:800,seo:1500,speed:1000,rush:1000,
 calendar:500,rsvp:1000,payment:0,filters:800,wishlist:1000,tracking:1000,giftcards:1500,loyalty:2500,bulk:800,promo:500,video:500,blog:500,cases:500,team:300,press:300,awards:300,partners:300,beforeafter:500,countdown:300,newsletter:800,multilang:2000,chat:1500,quiz:2000,calculator:1500,tour:2500,account:2500,membership:4000,courses:5000,community:5000,dashboard:4000,darkmode:500,analytics:500,cookies:300,pwa:2000,quote:500,gateway:0,
 menu:0,pricing:0,about:0,services:0,contact:0,messenger:0,social:0,location:0,gallery:0,reviews:0,faq:0,animations:0};
const BRANDING=[{id:'',n:'No branding',p:0},{id:'complete',n:'Complete Branding Package',p:999},{id:'extra',n:'Complete Branding + Extra Posters',p:1500},{id:'premium',n:'Premium Branding',p:2500}];
const DEF_PRICING={tiers:Object.fromEntries(TIERS.map(t=>[t.id,t.p])),addons:{...DEF_ADDONS},branding:Object.fromEntries(BRANDING.map(b=>[b.id||'none',b.p]))};

let db=null,loaded={sites:false,threads:false},sites=[],threads=[],pages=[],prices=JSON.parse(JSON.stringify(DEF_PRICING)),cur=null,pageFilter='all',view='dash';

/* ---------- brief extraction ---------- */
const CITIES=['Caloocan','Manila','Quezon City','QC','Makati','Taguig','BGC','Pasig','Pasay','Mandaluyong','Marikina','Malabon','Navotas','Valenzuela','Parañaque','Paranaque','Las Piñas','Las Pinas','Muntinlupa','San Juan','Pateros','Cavite','Laguna','Bulacan','Rizal','Pampanga','Batangas','Cebu','Davao','Iloilo','Baguio','Antipolo','Bacolod','Cagayan de Oro'];
const MONTHS='january|february|march|april|may|june|july|august|september|october|november|december|enero|pebrero|marso|abril|mayo|hunyo|hulyo|agosto|setyembre|oktubre|nobyembre|disyembre|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec';
function money(s){if(!s)return 0;let n=parseFloat(String(s).replace(/,/g,''));if(/k$/i.test(s))n*=1000;return n}
function extract(text){
  const t=text||'',b={};
  b.ind=detect(t,IND);b.sty=detect(t,STY);b.feat=detect(t,FEAT);
  if(/\b(logo|branding|brand kit|brand identity)\b/i.test(t))b.branding=/brand kit|guidelines|brand identity/i.test(t)?'premium':'complete';
  const bm=t.match(/(?:₱|php|p)?\s?(\d[\d,.]*\s?k?)\s?(?:-|–|to|hanggang)\s?(?:₱|php|p)?\s?(\d[\d,.]*\s?k?)/i)||t.match(/(?:₱|php)\s?(\d[\d,.]*\s?k?)/i)||t.match(/(\d[\d,.]*\s?k)\b/i);
  if(bm){const a=money(bm[1].replace(/\s/g,'')),c=bm[2]?money(bm[2].replace(/\s/g,'')):0;if(a>=1000||c>=1000)b.budget=c?peso(a)+' – '+peso(c):peso(a)}
  const M='(?:'+MONTHS+')\\b';
  const dm=t.match(new RegExp('\\b(bago\\s+(?:mag-?\\s*|ang\\s+)?'+M+'|before\\s+'+M+'|by\\s+'+M+'(?:\\s+\\d{1,2})?|(?:next|this)\\s+(?:week|month)|sa\\s+'+M+'|'+M+'\\s+\\d{1,2}\\b|asap|urgent|within\\s+\\d+\\s+(?:days|weeks))','i'));
  if(dm)b.deadline=dm[1].replace(/^\w/,c=>c.toUpperCase());
  const pm=t.match(/(\+?63\s?9\d{2}[\s-]?\d{3}[\s-]?\d{4}|09\d{2}[\s-]?\d{3}[\s-]?\d{4}|09xx[\sx-]+)/i),em=t.match(/[\w.+-]+@[\w-]+\.[\w.]+/);
  b.contact=[pm&&pm[1].trim(),em&&em[0]].filter(Boolean).join(' · ');
  const city=CITIES.find(c=>hit(t,c));if(city)b.loc=city;
  const br=t.match(/(\d+|isang|dalawang|tatlong|apat na|limang)\s*(?:na\s*)?branch(?:es)?/i);
  if(br){const w={isang:1,dalawang:2,tatlong:3,'apat na':4,limang:5}[br[1].toLowerCase()]||br[1];b.branches=w+' branch'+(w==1?'':'es')}
  return b;
}
const clientText=th=>(th.messages||[]).filter(m=>m.from!=='me').map(m=>m.text).join('\n');
function briefOf(th){const auto=extract(clientText(th)),o=th.brief||{};return{...auto,...Object.fromEntries(Object.entries(o).filter(([k,v])=>v!==''&&v!=null))}}
function pickTier(F){
  const has=k=>F.has(k),any=a=>a.some(has);
  const shop=any(['order','filters','wishlist','tracking','giftcards','loyalty']),book=any(['booking','calendar','rsvp']),heavy=any(['membership','community','courses','dashboard','account']),admin=has('admin');
  if(has('gateway'))return'enterprise';
  if(shop&&book&&heavy)return any(['email','calculator'])?'full':'custom';
  if(heavy)return'custom';
  if((shop&&book)||((shop||book)&&any(['email','calculator','fbpage'])))return'advanced';
  if(shop)return'ecom';if(book)return'booking';
  const content=['gallery','reviews','faq','social','location','animations','video','team','press','awards','partners','beforeafter','cases','blog','newsletter','quote'].filter(has).length;
  if(any(['multipage','blog','cases'])||content>=7)return admin?'multi_admin':'multi';
  if(any(['gallery','reviews','faq','social','location','animations'])||admin)return admin?'landing_admin':'enhanced';
  return'landing';
}
function quoteOf(b){
  const F=new Set(b.feat||[]),tid=pickTier(F),tier=TIERS.find(t=>t.id===tid),base=+prices.tiers[tid]||tier.p,inc=new Set(INCL[tid]);
  const addons=[...F].filter(f=>!inc.has(f)&&(+prices.addons[f]||0)>0).map(f=>({f,n:FEAT[f]?.n||f,p:+prices.addons[f],src:GUIDE_ADDONS.includes(f)?'guide':'estimate'}));
  const br=BRANDING.find(x=>x.id===(b.branding||''))||BRANDING[0];let brP=br.id?(+prices.branding[br.id]||br.p):0,disc=0;
  if(br.id){if(['landing','enhanced','landing_admin'].includes(tid))disc=198;else if(['multi','multi_admin','booking'].includes(tid))disc=499}
  const total=base+addons.reduce((s,a)=>s+a.p,0)+brP-disc;
  return{tier,base,addons,branding:br.id?{n:br.n,p:brP,disc}:null,total,delivery:tier.d,rev:tier.rev,escalate:total>=5000,gateway:F.has('gateway'),incl:[...F].filter(f=>inc.has(f))};
}
function score(s,q){
  let pts=0,max=0;
  if(q.ind.length){max+=50;const k=q.ind.indexOf(s.industry);if(k===0)pts+=50;else if(k>0)pts+=30}
  q.sty.forEach(x=>{max+=20;if((s.styles||[]).includes(x))pts+=20});
  const ef=feats(s);max+=q.feat.length*10;pts+=q.feat.filter(x=>ef.has(x)).length*10;
  return max?Math.round(pts/max*100):0;
}
const matches=(q,n)=>sites.map(s=>({s,pct:score(s,q)})).filter(x=>x.pct>0).sort((a,b)=>b.pct-a.pct).slice(0,n);
const pageOf=id=>pages.find(p=>p.id===id)||{name:'Manual',color:'#888'};
const sw=s=>{const [bg,,ac]=(s.colors||[]).map(hex);return `<div class="sw" style="background:${bg}"><i style="background:${ac}"></i></div>`};

/* ---------- nav ---------- */
const NAV=[['dash','Dashboard'],['inbox','Inbox'],['briefs','Briefs'],['finder','Inspiration Finder'],['quotes','Quotations'],['proposals','Proposals'],['projects','Projects'],['stories','Stories'],['works','Sample Works'],['scripts','Scripts'],['library','Library'],['pages','Connected Pages']];
function renderNav(){
  const n=threads.filter(t=>(t.status||'new')==='new').length;
  $('navs').innerHTML=NAV.map(([k,l])=>`<button class="nav${view===k?' on':''}" data-go="${k}"><span class="d"></span>${l}${k==='inbox'&&n?`<em>${n}</em>`:''}</button>`).join('');
  $('sidePages').innerHTML=pages.map(p=>`<div class="pg"><span style="background:${hex(p.color)}">${esc(initials(p.name)[0])}</span>${esc(p.name)}</div>`).join('');
}
function go(v){
  if(!NAV.some(n=>n[0]===v))v='dash';
  view=v;document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+v));
  if(location.hash.slice(1)!==v)history.replaceState(null,'','#'+v);
  $('side').classList.remove('open');renderNav();renderView();window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');if(g){go(g.dataset.go);return}
  const a=e.target.closest('[data-act]');if(a){if(a.dataset.act==='newbrief')openNew();if(a.dataset.act==='addpage')$('dPage').showModal()}
  const c=e.target.closest('[data-close]');if(c)c.closest('dialog').close();
  const o=e.target.closest('[data-open]');if(o){cur=o.dataset.open;$('work').classList.add('detail');go('inbox')}
});
$('menuBtn').addEventListener('click',()=>$('side').classList.add('open'));
$('side').addEventListener('click',e=>{if(e.target===$('side'))$('side').classList.remove('open')});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h&&h!==view)go(h)});

/* ---------- dashboard ---------- */
const MI={january:0,jan:0,enero:0,february:1,feb:1,pebrero:1,march:2,mar:2,marso:2,april:3,apr:3,abril:3,may:4,mayo:4,june:5,jun:5,hunyo:5,july:6,jul:6,hulyo:6,august:7,aug:7,agosto:7,september:8,sep:8,sept:8,setyembre:8,october:9,oct:9,oktubre:9,november:10,nov:10,nobyembre:10,december:11,dec:11,disyembre:11};
function parseDue(str,ref){if(!str)return null;const t=str.toLowerCase(),r=new Date(ref||Date.now()),D=864e5;
  if(/asap|urgent/.test(t))return +r+3*D;
  let m=t.match(/within\s+(\d+)\s+(day|week)/);if(m)return +r+m[1]*(m[2]==='week'?7:1)*D;
  if(/next\s+week/.test(t))return +r+7*D;if(/this\s+week/.test(t))return +r+((7-r.getDay())%7)*D;
  if(/next\s+month/.test(t))return +new Date(r.getFullYear(),r.getMonth()+2,0);if(/this\s+month/.test(t))return +new Date(r.getFullYear(),r.getMonth()+1,0);
  m=t.match(new RegExp('\\b('+MONTHS+')\\b(?:\\s+(\\d{1,2}))?'));if(!m||MI[m[1]]==null)return null;
  const mi=MI[m[1]],y=r.getFullYear(),d=m[2]?+m[2]:(/bago|before/.test(t)?1:0);
  let dt=d?new Date(y,mi,d):new Date(y,mi+1,0);if(dt<new Date(y,r.getMonth(),1))dt=d?new Date(y+1,mi,d):new Date(y+1,mi+1,0);return +dt}
const waitFor=ms=>{const h=Math.floor(ms/36e5);return h<1?'just now':h<24?h+'h':Math.floor(h/24)+'d'};
const avOf=t=>`<div class="av" style="background:${colorOf(t.name)}">${esc(initials(t.name))}</div>`;
function renderDash(){loadResets();
  const now=Date.now(),st=t=>t.status||'new',active=t=>!['won','lost'].includes(st(t));
  const cnt=k=>threads.filter(t=>st(t)===k).length;
  $('pipe').innerHTML=STATUS.slice(0,5).map(([k,l],i)=>`<button class="st${i===0?' on':''}" data-go="${i===0?'inbox':'projects'}"><small>${l}</small><div class="n">${cnt(k)}</div></button>`).join('');
  // needs reply
  const nr=threads.filter(active).map(t=>({t,last:(t.messages||[]).filter(m=>!m.bot).slice(-1)[0],human:!!t.needsHuman})).filter(x=>x.last&&(x.last.from!=='me'||x.human)).sort((a,b)=>(a.last.at||0)-(b.last.at||0));
  $('nrCount').textContent=nr.length?nr.length+' waiting':'';
  $('dashReply').innerHTML=nr.length?nr.slice(0,5).map(({t,last})=>`<button class="row" data-open="${esc(t.id)}" style="width:100%;text-align:left">${avOf(t)}<div class="t"><b style="font-weight:600">${esc(t.name)}</b><p>${esc(last.text)}</p></div><span class="due${now-(last.at||now)>864e5?' red':''}">${last.at?waitFor(now-last.at):'new'}</span></button>`).join(''):'<p class="empty">All caught up ✦ No one is waiting.</p>';
  // income
  const d0=new Date(),ms=+new Date(d0.getFullYear(),d0.getMonth(),1),won=threads.filter(t=>st(t)==='won');
  const closed=won.filter(t=>(t.wonAt||t.updatedAt||0)>=ms).reduce((s,t)=>s+quoteOf(briefOf(t)).total,0);
  $('incMonth').textContent=d0.toLocaleDateString('en-PH',{month:'long',year:'numeric'});
  const inMonth=x=>x&&x>=ms;
  const received=threads.reduce((s,t)=>{const p=t.payments||{};return s+(inMonth(p.downAt)?(+p.down||0):0)+(inMonth(p.finalAt)?(+p.final||0):0)},0);
  const toCollect=threads.filter(t=>st(t)==='won'||paidOf(t)>0).reduce((s,t)=>s+Math.max(0,quoteOf(briefOf(t)).total-paidOf(t)),0);
  $('incClosed').textContent=peso(closed);$('incDown').textContent=peso(received);$('incCare').textContent=peso(toCollect);
  // follow up: quiet clients and undecided quotes
  const fu=threads.filter(active).map(t=>{const real=(t.messages||[]).filter(m=>!m.bot),last=real.slice(-1)[0],lastAny=(t.messages||[]).slice(-1)[0];
    if(st(t)==='quoted'){const age=now-(t.updatedAt||0);return age>=2*864e5?{t,age,why:'Quoted, no decision'}:null}
    if(lastAny&&lastAny.from==='me'&&!t.needsHuman){const age=now-(lastAny.at||0);return age>=2*864e5?{t,age,why:'No reply from client'}:null}
    return null}).filter(Boolean).sort((a,b)=>b.age-a.age);
  $('fuCount').textContent=fu.length?fu.length+' to follow up':'';
  $('dashFU').innerHTML=fu.length?fu.slice(0,6).map(({t,age,why})=>`<button class="row" data-open="${esc(t.id)}" style="width:100%;text-align:left">${avOf(t)}<div class="t"><b style="font-weight:600">${esc(t.name)}</b><p>${why} · ${esc(briefOf(t).contact||'no contact saved')}</p></div><span class="due${age>=5*864e5?' red':' amb'}">${Math.floor(age/864e5)}d ago</span></button>`).join(''):'<p class="empty">No follow-ups needed ✦ Everyone is up to date.</p>';
  $('dashValue').textContent=peso(threads.filter(active).reduce((s,t)=>s+quoteOf(briefOf(t)).total,0));
  // deadlines
  const dl=threads.filter(t=>st(t)!=='lost').map(t=>{const b=briefOf(t),ref=(t.messages||[])[0]?.at||t.updatedAt;return{t,b,due:parseDue(b.deadline,ref)}}).filter(x=>x.due).sort((a,b)=>a.due-b.due);
  $('dlCount').textContent=dl.length?dl.length+' with dates':'';
  $('dashDue').innerHTML=dl.length?dl.slice(0,5).map(({t,b,due})=>{const days=Math.ceil((due-now)/864e5),lab=days<0?'Overdue '+(-days)+'d':days===0?'Today':days+' days left',c=days<=3?' red':days<=7?' amb':'';return `<button class="row" data-open="${esc(t.id)}" style="width:100%;text-align:left">${avOf(t)}<div class="t"><b style="font-weight:600">${esc(t.name)}</b><p>${esc(b.deadline)} · ${new Date(due).toLocaleDateString('en-PH',{month:'short',day:'numeric'})}</p></div><span class="due${c}">${lab}</span></button>`}).join(''):'<p class="empty">No deadlines found in briefs yet.</p>';
  // latest
  const rec=[...threads].sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0)).slice(0,6);
  $('dashRecent').innerHTML=rec.length?rec.map(t=>{const b=briefOf(t);return `<button class="row" data-open="${esc(t.id)}" style="width:100%;text-align:left">${avOf(t)}<div class="t"><b style="font-weight:600">${esc(t.name)}</b><p>${esc((b.ind[0]?IND[b.ind[0]].n:'No industry yet')+' · '+peso(quoteOf(b).total))}</p></div><span class="tag t-${t.status||'new'}">${SN[t.status||'new']}</span></button>`}).join(''):'<p class="empty">No clients yet. Press + New brief.</p>';
}

/* ---------- inbox ---------- */
function renderInbox(){
  $('pageTabs').innerHTML=[['all','All'],...pages.map(p=>[p.id,p.name]),['manual','Manual']].map(([k,l])=>`<button aria-pressed="${pageFilter===k}" data-pf="${esc(k)}">${esc(l)}</button>`).join('');
  const list=[...threads].filter(t=>pageFilter==='all'||(pageFilter==='manual'?!pages.some(p=>p.id===t.page):t.page===pageFilter)).sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0));
  if(!cur&&list[0]&&innerWidth>900)cur=list[0].id;
  $('threadList').innerHTML=!loaded.threads?'<p class="empty">Loading…</p>':list.length?list.map(t=>{const last=(t.messages||[]).slice(-1)[0],p=pageOf(t.page);return `<button class="th${t.id===cur?' on':''}" data-th="${esc(t.id)}"><div class="av" style="background:${colorOf(t.name)}">${esc(initials(t.name))}<s style="background:${hex(p.color)}">${esc(initials(p.name)[0])}</s></div><div class="t"><div class="r"><b>${esc(t.name)}</b><em>${ago(t.updatedAt)}</em></div><p>${esc(last?last.text:'')}</p><span class="tag t-${t.status||'new'}">${SN[t.status||'new']}</span></div></button>`}).join(''):'<p class="empty">No messages here yet.</p>';
  const th=threads.find(t=>t.id===cur);
  if(!th){$('convo').innerHTML='<p class="empty">Pick a client on the left.</p>';$('briefPane').innerHTML='';return}
  fixName(th);
  const p=pageOf(th.page);
  $('convo').innerHTML=`<div class="ch"><button class="gh sm back" id="backBtn">← Back</button><div class="who" style="flex:1"><div class="av" style="background:${colorOf(th.name)};width:38px;height:38px;font-size:12px">${esc(initials(th.name))}</div><div><h3>${esc(th.name)}</h3><div class="from">via ${esc(p.name)}${th.source==='web'?' · Website chat':pages.some(x=>x.id===th.page)?' · Messenger':''}</div></div></div><button class="gh sm" id="delTh" title="Delete conversation" style="color:#ff8a7a;border-color:rgba(255,138,122,.4)">🗑 Delete</button></div>
    <div class="chat" id="chat">${(th.messages||[]).map(m=>`<div class="bb${m.from==='me'?' me':''}">${m.bot?'<small style="display:block;opacity:.6;font-size:11px;margin-bottom:2px">🤖 Auto-reply</small>':''}${esc(m.text)}</div>`).join('')}</div>
    <form class="reply" id="replyF"><input type="text" id="replyIn" placeholder="Add a note or your reply…" aria-label="Reply"><button class="btn sm" type="submit">${(th.source==='fb'&&th.psid)||th.source==='web'?'Send':'Add'}</button></form>
    <p class="muted" style="font-size:12px;margin:-8px 18px 14px">${th.source==='fb'&&th.psid?'Replies go straight to the client on Messenger. You can reply up to 24 hours after their last message.':th.source==='web'?'Replies show up in the client\'s website chat (they see it while the chat page is open or when they come back).':'Notes are saved here only.'}</p>`;
  const ch=$('chat');ch.scrollTop=ch.scrollHeight;
  renderBrief(th);
}
function quoteBox(b){
  const q=quoteOf(b);
  return `<div class="box"><div class="quote"><div><h4 style="margin:0">STARTING QUOTE</h4><span style="font-size:13px;font-weight:600">${esc(q.tier.n)}</span></div><b>from ${peso(q.total)}</b></div>
  <details style="margin-top:8px;font-size:13px"><summary style="cursor:pointer;font-weight:600">Breakdown</summary>
  <div style="display:grid;gap:4px;margin-top:8px">
   <div style="display:flex;justify-content:space-between"><span>${esc(q.tier.n)}</span><span>${peso(q.base)}</span></div>
   ${q.addons.map(a=>`<div style="display:flex;justify-content:space-between;gap:8px"><span>+ ${esc(a.n)}${a.src==='estimate'?' <span class="muted">(estimate)</span>':''}</span><span>${peso(a.p)}</span></div>`).join('')}
   ${q.branding?`<div style="display:flex;justify-content:space-between"><span>+ ${esc(q.branding.n)}</span><span>${peso(q.branding.p)}</span></div>${q.branding.disc?`<div style="display:flex;justify-content:space-between"><span>Bundle discount</span><span>−${peso(q.branding.disc)}</span></div>`:''}`:''}
   ${q.incl.length?`<div class="muted" style="margin-top:4px">Included: ${esc(q.incl.map(f=>FEAT[f]?.n||f).join(', '))}</div>`:''}
  </div></details>
  <div class="muted" style="font-size:12px;margin-top:8px;display:grid;gap:2px">
   <span>Delivery: ${esc(q.delivery)}${q.rev?' · '+esc(q.rev):''}</span>
   <span>50% down: ${peso(Math.ceil(q.total/2))} · balance before turnover</span>
   <span>Offer after: care plan from ₱800/month</span>
  </div>
  ${q.escalate?`<div class="tag t-quoted" style="margin-top:8px">₱5,000 pataas: escalate to team for the exact quote</div>`:''}
  ${q.gateway?`<div class="tag t-new" style="margin-top:6px">Automatic payment gateway is custom: escalate</div>`:''}
  </div>`;
}
function paidOf(t){const p=t.payments||{};return (+p.down||0)+(+p.final||0)}
function payBox(th,b){const p=th.payments||{},total=quoteOf(b).total,paid=paidOf(th),bal=Math.max(0,total-paid);
  const d=x=>x?new Date(x).toLocaleDateString('en-PH',{month:'short',day:'numeric'}):'';
  return `<div class="box"><h4>PAYMENTS</h4>
  <div style="display:grid;gap:8px;margin-top:8px">
   <label style="display:grid;gap:4px;font-size:12px;color:var(--mute);font-weight:600">Down payment received (₱)${p.downAt?' · '+d(p.downAt):''}<input id="payDown" type="number" min="0" step="1" inputmode="numeric" placeholder="${Math.ceil(total/2)}" value="${p.down||''}"></label>
   <label style="display:grid;gap:4px;font-size:12px;color:var(--mute);font-weight:600">Balance received (₱)${p.finalAt?' · '+d(p.finalAt):''}<input id="payFinal" type="number" min="0" step="1" inputmode="numeric" placeholder="${Math.floor(total/2)}" value="${p.final||''}"></label>
  </div>
  <div style="display:flex;justify-content:space-between;margin-top:10px;font-size:13px"><span>Paid <b>${peso(paid)}</b> of ${peso(total)}</span><span class="due${bal?' amb':''}">${bal?'To collect '+peso(bal):'Fully paid ✓'}</span></div></div>`}
function renderBrief(th){
  const b=briefOf(th),q={ind:b.ind,sty:b.sty,feat:b.feat},top=matches(q,3),st=th.status||'new';
  const biz=b.biz||(th.name.split(' ')[0]+"'s business");
  $('briefPane').innerHTML=`<div class="ch"><h3>Brief</h3><span class="chip" style="font-size:11px">Auto-summary</span></div><div class="brief">
    <div class="who"><div class="av" style="background:${colorOf(th.name)}">${esc(initials(th.name))}</div><div><h2>${esc(biz)}</h2><p class="muted" style="margin:2px 0 0;font-size:13px">${esc([th.name,b.loc,b.branches].filter(Boolean).join(' · '))}</p></div></div>
    <dl>
      <dt>Industry</dt><dd>${b.ind.length?b.ind.map(i=>IND[i]?.n||i).join(', '):'<span class="muted">Not found</span>'}</dd>
      <dt>Style</dt><dd>${b.sty.length?`<div class="chips">${b.sty.map(s=>`<span class="chip k">${STY[s].n}</span>`).join('')}</div>`:'<span class="muted">Not found</span>'}</dd>
      <dt>Features</dt><dd>${b.feat.length?`<div class="chips">${b.feat.map(f=>`<span class="chip">${FEAT[f].n}</span>`).join('')}</div>`:'<span class="muted">Not found</span>'}</dd>
      <dt>Budget</dt><dd>${esc(b.budget||'—')}</dd>
      <dt>Deadline</dt><dd>${esc(b.deadline||'—')}</dd>
      <dt>Contact</dt><dd>${esc(b.contact||'—')}</dd>
      ${b.notes?`<dt>Notes</dt><dd>${esc(b.notes)}</dd>`:''}
    </dl>
    <div class="box"><h4>TOP INSPIRATION MATCHES</h4>${top.length?`<div class="mini">${top.map(({s,pct})=>{const [bg]=(s.colors||[]).map(hex);return `<a href="${esc(safeUrl(s.url))}" target="_blank" rel="noopener"><div class="pv" style="background:${bg}"><i>${pct}%</i></div><span>${esc(s.name)}</span></a>`}).join('')}</div>`:'<p class="muted" style="margin:0;font-size:13px">Add more details to see matches.</p>'}</div>
    ${offerBox(th)}
    ${quoteBox(b)}
    ${payBox(th,b)}
    <label style="display:grid;gap:6px;font-size:13px;font-weight:600;color:var(--mute)">Branding<select id="brSel">${BRANDING.map(x=>`<option value="${x.id}"${(b.branding||'')===x.id?' selected':''}>${x.n}${x.id?' · '+peso(+prices.branding[x.id]||x.p):''}</option>`).join('')}</select></label>
    <label style="display:grid;gap:6px;font-size:13px;font-weight:600;color:var(--mute)">Status<select id="stSel">${STATUS.map(([k,l])=>`<option value="${k}"${k===st?' selected':''}>${l}</option>`).join('')}</select></label>
    <div style="display:grid;gap:8px"><button class="btn" id="pushB">Push to Inspiration Finder</button><button class="gh" id="editB">Edit brief</button></div>
  </div>`;
}
$('threadList').addEventListener('click',e=>{const b=e.target.closest('[data-th]');if(!b)return;cur=b.dataset.th;$('work').classList.add('detail');renderInbox();
  const th=threads.find(t=>t.id===cur);if(th&&(th.status||'new')==='new')save(th,{status:'brief'})});
$('pageTabs').addEventListener('click',e=>{const b=e.target.closest('[data-pf]');if(b){pageFilter=b.dataset.pf;renderInbox()}});
$('work').addEventListener('click',e=>{
  if(e.target.id==='backBtn'){$('work').classList.remove('detail');return}
  if(e.target.closest('#delTh')){const th=threads.find(t=>t.id===cur);if(!th||!db)return;
    const note=th.source==='web'?'It will also disappear from the client\'s website chat.':th.source==='fb'?'This only removes it from Torocrest. The Messenger conversation on Facebook is not deleted.':'';
    if(!confirm('Delete the conversation with '+th.name+'? This can\'t be undone. '+note))return;
    db.doc('threads/'+th.id).delete().then(()=>{cur=null;$('work').classList.remove('detail');toast('Conversation deleted');rerender()}).catch(()=>toast('Delete failed'));return}
  if(e.target.id==='editB')openEdit();
  if(e.target.id==='pushB')openPush();
  if(e.target.id==='delT'){const b=e.target;if(b.dataset.c!=='1'){b.dataset.c='1';b.textContent='Tap again to delete';setTimeout(()=>{if(b.isConnected){b.dataset.c='';b.textContent='Delete conversation'}},3000);return}
    const id=cur;cur=null;$('work').classList.remove('detail');db?.doc('threads/'+id).delete().then(()=>toast('Deleted')).catch(()=>toast('Delete failed'))}
});
$('work').addEventListener('change',e=>{const th=threads.find(t=>t.id===cur);if(!th)return;if(e.target.id==='payDown'||e.target.id==='payFinal'){const k=e.target.id==='payDown'?'down':'final',v=Math.max(0,Math.round(+e.target.value||0)),p={...(th.payments||{})};p[k]=v;p[k+'At']=v?(p[k+'At']&&(th.payments||{})[k]===v?p[k+'At']:Date.now()):null;save(th,{payments:p});toast(v?'Payment saved':'Payment cleared');return}if(e.target.id==='stSel')save(th,{status:e.target.value});if(e.target.id==='brSel')save(th,{brief:{...(th.brief||{}),branding:e.target.value}})});
async function fbCall(body){const sb=window.bwSupabase;if(!sb)throw new Error('Please sign in first.');const{data,error}=await sb.functions.invoke('fb-send',{body});if(error){let m=error.message;try{const j=await error.context.json();if(j&&j.error)m=j.error}catch(_){}throw new Error(m)}if(data&&data.error)throw new Error(data.error);return data}
const nameTried=new Set();
function fixName(th){if(!th||th.source!=='fb'||!th.psid||th.name!=='Messenger user'||nameTried.has(th.id))return;nameTried.add(th.id);fbCall({threadId:th.id,action:'profile'}).catch(()=>{})}
$('work').addEventListener('submit',async e=>{if(e.target.id!=='replyF')return;e.preventDefault();const v=$('replyIn').value.trim(),th=threads.find(t=>t.id===cur);if(!v||!th)return;
 if(th.source==='fb'&&th.psid){const b=e.target.querySelector('button');b.disabled=true;b.textContent='Sending…';try{await fbCall({threadId:th.id,text:v});$('replyIn').value='';toast('Sent to Messenger ✓')}catch(err){toast(err.message)}finally{b.disabled=false;b.textContent='Send'}return}
 save(th,{messages:[...(th.messages||[]),{from:'me',text:v,at:Date.now(),...(th.source==='web'?{via:'web'}:{})}],...(th.source==='web'?{humanAt:Date.now(),needsHuman:false}:{})});$('replyIn').value='';if(th.source==='web')toast('Sent to website chat ✓')});

/* ---------- scripts ---------- */
let scripts=[],scEdit=null;
function renderScripts(){const L=$('scList');if(!L)return;
  const cats=[...new Set(scripts.map(x=>x.cat).filter(Boolean))].sort();
  const F=$('scFilter'),cur=F.value;F.innerHTML='<option value="">All categories</option>'+cats.map(c=>`<option ${c===cur?'selected':''}>${esc(c)}</option>`).join('');
  $('scCats').innerHTML=cats.map(c=>`<option value="${esc(c)}">`).join('');
  const rows=scripts.filter(x=>!F.value||x.cat===F.value).sort((a,b)=>(a.order??a.createdAt??0)-(b.order??b.createdAt??0));
  L.innerHTML=rows.length?rows.map(x=>`<article class="card" style="padding:16px;display:flex;flex-direction:column;gap:10px">
    <div style="display:flex;align-items:flex-start;gap:10px"><b style="font-size:16px;flex:1">${esc(x.title)}</b>${x.cat?`<span class="tag t-quoted" style="flex:none">${esc(x.cat)}</span>`:''}</div>
    <div style="white-space:pre-wrap;font-size:13px;line-height:1.55;background:rgba(127,127,127,.08);border-radius:10px;padding:12px;max-height:240px;overflow:auto">${esc(x.text)}</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm" data-sccopy="${esc(x.id)}">📋 Copy</button><button class="gh sm" data-scedit="${esc(x.id)}">Edit</button><button class="gh sm" data-scdel="${esc(x.id)}" style="color:#d92d20">Delete</button></div></article>`).join('')
  :'<p class="empty">No scripts yet. Tap + Add script to save your first one.</p>'}
function scOpenForm(x){scEdit=x?x.id:null;$('scForm').style.display='';$('scFormTitle').textContent=x?'Edit script':'Add script';
  $('scTitle').value=x?.title||'';$('scCat').value=x?.cat||'';$('scText').value=x?.text||'';$('scForm').scrollIntoView({behavior:'smooth',block:'start'});$('scTitle').focus()}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
  if(t.id==='scAddBtn'){scOpenForm(null);return}
  if(t.id==='scCancel'){$('scForm').style.display='none';scEdit=null;return}
  const c=t.closest('[data-sccopy]');if(c){const x=scripts.find(y=>y.id===c.dataset.sccopy);if(x)copyText(x.text);return}
  const ed=t.closest('[data-scedit]');if(ed){const x=scripts.find(y=>y.id===ed.dataset.scedit);if(x)scOpenForm(x);return}
  const d=t.closest('[data-scdel]');if(d){const x=scripts.find(y=>y.id===d.dataset.scdel);if(!x||!confirm('Delete the script "'+x.title+'"?'))return;db.doc('scripts/'+x.id).delete().then(()=>toast('Deleted'))}});
document.addEventListener('change',e=>{if(e.target.id==='scFilter')renderScripts()});
document.addEventListener('submit',e=>{if(e.target.id!=='scForm')return;e.preventDefault();if(!db)return;
  const data={title:$('scTitle').value.trim(),cat:$('scCat').value.trim(),text:$('scText').value.replace(/\s+$/,'')};
  if(!data.title||!data.text.trim()){toast('Title and text are required');return}
  const id=scEdit||('s_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)),old=scripts.find(x=>x.id===id);
  db.doc('scripts/'+id).set({...(old||{}),...data,createdAt:old?.createdAt||Date.now(),updatedAt:Date.now()}).then(()=>{$('scForm').style.display='none';scEdit=null;toast('Script saved ✓')}).catch(()=>toast('Save failed'))});

/* ---------- CSR password reset approvals (admin only) ---------- */
let resetReqs=[];
let rsAt=0;async function loadResets(force){if(!force&&Date.now()-rsAt<20000)return;rsAt=Date.now();const sbc=window.bwSupabase,c=$('resetCard');if(!sbc||!c)return;
  try{const{data,error}=await sbc.functions.invoke('csr-reset',{body:{action:'list'}});if(error)throw error;resetReqs=(data.requests||[]).filter(r=>r.status==='pending')}catch(_){resetReqs=[]}
  c.style.display=resetReqs.length?'':'none';
  c.innerHTML=resetReqs.length?`<h3 style="margin:0 0 8px">🔑 Password reset request${resetReqs.length>1?'s':''}</h3><p class="muted" style="margin:0 0 12px;font-size:13px">A teammate asked to reset their password in the CSR app. Approve only if you know they sent it. After you approve, only the phone that asked can set the new password.</p>`+resetReqs.map(r=>`<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:8px 0;border-top:1px solid var(--line,#eee)"><b style="flex:1">${esc(r.username)}</b><span class="muted" style="font-size:12px">${esc(new Date(r.created_at).toLocaleString('en-PH',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}))}${r.device?' · '+esc(r.device):''}</span><button class="btn sm" data-rsok="${esc(r.id)}">Approve</button><button class="gh sm" data-rsno="${esc(r.id)}" style="color:#d92d20">Deny</button></div>`).join(''):''}
document.addEventListener('click',async e=>{const ok=e.target.closest&&e.target.closest('[data-rsok]'),no=e.target.closest&&e.target.closest('[data-rsno]');if(!ok&&!no)return;
  const id=(ok||no).dataset[ok?'rsok':'rsno'],r=resetReqs.find(x=>x.id===id);if(!r)return;
  if(!confirm(ok?`Approve the password reset for ${r.username}?`:`Deny the password reset for ${r.username}?`))return;
  const{data,error}=await window.bwSupabase.functions.invoke('csr-reset',{body:{action:'decide',id,approve:!!ok}});
  toast(error||!data?.ok?'Could not save. Try again.':ok?'Approved ✓ They can now set a new password.':'Denied');loadResets(true)});
setInterval(()=>{if(view==='dash'&&!document.hidden)loadResets()},60000);

/* ---------- suggested services (Gemini, or system rules when Gemini is busy) ---------- */
let sugBusy=null;
function offerBox(th){const o=th.offer;
  const btn=`<button class="gh sm" data-sug="${esc(th.id)}" ${sugBusy===th.id?'disabled':''}>${sugBusy===th.id?'Thinking…':o?'↻ Suggest again':'✨ Suggest services'}</button>`;
  if(!o||!o.quote)return `<div class="box"><div style="display:flex;align-items:center;gap:8px"><h4 style="margin:0;flex:1">SUGGESTED SERVICES</h4>${btn}</div><p class="muted" style="margin:8px 0 0;font-size:13px">Let Gemini read this conversation and suggest what to offer, with a base-price quote and spiels.</p></div>`;
  const q=o.quote;
  return `<div class="box"><div style="display:flex;align-items:center;gap:8px"><h4 style="margin:0;flex:1">SUGGESTED SERVICES</h4>${btn}</div>
  ${o.fallback?'<p style="margin:8px 0 0;font-size:12px;background:#FFF4E0;color:#7A4B00;border-radius:8px;padding:6px 8px">⚙️ Automatic suggestion (Gemini was busy). Tap Suggest again later for Gemini\'s version.</p>':''}
  ${(o.services||[]).map(x=>`<div style="margin-top:10px"><b style="font-size:14px">${esc(x.name)}</b><div class="muted" style="font-size:12px">${esc(x.why)}</div></div>`).join('')}
  <div style="margin-top:12px;border-top:1px solid var(--line,#eee);padding-top:8px">${q.items.map(i=>`<div style="display:flex;justify-content:space-between;gap:8px;font-size:13px;padding:2px 0"><span>${esc(i.label)}</span><b>${i.price<0?'−':''}${peso(Math.abs(i.price))}</b></div>`).join('')}
  <div style="display:flex;justify-content:space-between;margin-top:6px"><b>Total</b><b style="color:#E4572E">${peso(q.total)}</b></div><div class="muted" style="font-size:12px">50% down ${peso(q.down)}${q.delivery?' · '+esc(q.delivery):''}</div>${o.quoteNote?`<div style="font-size:12px;margin-top:4px">📝 ${esc(o.quoteNote)}</div>`:''}
  <button class="gh sm" data-sugq="${esc(th.id)}" style="margin-top:8px">Copy quote</button></div>
  ${(o.spiels||[]).length?`<details style="margin-top:10px"><summary style="cursor:pointer;font-weight:600;font-size:13px">💬 Spiels for the CSR (${o.spiels.length})</summary>${o.spiels.map((x,i)=>`<div style="margin-top:8px"><div style="display:flex;align-items:center;gap:6px"><span class="chip" style="font-size:11px">${esc(x.when)}</span><span style="flex:1"></span><button class="gh sm" data-sugs="${esc(th.id)}:${i}">Copy</button></div><p style="margin:4px 0 0;font-size:13px;white-space:pre-wrap">${esc(x.say)}</p></div>`).join('')}</details>`:''}</div>`}
const convoText=th=>(th.messages||[]).map(m=>(m.from==='me'?'Torocrest: ':'Client: ')+m.text).join('\n').slice(-25000);
document.addEventListener('click',async e=>{if(!e.target.closest)return;
  const sg=e.target.closest('[data-sug]');
  if(sg){const th=threads.find(t=>t.id===sg.dataset.sug);if(!th||sugBusy)return;const text=convoText(th);if(!text.trim()){toast('No conversation yet to read');return}
    sugBusy=th.id;renderInbox();
    try{const{data,error}=await window.bwSupabase.functions.invoke('csr-brief',{body:{text,existing:{name:th.name,brief:th.brief||{},summary:th.summary||'',status:th.status}}});
      if(error||!data?.ok)throw new Error(data?.error||'failed');
      const fresh=threads.find(t=>t.id===th.id)||th;await save(fresh,{offer:data.offer,summary:fresh.summary||data.brief.summary,nextStep:data.brief.nextStep||fresh.nextStep||''});
      toast(data.fallback?'Gemini is busy, so the system made automatic suggestions':'Suggestions ready ✓')}
    catch(err){toast('Could not get suggestions. Try again.')}
    sugBusy=null;renderInbox();return}
  const sq=e.target.closest('[data-sugq]');if(sq){const th=threads.find(t=>t.id===sq.dataset.sugq),q=th?.offer?.quote;if(!q)return;
    copyText([`Quotation for ${th.name}`,...q.items.map(i=>`• ${i.label}: ${i.price<0?'-':''}${peso(Math.abs(i.price))}`),`Total: ${peso(q.total)}`,`50% down payment: ${peso(q.down)} · balance on completion`,q.delivery?`Delivery: ${q.delivery}`:'','Base prices. Final price is confirmed after a free 15-minute consultation.'].filter(Boolean).join('\n'));return}
  const ss=e.target.closest('[data-sugs]');if(ss){const[id,i]=ss.dataset.sugs.split(':'),th=threads.find(t=>t.id===id);const x=th?.offer?.spiels?.[+i];if(x)copyText(x.say)}});

/* ---------- sample works ---------- */
let works=[],wkSel=new Set(),wkEdit=null;
function copyText(t){const done=()=>toast('Copied ✓');try{if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(done,()=>fb());return}}catch(_){}fb();
  function fb(){const ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(_){toast('Copy failed')}ta.remove()}}
function renderWorks(){const L=$('wkList');if(!L)return;const rows=[...works].sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));
  $('wkCopyAll').textContent=wkSel.size?`Copy message (${wkSel.size} selected)`:'Copy message for client';
  L.innerHTML=rows.length?rows.map(w=>{let host='';try{host=new URL(w.url).host.replace(/^www\./,'')}catch(_){host=w.url}
    return `<article class="card" style="padding:16px;display:flex;flex-direction:column;gap:8px">
    <div style="display:flex;align-items:flex-start;gap:10px"><input type="checkbox" data-wksel="${esc(w.id)}" ${wkSel.has(w.id)?'checked':''} aria-label="Select ${esc(w.name)}" style="margin-top:4px;width:18px;height:18px;flex:none">
      <div style="flex:1;min-width:0"><b style="font-size:16px">${esc(w.name)}</b>${w.ind?`<div class="muted" style="font-size:12px;margin-top:2px">${esc(w.ind)}</div>`:''}</div>
      ${w.pkg?`<span class="tag t-quoted" style="flex:none">${esc(w.pkg)}</span>`:''}</div>
    ${w.desc?`<p style="margin:0;font-size:13px;line-height:1.5">${esc(w.desc)}</p>`:''}
    <a href="${esc(w.url)}" target="_blank" rel="noopener" style="font-size:13px;word-break:break-all">${esc(host)} ↗</a>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px"><button class="btn sm" data-wkcopy="${esc(w.id)}">Copy link</button><button class="gh sm" data-wkedit="${esc(w.id)}">Edit</button><button class="gh sm" data-wkdel="${esc(w.id)}" style="color:#d92d20">Delete</button></div></article>`}).join('')
    :'<p class="empty">No sample works yet. Tap + Add project to save your first one.</p>'}
function wkMessage(list){return 'Hi! 😊 Here are some websites we built at Torocrest Studio:\n\n'+list.map(w=>`• ${w.name}${w.ind?' ('+w.ind+')':''}${w.desc?' – '+w.desc:''}\n${w.url}`).join('\n\n')+'\n\nPremium websites from ₱999 · Free 15-min consultation. Which style do you like best?'}
function wkOpenForm(w){wkEdit=w?w.id:null;$('wkForm').style.display='';$('wkFormTitle').textContent=w?'Edit project':'Add project';
  $('wkName').value=w?.name||'';$('wkUrl').value=w?.url||'';$('wkInd').value=w?.ind||'';$('wkPkg').value=w?.pkg||'';$('wkDesc').value=w?.desc||'';$('wkName').focus()}
document.addEventListener('click',e=>{
  const t=e.target;if(!t.closest)return;
  if(t.id==='wkAddBtn'){wkOpenForm(null);return}
  if(t.id==='wkCancel'){$('wkForm').style.display='none';wkEdit=null;return}
  if(t.id==='wkCopyAll'){const list=works.filter(w=>!wkSel.size||wkSel.has(w.id));if(!list.length){toast('Add a project first');return}copyText(wkMessage(list));return}
  const c=t.closest('[data-wkcopy]');if(c){const w=works.find(x=>x.id===c.dataset.wkcopy);if(w)copyText(w.url);return}
  const ed=t.closest('[data-wkedit]');if(ed){const w=works.find(x=>x.id===ed.dataset.wkedit);if(w)wkOpenForm(w);return}
  const d=t.closest('[data-wkdel]');if(d){const w=works.find(x=>x.id===d.dataset.wkdel);if(!w||!confirm('Delete '+w.name+' from Sample Works?'))return;db.doc('works/'+w.id).delete().then(()=>{wkSel.delete(w.id);toast('Deleted')});return}
});
document.addEventListener('change',e=>{const id=e.target.dataset&&e.target.dataset.wksel;if(!id)return;e.target.checked?wkSel.add(id):wkSel.delete(id);$('wkCopyAll').textContent=wkSel.size?`Copy message (${wkSel.size} selected)`:'Copy message for client'});
document.addEventListener('submit',e=>{if(e.target.id!=='wkForm')return;e.preventDefault();if(!db)return;
  let url=$('wkUrl').value.trim();if(url&&!/^https?:\/\//i.test(url))url='https://'+url;
  const data={name:$('wkName').value.trim(),url,ind:$('wkInd').value.trim(),pkg:$('wkPkg').value.trim(),desc:$('wkDesc').value.trim()};
  if(!data.name||!data.url){toast('Name and link are required');return}
  const id=wkEdit||('w_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)),old=works.find(w=>w.id===id);
  db.doc('works/'+id).set({...(old||{}),...data,createdAt:old?.createdAt||Date.now(),updatedAt:Date.now()}).then(()=>{$('wkForm').style.display='none';wkEdit=null;toast('Project saved ✓')}).catch(()=>toast('Save failed'))});

/* ---------- facebook stories ---------- */
let stories=[],stImg=null,stThumb=null;
function fitCanvas(img,w,h,q){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#0B1020';x.fillRect(0,0,w,h);
  const r=img.width/img.height,R=w/h;
  // blurred cover background, then the whole image on top
  const cw=r>R?h*r:w,ch=r>R?h:w/r;x.filter='blur(28px) brightness(.55)';x.drawImage(img,(w-cw)/2,(h-ch)/2,cw,ch);x.filter='none';
  const fw=r>R?w:h*r,fh=r>R?w/r:h;x.drawImage(img,(w-fw)/2,(h-fh)/2,fw,fh);return c.toDataURL('image/jpeg',q)}
function stReady(){$('stPost').disabled=!stImg;$('stSched').disabled=!stImg}
document.addEventListener('change',e=>{if(e.target.id!=='stFile')return;const f=e.target.files&&e.target.files[0];if(!f)return;
  if(!/^image\/(jpeg|png)$/.test(f.type)){toast('Use a JPEG or PNG image');return}
  const u=URL.createObjectURL(f),img=new Image();img.onload=()=>{stImg=fitCanvas(img,1080,1920,.88);stThumb=fitCanvas(img,270,480,.7);URL.revokeObjectURL(u);
    $('stDrop').innerHTML=`<img src="${stThumb}" alt="Story preview" style="width:100%;height:100%;object-fit:cover;border-radius:12px">`;stReady()};img.onerror=()=>toast('Could not read that image');img.src=u});
async function storyCall(body){const sb=window.bwSupabase;if(!sb)throw new Error('Please sign in first.');const{data,error}=await sb.functions.invoke('fb-story',{body});if(error){let m=error.message;try{const j=await error.context.json();if(j&&j.error)m=j.error}catch(_){}throw new Error(m)}if(data&&data.error)throw new Error(data.error);return data}
document.addEventListener('click',async e=>{
  const b=e.target.closest('#stPost,#stSched,[data-stdel]');if(!b)return;
  if(b.dataset.stdel){if(!confirm('Remove this story from the list? (It does not delete a story that is already on Facebook.)'))return;db.doc('stories/'+b.dataset.stdel).delete().then(()=>toast('Removed'));return}
  if(!stImg)return;const sched=b.id==='stSched';let at=0;
  if(sched){const v=$('stAt').value;at=v?new Date(v).getTime():0;if(!at||at<Date.now()){toast('Pick a future date and time');return}}
  if(!sched&&!confirm('Post this story to the Torocrest Facebook page now?'))return;
  b.disabled=true;const t0=b.textContent;b.textContent=sched?'Scheduling…':'Posting…';
  try{await storyCall({action:sched?'schedule':'post',image:stImg,thumb:stThumb,at});toast(sched?'Story scheduled ✓':'Story posted to Facebook ✓');stImg=stThumb=null;$('stFile').value='';$('stDrop').textContent='Tap to choose an image'}
  catch(err){toast(err.message)}finally{b.textContent=t0;stReady()}});
function renderStories(){const L=$('stList');if(!L)return;const fmt=x=>new Date(x).toLocaleString('en-PH',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
  const rows=[...stories].sort((a,b)=>(b.at||0)-(a.at||0));
  const tag={scheduled:['Scheduled','t-quoted'],posting:['Posting…','t-brief'],posted:['Posted','t-won'],failed:['Failed','t-lost']};
  $('stCount').textContent=rows.filter(r=>r.status==='scheduled').length?rows.filter(r=>r.status==='scheduled').length+' scheduled':'';
  L.innerHTML=rows.length?rows.map(r=>{const [lab,cls]=tag[r.status]||[r.status,'t-new'];return `<div class="row" style="align-items:center">${r.thumb?`<img src="${esc(r.thumb)}" alt="" style="width:42px;height:74px;object-fit:cover;border-radius:8px;flex:none">`:''}<div class="t"><b style="font-weight:600">${r.status==='scheduled'?'Posts '+fmt(r.at):r.status==='posted'?'Posted '+fmt(r.postedAt||r.at):fmt(r.at)}</b><p>${r.error?esc(r.error):r.status==='posted'?'Live on Facebook for 24 hours':'Waiting for its time'}</p></div><span class="tag ${cls}">${lab}</span><button class="gh sm" data-stdel="${esc(r.id)}" title="Remove">✕</button></div>`}).join(''):'<p class="empty">No stories yet. Choose an image to start.</p>';
  const at=$('stAt');if(at&&!at.min){const d=new Date(Date.now()+10*60000);d.setSeconds(0,0);at.min=new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}}

/* ---------- new message alerts ---------- */
const seenClient={};let alertsReady=false;
function notifyNew(){
  const fresh=[];
  threads.forEach(t=>{const last=(t.messages||[]).filter(m=>m.from==='client').slice(-1)[0];if(!last)return;const at=last.at||0;
    if(alertsReady&&at>(seenClient[t.id]||0))fresh.push({t,last});seenClient[t.id]=Math.max(seenClient[t.id]||0,at)});
  if(!alertsReady){alertsReady=true;return}
  fresh.forEach(({t,last})=>{
    toast('New message from '+t.name);
    try{if('Notification' in window&&Notification.permission==='granted'){const n=new Notification('New message · '+t.name,{body:String(last.text||'').slice(0,120),icon:'favicon.svg',tag:t.id});n.onclick=()=>{window.focus();cur=t.id;$('work').classList.add('detail');go('inbox')}}}catch(_){}
    try{const a=new (window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.frequency.value=880;g.gain.value=.05;o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+.15)}catch(_){}
  });
}
function renderAlertBtn(){const b=$('alertBtn');if(!b)return;if(!('Notification' in window)){b.style.display='none';return}
  const p=Notification.permission;b.textContent=p==='granted'?'🔔 Alerts on':p==='denied'?'🔕 Alerts blocked':'🔔 Turn on alerts';b.disabled=p!=='default'}
document.addEventListener('click',e=>{if(e.target.id!=='alertBtn')return;try{Notification.requestPermission().then(()=>{renderAlertBtn();if(Notification.permission==='granted')toast('Alerts are on for this device')})}catch(_){}});

/* ---------- auto-reply mode ---------- */
let arMode=null;
const AR_NOTE={gemini:'Gemini bot answers new Messenger chats. Turn OFF Instant reply and FAQs in Meta Business Suite so clients don\'t get two replies.',meta:'Gemini bot is off. Turn ON your automations in Meta Business Suite (Instant reply, FAQs).',off:'No auto-replies. Turn off Meta Business Suite automations too if you want the team to answer everything.'};
function renderAR(){document.querySelectorAll('#arSeg [data-ar]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ar===arMode)));const m=$('arMeta');if(m)m.style.display=arMode&&arMode!=='gemini'?'':'none';const n=$('arNote');if(n)n.textContent=arMode?AR_NOTE[arMode]:''}
document.addEventListener('click',async e=>{const b=e.target.closest('#arSeg [data-ar]');if(!b||!db)return;const mode=b.dataset.ar;if(mode===arMode)return;const prev=arMode;arMode=mode;renderAR();
 try{await db.doc('settings/autoreply').set({mode,enabled:mode==='gemini',updatedAt:Date.now()});toast(mode==='gemini'?'Gemini bot is ON':mode==='meta'?'Gemini bot is OFF · turn on Meta automations':'Auto-reply is OFF')}catch(err){arMode=prev;renderAR();toast('Save failed')}});
function loadAR(){if(!db)return;db.doc('settings/autoreply').get().then(s=>{const d=s&&s.exists?s.data():null;arMode=d?(d.mode||(d.enabled===false?'off':'gemini')):'gemini';renderAR()}).catch(()=>{})}

/* ---------- write helpers ---------- */
async function save(th,patch){
  if(!db){toast('Can\'t save here');return}
  if(patch.status==='won'&&th.status!=='won')patch={...patch,wonAt:Date.now()};
  const doc={...th,...patch,updatedAt:patch.messages?Date.now():(th.updatedAt||Date.now())};delete doc.id;
  try{await db.doc('threads/'+th.id).set(doc)}catch(err){toast('Save failed. Try again.')}
}
function openNew(){$('nPage').innerHTML='<option value="">Manual (pasted)</option>'+pages.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('');$('fNew').reset();$('dNew').showModal()}
$('fNew').addEventListener('submit',async e=>{
  e.preventDefault();if(!db){toast('Can\'t save here');return}
  const id='t'+Date.now().toString(36),now=Date.now();
  const doc={name:$('nName').value.trim(),page:$('nPage').value,status:'brief',messages:[{from:'client',text:$('nMsg').value.trim(),at:now}],brief:{},updatedAt:now};
  try{await db.doc('threads/'+id).set(doc);$('dNew').close();cur=id;$('work').classList.add('detail');go('inbox');toast('Brief created')}catch(err){toast('Save failed. Try again.')}
});
function openEdit(){
  const th=threads.find(t=>t.id===cur);if(!th)return;const b=briefOf(th);
  $('eInd').innerHTML='<option value="">Auto</option>'+Object.keys(IND).map(k=>`<option value="${k}">${IND[k].n}</option>`).join('');
  $('eBiz').value=b.biz||'';$('eInd').value=(th.brief||{}).indOverride||'';$('eBudget').value=b.budget||'';$('eDeadline').value=b.deadline||'';$('eContact').value=b.contact||'';$('eLoc').value=b.loc||'';$('eNotes').value=b.notes||'';
  $('dEdit').showModal();
}
$('fEdit').addEventListener('submit',e=>{
  e.preventDefault();const th=threads.find(t=>t.id===cur);if(!th)return;
  const ind=$('eInd').value;
  save(th,{brief:{biz:$('eBiz').value.trim(),indOverride:ind,...(ind?{ind:[ind]}:{}),budget:$('eBudget').value.trim(),deadline:$('eDeadline').value.trim(),contact:$('eContact').value.trim(),loc:$('eLoc').value.trim(),notes:$('eNotes').value.trim()}});
  $('dEdit').close();toast('Brief saved');
});
function openPush(){
  const th=threads.find(t=>t.id===cur);if(!th)return;const b=briefOf(th);
  $('pushT').textContent=`Push ${th.name.split(' ')[0]}'s brief?`;
  $('pushBox').innerHTML=`<b>${esc([b.ind[0]&&IND[b.ind[0]].n,...b.sty.map(s=>STY[s].n)].filter(Boolean).join(' · ')||'No industry or style yet')}</b><br>${esc(b.feat.map(f=>FEAT[f].n).join(' · ')||'No features yet')}`;
  $('dPush').showModal();
}
$('pushGo').addEventListener('click',()=>{
  const th=threads.find(t=>t.id===cur);$('dPush').close();if(!th)return;
  const b=briefOf(th);pushed={id:th.id,name:th.name,ind:b.ind,sty:b.sty};
  $('brief').value=clientText(th);sel.clear();b.feat.forEach(f=>sel.add(f));
  if(['new','brief'].includes(th.status||'new'))save(th,{status:'inspo'});
  go('finder');search(false);
});

/* ---------- finder ---------- */
const COMMON=['order','menu','booking','gallery','pricing','location','payment','admin','multipage','quote','messenger','reviews','email','domain','beforeafter','rsvp'];
const sel=new Set();let showAll=false,lastQ=null,pushed=null;
function renderPicker(){
  const keys=showAll?[...COMMON,...Object.keys(FEAT).filter(k=>!COMMON.includes(k))]:COMMON;
  $('fp').innerHTML=keys.map(k=>`<button type="button" class="fchip" aria-pressed="${sel.has(k)}" data-f="${k}">${FEAT[k].n}</button>`).join('');
  $('fpMore').textContent=showAll?'Show less':'All features ('+Object.keys(FEAT).length+')';
  $('fpCount').textContent=sel.size?sel.size+' selected':'';
  $('fromBrief').innerHTML=pushed?`<span class="chip k">From brief</span><b>${esc(pushed.name)}</b><button class="linkb" data-open="${esc(pushed.id)}">Open brief</button>`:'';
}
function search(btn){
  const t=$('brief').value.trim();
  if(!t&&!sel.size){$('det').innerHTML='';lastQ=null;renderPicker();renderRes();return}
  if(btn)detect(t,FEAT).forEach(k=>sel.add(k));
  const ind=pushed&&!btn?pushed.ind:detect(t,IND),sty=pushed&&!btn?pushed.sty:detect(t,STY);
  lastQ={ind,sty,feat:[...sel]};
  $('det').innerHTML=[...ind.map(i=>`<span class="chip k">${IND[i].n}</span>`),...sty.map(s=>`<span class="chip" style="border-color:var(--ink)">${STY[s].n}</span>`)].join('');
  renderPicker();renderRes();
}
function renderRes(){
  const r=$('res');
  if(!loaded.sites){r.innerHTML='<p class="empty">Loading library…</p>';return}
  if(!lastQ){$('resT').textContent='Matches';r.innerHTML='<p class="empty">Paste a message or pick features, then press Find. Or push a brief from the Inbox.</p>';return}
  const out=matches(lastQ,12);
  $('resT').textContent=out.length?out.length+' matches':'Matches';
  r.innerHTML=out.length?out.map(({s,pct})=>`<div class="card site">${sw(s)}<div><h3><span class="pct">${pct}%</span>${esc(s.name)}</h3><div class="url">${esc(host(s.url))}</div></div><a class="btn sm" href="${esc(safeUrl(s.url))}" target="_blank" rel="noopener">Open ↗</a></div>`).join(''):'<p class="empty">No matches. Add details or pick other features.</p>';
}
$('go').addEventListener('click',()=>{pushed=null;search(true)});
$('brief').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){pushed=null;search(true)}});
$('fp').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;const k=b.dataset.f;sel.has(k)?sel.delete(k):sel.add(k);renderPicker();if(lastQ||sel.size)search(false)});
$('fpMore').addEventListener('click',()=>{showAll=!showAll;renderPicker()});
$('fpNone').addEventListener('click',()=>{sel.clear();if(lastQ)search(false);else renderPicker()});
$('fClear').addEventListener('click',()=>{sel.clear();pushed=null;$('brief').value='';search(false)});

/* ---------- briefs, quotes, projects ---------- */
function renderBriefs(){
  const list=[...threads].sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0));
  $('briefRows').innerHTML=list.length?list.map(t=>{const b=briefOf(t);return `<tr class="click" data-open="${esc(t.id)}"><td data-l="Client"><b style="font-weight:600">${esc(t.name)}</b><br><span class="muted" style="font-size:12px">${esc(b.biz||'')}</span></td><td data-l="Industry">${esc(b.ind.map(i=>IND[i]?.n||i).join(', ')||'—')}</td><td data-l="Style">${esc(b.sty.map(s=>STY[s].n).join(', ')||'—')}</td><td data-l="Budget">${esc(b.budget||'—')}</td><td data-l="Deadline">${esc(b.deadline||'—')}</td><td data-l="Status"><span class="tag t-${t.status||'new'}">${SN[t.status||'new']}</span></td></tr>`}).join(''):'<tr><td colspan="6" class="empty">No briefs yet.</td></tr>';
}
function renderQuotes(){
  $('quoteList').innerHTML=threads.length?[...threads].sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0)).map(t=>{const b=briefOf(t);return `<button class="row" data-open="${esc(t.id)}" style="width:100%;text-align:left"><div class="av" style="background:${colorOf(t.name)}">${esc(initials(t.name))}</div><div class="t"><b style="font-weight:600">${esc(t.name)}</b><p>${esc(quoteOf(b).tier.n)}</p></div><b style="font-family:'Plus Jakarta Sans',system-ui,sans-serif;font-size:18px">from ${peso(quoteOf(b).total)}</b></button>`}).join(''):'<p class="empty">No clients yet.</p>';
  if(document.activeElement?.closest?.('.prices'))return;
  const row=(grp,k,n,v,tag)=>`<label class="pr"><span>${esc(n)}${tag?` <span class="muted" style="font-size:11px">${tag}</span>`:''}</span><input type="number" min="0" step="100" data-g="${grp}" data-p="${k}" value="${+v||0}" aria-label="${esc(n)} price"></label>`;
  $('pTiers').innerHTML=TIERS.map(t=>row('tiers',t.id,t.n,prices.tiers[t.id])).join('');
  $('prices').innerHTML=Object.keys(DEF_ADDONS).filter(k=>DEF_ADDONS[k]>0||prices.addons[k]>0).map(k=>row('addons',k,FEAT[k]?.n||k,prices.addons[k],GUIDE_ADDONS.includes(k)?'':'estimate')).join('');
  $('pBrand').innerHTML=BRANDING.filter(x=>x.id).map(x=>row('branding',x.id,x.n,prices.branding[x.id])).join('');
}
$('savePrices').addEventListener('click',async()=>{
  const p={tiers:{...prices.tiers},addons:{...prices.addons},branding:{...prices.branding}};document.querySelectorAll('[data-g]').forEach(i=>p[i.dataset.g][i.dataset.p]=+i.value||0);
  if(!db){toast('Can\'t save here');return}
  try{await db.doc('settings/pricing2').set(p);prices=p;rerender();toast('Prices saved')}catch(err){toast('Save failed')}
});
function renderBoard(){
  $('board').innerHTML=STATUS.map(([k,l])=>{const items=threads.filter(t=>(t.status||'new')===k);return `<div class="lane"><h4>${l}<span class="muted">${items.length}</span></h4>${items.map(t=>{const b=briefOf(t);return `<div class="pc"><button data-open="${esc(t.id)}" style="text-align:left;width:100%"><b>${esc(t.name)}</b><small>${esc((b.ind[0]?IND[b.ind[0]].n:'—')+' · '+peso(quoteOf(b).total))}</small></button><select data-mv="${esc(t.id)}" aria-label="Move ${esc(t.name)}">${STATUS.map(([s,n])=>`<option value="${s}"${s===k?' selected':''}>${n}</option>`).join('')}</select></div>`}).join('')}</div>`}).join('');
}
$('board').addEventListener('change',e=>{const s=e.target.closest('[data-mv]');if(!s)return;const th=threads.find(t=>t.id===s.dataset.mv);if(th)save(th,{status:s.value})});

/* ---------- library ---------- */
let libN=60,editSite=null;
function renderLib(){
  const q=$('q').value.toLowerCase().trim();
  const l=sites.filter(s=>!q||[s.name,s.url,IND[s.industry]?.n,...(s.styles||[]).map(x=>STY[x]?.n),...(s.features||[]).map(x=>FEAT[x]?.n)].join(' ').toLowerCase().includes(q)).sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  $('libS').textContent=sites.length+' sites';
  $('libList').innerHTML=l.slice(0,libN).map(s=>`<div class="card site">${sw(s)}<div><h3>${esc(s.name)}</h3><div class="url">${esc(host(s.url))} · ${esc(IND[s.industry]?.n||'')}</div></div><button class="gh sm" data-es="${esc(s.id)}">Edit</button></div>`).join('')||'<p class="empty">No results.</p>';
  $('libMore').style.display=l.length>libN?'':'none';
}
$('q').addEventListener('input',()=>{libN=60;renderLib()});
$('libMore').addEventListener('click',()=>{libN+=60;renderLib()});
function opts(box,dict,name){box.innerHTML=Object.keys(dict).map(id=>`<label><input type="checkbox" name="${name}" value="${id}">${dict[id].n}</label>`).join('')}
$('sInd').innerHTML=Object.keys(IND).map(k=>`<option value="${k}">${IND[k].n}</option>`).join('');opts($('sSty'),STY,'sty');opts($('sFeat'),FEAT,'feat');
function openSite(s){editSite=s?s.id:null;$('sT').textContent=s?'Edit site':'Add site';$('sDel').style.display=s?'':'none';$('sName').value=s?.name||'';$('sUrl').value=s?.url||'';$('sInd').value=s?.industry||'food';
  document.querySelectorAll('[name=sty]').forEach(b=>b.checked=!!s?.styles?.includes(b.value));document.querySelectorAll('[name=feat]').forEach(b=>b.checked=!!s?.features?.includes(b.value));$('dSite').showModal()}
$('addSite').addEventListener('click',()=>openSite(null));
$('libList').addEventListener('click',e=>{const b=e.target.closest('[data-es]');if(b)openSite(sites.find(s=>s.id===b.dataset.es))});
$('fSite').addEventListener('submit',async e=>{
  e.preventDefault();if(!db){toast('Can\'t save here');return}
  let url=$('sUrl').value.trim();if(!/^https?:\/\//i.test(url))url='https://'+url;url=url.replace(/^http:/i,'https:');
  const old=sites.find(s=>s.id===editSite),id=editSite||('s'+Date.now().toString(36));
  const doc={name:$('sName').value.trim(),url,industry:$('sInd').value,styles:[...document.querySelectorAll('[name=sty]:checked')].map(b=>b.value),features:[...document.querySelectorAll('[name=feat]:checked')].map(b=>b.value),colors:old?.colors||['#ffffff','#111111','#ff5a36'],note:old?.note||''};
  try{await db.doc('sites/'+id).set(doc);$('dSite').close();toast(editSite?'Updated':'Added')}catch(err){toast('Save failed')}
});
$('sDel').addEventListener('click',async e=>{
  const b=e.currentTarget;if(b.dataset.c!=='1'){b.dataset.c='1';b.textContent='Sure?';setTimeout(()=>{b.dataset.c='';b.textContent='Delete'},3000);return}
  try{await db.doc('sites/'+editSite).delete();$('dSite').close();toast('Deleted')}catch(err){toast('Delete failed')}
});

/* ---------- pages ---------- */
function renderPages(){
  $('pageList').innerHTML=pages.length?pages.map(p=>`<div class="row"><div class="av" style="background:${hex(p.color)}">${esc(initials(p.name))}</div><div class="t"><b style="font-weight:600">${esc(p.name)}</b><p>${p.status==='connected'?'Connected':'Waiting for Meta app'} · ${threads.filter(t=>t.page===p.id).length} conversations</p></div><button class="gh sm" data-rmp="${esc(p.id)}">Remove</button></div>`).join(''):'<p class="empty">No Pages yet.</p>';
}
$('fPage').addEventListener('submit',async e=>{
  e.preventDefault();if(!db){toast('Can\'t save here');return}
  const name=$('pgName').value.trim(),id='p'+Date.now().toString(36);
  try{await db.doc('pages/'+id).set({name,color:colorOf(name),status:'pending',addedAt:Date.now()});$('dPage').close();$('fPage').reset();toast('Page added')}catch(err){toast('Save failed')}
});
$('pageList').addEventListener('click',async e=>{
  const b=e.target.closest('[data-rmp]');if(!b)return;
  if(b.dataset.c!=='1'){b.dataset.c='1';b.textContent='Sure?';setTimeout(()=>{if(b.isConnected){b.dataset.c='';b.textContent='Remove'}},3000);return}
  try{await db.doc('pages/'+b.dataset.rmp).delete();toast('Page removed')}catch(err){toast('Remove failed')}
});

/* ---------- render + data ---------- */
function renderView(){
  if(view==='dash')renderDash();else if(view==='inbox')renderInbox();else if(view==='briefs')renderBriefs();else if(view==='finder'){renderPicker();renderRes()}
  else if(view==='quotes')renderQuotes();else if(view==='projects')renderBoard();else if(view==='library')renderLib();else if(view==='pages')renderPages();else if(view==='stories')renderStories();else if(view==='works')renderWorks();else if(view==='scripts')renderScripts();
}
const rerender=()=>{renderNav();renderView()};
(async()=>{
  const timer=setTimeout(()=>{loaded.sites=loaded.threads=true;rerender()},10000);
  try{db=await window.claude?.use?.('db')}catch(e){db=null}
  if(!db){clearTimeout(timer);loaded.sites=loaded.threads=true;rerender();return}
  const done=()=>{if(loaded.sites&&loaded.threads)clearTimeout(timer)};
  db.collection('sites').onSnapshot(s=>{sites=s.docs.map(d=>({id:d.id,...d.data()}));loaded.sites=true;done();if(view!=='quotes')rerender();else renderNav()},()=>{loaded.sites=true;rerender()});
  db.collection('threads').onSnapshot(s=>{threads=s.docs.map(d=>({id:d.id,...d.data()}));notifyNew();loaded.threads=true;done();rerender()},()=>{loaded.threads=true;rerender()});
  db.collection('scripts').onSnapshot(s=>{scripts=s.docs.map(d=>({id:d.id,...d.data()}));if(view==='scripts')renderScripts()},()=>{});
  db.collection('works').onSnapshot(s=>{works=s.docs.map(d=>({id:d.id,...d.data()}));if(view==='works')renderWorks()},()=>{});
  db.collection('stories').onSnapshot(s=>{stories=s.docs.map(d=>({id:d.id,...d.data()}));if(view==='stories')renderStories()},()=>{});
  db.collection('pages').onSnapshot(s=>{pages=s.docs.map(d=>({id:d.id,...d.data()}));rerender()},()=>{});
  loadAR();renderAlertBtn();
  db.doc('settings/pricing2').get().then(s=>{if(s&&s.exists){const d=s.data();prices={tiers:{...DEF_PRICING.tiers,...d.tiers},addons:{...DEF_PRICING.addons,...d.addons},branding:{...DEF_PRICING.branding,...d.branding}};rerender()}}).catch(()=>{});
})();
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({brief:$('brief').value,sel:[...sel],view,cur}));
const boot=d=>{if(d&&d.brief)$('brief').value=d.brief;if(d&&d.sel)d.sel.forEach(k=>sel.add(k));if(d&&d.cur)cur=d.cur;go((d&&d.view)||location.hash.slice(1)||'dash')};
hot?.ready?hot.ready(boot):boot(hot?.data??{});
}
