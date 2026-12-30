const ACTS=[
 {id:'zipline',name:'Rainforest zip-line',type:['adventure'],fam:true,area:'Merriton Landing',price:65,child:45,dur:'3 hours',ages:'8+',c:['#5aa469','#1f5130'],desc:'Glide over the canopy on six lines with trained guides. Helmets and harnesses provided.',bring:'Closed-toe shoes, water',hours:'8 a.m.–4 p.m. daily'},
 {id:'snorkel',name:'Yellow Leaf Bay snorkeling tour',type:['water'],fam:true,area:'Taniti City',price:45,child:30,dur:'2 hours',ages:'6+',c:['#5bc6d8','#0b6e7f'],desc:'Calm, shallow reef in the bay with a guide and all gear included. Great for first-timers.',bring:'Swimsuit, towel, reef-safe sunscreen',hours:'9 a.m. and 1 p.m. departures'},
 {id:'volcano',name:'Volcano hike and bus tour',type:['adventure','tours'],fam:false,area:'Island-wide',price:80,child:60,dur:'5 hours',ages:'12+',c:['#9b7b62','#4b3a2c'],desc:'A guided bus ride into the interior and a hike to a lookout over Taniti’s active volcano.',bring:'Hiking shoes, water, rain jacket',hours:'Departs 7 a.m. from Taniti City'},
 {id:'boat',name:'Island boat tour',type:['water','tours'],fam:true,area:'Island-wide',price:55,child:35,dur:'3 hours',ages:'All ages',c:['#7cc7d4','#226d8a'],desc:'Circle the island’s sandy and rocky coastline with stops for swimming.',bring:'Hat, sunscreen',hours:'10 a.m. daily'},
 {id:'beaches',name:'Taniti City beaches',type:['beach'],fam:true,area:'Taniti City',price:0,child:0,dur:'Any time',ages:'All ages',c:['#f3e7cf','#d2b77f'],desc:'White, sandy beaches circle Yellow Leaf Bay, a short walk from most hotels.',bring:'Everything for a beach day',hours:'Open daily'},
 {id:'fishing',name:'Chartered fishing trip',type:['water'],fam:false,area:'Taniti City',price:120,child:90,dur:'4 hours',ages:'10+',c:['#3f8fb0','#163e57'],desc:'Head out from the harbor with a local captain. Gear and bait included.',bring:'Sunscreen, snacks',hours:'6 a.m. and noon'},
 {id:'heli',name:'Helicopter island flight',type:['adventure','tours'],fam:true,area:'Island-wide',price:190,child:190,dur:'30 minutes',ages:'2+',c:['#8fb1c9','#2d4d66'],desc:'See the rainforest, beaches and volcano from the air.',bring:'Camera',hours:'Hourly 9 a.m.–5 p.m.'},
 {id:'museum',name:'Taniti History Museum',type:['culture','rainy'],fam:true,area:'Taniti City',price:12,child:6,dur:'1–2 hours',ages:'All ages',c:['#c8a979','#6d5634'],desc:'Learn about Taniti’s fishing and farming traditions and native architecture.',bring:'Nothing needed',hours:'10 a.m.–6 p.m.; closed national holidays'},
 {id:'bowling',name:'Bowling and arcade',type:['rainy'],fam:true,area:'Merriton Landing',price:15,child:12,dur:'1–3 hours',ages:'All ages',c:['#a785c9','#4c2e6d'],desc:'Indoor fun for rainy afternoons: bowling lanes and an arcade under one roof.',bring:'Socks',hours:'11 a.m.–11 p.m.'},
 {id:'movies',name:'Merriton Cinema',type:['rainy'],fam:true,area:'Merriton Landing',price:10,child:7,dur:'2 hours',ages:'All ages',c:['#6f7fa3','#2a3352'],desc:'First-run movies in the heart of Merriton Landing.',bring:'Nothing needed',hours:'Shows from 1 p.m.'},
 {id:'galleries',name:'Art gallery walk',type:['culture','rainy'],fam:true,area:'Merriton Landing',price:0,child:0,dur:'1–2 hours',ages:'All ages',c:['#d79a8b','#7a3d32'],desc:'A self-guided walk through several local galleries.',bring:'Comfortable shoes',hours:'10 a.m.–7 p.m.'},
 {id:'brewery',name:'Microbrewery and pub crawl',type:['nightlife'],fam:false,area:'Merriton Landing',price:35,child:null,dur:'3 hours',ages:'18+',c:['#d1a03f','#6b4b10'],desc:'Visit several pubs including Taniti’s microbrewery. Alcohol is not served midnight–9 a.m.',bring:'ID',hours:'Evenings'},
 {id:'dance',name:'Dance club night',type:['nightlife'],fam:false,area:'Merriton Landing',price:20,child:null,dur:'Evening',ages:'18+',c:['#c25b9b','#4f1a3d'],desc:'Taniti’s new dance club, with local and international DJs.',bring:'ID',hours:'9 p.m.–midnight'}
];
const STAYS=[
 {id:'resort',name:'Yellow Leaf Bay Resort',kind:'Resort',stars:'4-star',area:'Taniti City',price:310,c:['#6cc0cf','#0b5563'],desc:'The island’s four-star resort on the bay, with pools, a kids’ club and beach access.',fam:true},
 {id:'harbor',name:'Harborview Family Hotel',kind:'Hotel',stars:'Family-owned',area:'Taniti City',price:145,c:['#91c3a0','#2f6b3a'],desc:'A family-owned hotel two blocks from the beach, with connecting rooms and a free airport shuttle.',fam:true},
 {id:'merriton',name:'Merriton Landing Inn',kind:'Hotel',stars:'Family-owned',area:'Merriton Landing',price:125,c:['#b6a4d8','#4c2e6d'],desc:'Walk to restaurants, bowling and the cinema.',fam:true},
 {id:'bnb',name:'Palm House Bed & Breakfast',kind:'B&B',stars:'Bed & breakfast',area:'Taniti City',price:110,c:['#e6c79a','#8a5a1f'],desc:'Five quiet rooms and a home-cooked breakfast.',fam:false},
 {id:'beachhouse',name:'Sandy Point Beach House',kind:'Rental',stars:'Vacation rental',area:'Taniti City',price:260,c:['#f3e7cf','#c09a52'],desc:'A three-bedroom house on the sand that sleeps eight.',fam:true},
 {id:'hostel',name:'Taniti Backpackers Hostel',kind:'Hostel',stars:'Budget',area:'Taniti City',price:35,c:['#a9b8c0','#3b4b54'],desc:'Dorms and private rooms near the bus station.',fam:false}
];
const DINE=[
 ['The Reef Table','Local fish and rice','Taniti City'],['Mama Leila’s','Local fish and rice','Taniti City'],['Harbor Catch','Local fish and rice','Taniti City'],['Rice & Tide','Local fish and rice','Merriton Landing'],['Island Kitchen','Local fish and rice','Taniti City'],
 ['Bayside Burgers','American','Taniti City'],['The Landing Diner','American','Merriton Landing'],['Coconut Grill','American','Taniti City'],
 ['Lotus Garden','Pan-Asian','Merriton Landing'],['Wok & Wave','Pan-Asian','Taniti City']
];
let trip=[];try{trip=JSON.parse(localStorage.getItem('tanitiTrip')||'[]')}catch(e){}
function saveTrip(){try{localStorage.setItem('tanitiTrip',JSON.stringify(trip))}catch(e){}document.getElementById('tripCount').textContent=trip.length}
const $=s=>document.querySelector(s);
const app=$('#app');
const money=n=>n===0?'Free':'$'+n;
function ph(c,label){return `<div class="ph" style="--c1:${c[0]};--c2:${c[1]}" role="img" aria-label="Photo: ${label}">${label}</div>`}
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(t._t);t._t=setTimeout(()=>t.style.display='none',2600)}
function find(kind,id){return (kind==='stay'?STAYS:ACTS).find(x=>x.id===id)}
function inTrip(kind,id){return trip.some(t=>t.kind===kind&&t.id===id)}
function toggleSave(kind,id){
 const i=trip.findIndex(t=>t.kind===kind&&t.id===id);
 const it=find(kind,id);
 if(i>=0){trip.splice(i,1);toast(it.name+' removed from My Trip')}
 else{trip.push({kind,id,adults:2,children:kind==='stay'?2:2,date:'',nights:5});toast(it.name+' saved to My Trip')}
 saveTrip();render();
}
function crumbs(parts){return `<nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a>${parts.map(p=>' &rsaquo; '+(p[1]?`<a href="${p[1]}">${p[0]}</a>`:`<span aria-current="page">${p[0]}</span>`)).join('')}</nav>`}

const views={
 home(){
  return `
  <section class="hero" aria-label="Welcome"><div class="volcano" aria-hidden="true"></div>
   <div class="hero-text"><h1>Your island escape in the Pacific</h1>
    <p class="lead" style="margin-bottom:12px">White-sand beaches, rainforest adventures and an active volcano, all on one small, welcoming island.</p>
    <div class="acts"><a class="btn primary" href="#/explore">Plan your trip</a><a class="btn" href="#/stay">Find a place to stay</a></div></div>
  </section>
  <form class="search" onsubmit="event.preventDefault();location.hash='#/explore?q='+encodeURIComponent(this.q.value)">
   <div class="q"><label for="q">What do you want to do?</label><input id="q" name="q" placeholder="Try snorkeling, zip-line, volcano"></div>
   <div><label for="d1">Arriving</label><input id="d1" type="date"></div>
   <div><label for="g1">Guests</label><select id="g1"><option>2 adults</option><option selected>2 adults, 2 children</option><option>1 adult</option><option>Group (6+)</option></select></div>
   <div style="align-self:end"><button class="btn primary" style="width:100%">Search</button></div>
  </form>
  <div class="alert"><b>Planning around a holiday?</b> Many attractions and restaurants close on Taniti’s national holidays. <a href="#/know?open=holidays">Check the holiday calendar</a>.</div>
  <h2>Top things to do</h2>
  <div class="grid g4">
   <a class="tile" href="#/explore?type=beach">${ph(['#f3e7cf','#c09a52'],'Beaches')}<div class="t">Beaches<span>White sand around Yellow Leaf Bay</span></div></a>
   <a class="tile" href="#/explore?type=adventure">${ph(['#5aa469','#1f5130'],'Rainforest')}<div class="t">Rainforest<span>Zip-lining and hikes</span></div></a>
   <a class="tile" href="#/item/act/volcano">${ph(['#9b7b62','#4b3a2c'],'Volcano')}<div class="t">The volcano<span>Guided hikes and tours</span></div></a>
   <a class="tile" href="#/explore?type=rainy">${ph(['#a785c9','#4c2e6d'],'Rainy day')}<div class="t">Rainy-day fun<span>Bowling, arcade, museum</span></div></a>
  </div>
  <div class="info-strip">
   <a href="#/getting-around"><span class="ico">Bus</span><span><b>Getting around without a car</b><small>Buses run 5 a.m.–11 p.m. in Taniti City</small></span></a>
   <a href="#/stay"><span class="ico">Bed</span><span><b>Where to stay</b><small>Resort, hotels, B&amp;Bs and rentals</small></span></a>
   <a href="#/know"><span class="ico">?</span><span><b>Know before you go</b><small>Money, power, language, safety</small></span></a>
  </div>
  <h2>Arriving by cruise ship?</h2>
  <div class="box">The cruise ship docks in Yellow Leaf Bay one night a week. With a day in port, walk to the beaches, take the snorkeling tour, and eat at a harbor restaurant. <a href="#/explore?area=Taniti%20City">See things to do near the harbor</a>.</div>`;
 },
 explore(p){
  const types=[['fam','Family-friendly'],['adventure','Adventure'],['water','Water'],['beach','Beaches'],['tours','Tours'],['culture','Culture'],['rainy','Rainy day'],['nightlife','Nightlife (18+)']];
  const areas=['Taniti City','Merriton Landing','Island-wide'];
  let f=window._f;
  if(!f){f=window._f={types:new Set(),areas:new Set(),price:'any',sort:'popular',q:''};
   if(p.type){f.types.add(p.type)} if(p.area){f.areas.add(p.area)} if(p.q){f.q=p.q}}
  let list=ACTS.filter(a=>{
   for(const t of f.types){ if(t==='fam'){if(!a.fam)return false} else if(!a.type.includes(t))return false }
   if(f.areas.size&&!f.areas.has(a.area))return false;
   if(f.price==='free'&&a.price>0)return false; if(f.price==='50'&&a.price>50)return false; if(f.price==='100'&&a.price>100)return false;
   if(f.q){const q=f.q.toLowerCase();if(!(a.name+' '+a.desc+' '+a.type.join(' ')).toLowerCase().includes(q))return false}
   return true});
  if(f.sort==='low')list.sort((a,b)=>a.price-b.price); if(f.sort==='high')list.sort((a,b)=>b.price-a.price);
  const nf=f.types.size+f.areas.size+(f.price!=='any'?1:0)+(f.q?1:0);
  return `${crumbs([['Explore']])}
  <h1>Things to do</h1><p class="lead">Beaches, rainforest, the volcano and more. Filter by who’s coming, where you’re staying, and budget.</p>
  <div class="layout">
   <aside class="filters ${window._fo?'open':''}" id="filters" aria-label="Filters">
    <fieldset><legend>Type</legend>${types.map(t=>`<label class="chk"><input type="checkbox" data-ft="${t[0]}" ${f.types.has(t[0])?'checked':''}>${t[1]}</label>`).join('')}</fieldset>
    <fieldset><legend>Area</legend>${areas.map(a=>`<label class="chk"><input type="checkbox" data-fa="${a}" ${f.areas.has(a)?'checked':''}>${a}</label>`).join('')}</fieldset>
    <fieldset><legend>Price per adult</legend>${[['any','Any price'],['free','Free'],['50','Up to $50'],['100','Up to $100']].map(o=>`<label class="chk"><input type="radio" name="price" data-fp="${o[0]}" ${f.price===o[0]?'checked':''}>${o[1]}</label>`).join('')}</fieldset>
    <button class="linkbtn" id="clearF">Clear all filters</button>
   </aside>
   <section aria-label="Results">
    <div class="toolbar">
     <div><button class="btn small toggle-filters" id="tf" aria-expanded="${!!window._fo}" aria-controls="filters">Filters${nf?' ('+nf+')':''}</button>
     <span role="status" aria-live="polite"><b>${list.length}</b> ${list.length===1?'activity':'activities'}${f.q?` matching “${f.q}”`:''}</span></div>
     <label>Sort <select id="sort"><option value="popular" ${f.sort==='popular'?'selected':''}>Most popular</option><option value="low" ${f.sort==='low'?'selected':''}>Price: low to high</option><option value="high" ${f.sort==='high'?'selected':''}>Price: high to low</option></select></label>
    </div>
    <div class="list">${list.length?list.map(a=>`
     <article class="item">${ph(a.c,a.name)}
      <div><h3><a href="#/item/act/${a.id}">${a.name}</a></h3>
       <div class="tags">${a.fam?'<span class="tag fam">Family-friendly</span>':''}<span class="tag">${a.area}</span><span class="tag">${a.dur}</span><span class="tag">Ages ${a.ages}</span></div>
       <div class="meta">${a.desc}</div></div>
      <div class="acts"><div><span class="meta">${a.price?'From':''}</span> <span class="price">${money(a.price)}</span></div>
       <a class="btn primary small" href="#/item/act/${a.id}">${a.price?'Book':'Details'}</a>
       <button class="btn small ${inTrip('act',a.id)?'saved':''}" data-save="act:${a.id}" aria-pressed="${inTrip('act',a.id)}">${inTrip('act',a.id)?'♥ Saved':'♡ Save'}</button></div>
     </article>`).join(''):`<div class="empty"><b>No activities match these filters.</b><br><button class="linkbtn" onclick="document.getElementById('clearF').click()">Clear filters</button></div>`}</div>
   </section>
  </div>`;
 },
 stay(){
  return `${crumbs([['Stay']])}
  <h1>Where to stay</h1><p class="lead">Every hotel, B&amp;B and rental on Taniti is licensed and regularly inspected by the Tanitian government.</p>
  <div class="list">${STAYS.map(s=>`
   <article class="item">${ph(s.c,s.name)}
    <div><h3><a href="#/item/stay/${s.id}">${s.name}</a></h3>
     <div class="tags">${s.fam?'<span class="tag fam">Family-friendly</span>':''}<span class="tag">${s.stars}</span><span class="tag">${s.area}</span></div>
     <div class="meta">${s.desc}</div></div>
    <div class="acts"><div><span class="meta">From</span> <span class="price">$${s.price}</span><span class="meta">/night</span></div>
     <a class="btn primary small" href="#/item/stay/${s.id}">Book</a>
     <button class="btn small ${inTrip('stay',s.id)?'saved':''}" data-save="stay:${s.id}" aria-pressed="${inTrip('stay',s.id)}">${inTrip('stay',s.id)?'♥ Saved':'♡ Save'}</button></div>
   </article>`).join('')}</div>`;
 },
 item(p,kind,id){
  const isStay=kind==='stay';const it=find(isStay?'stay':'act',id);
  if(!it)return `<h1>Not found</h1><a href="#/">Back home</a>`;
  const st=window._b&&window._b.id===id?window._b:(window._b={id,adults:2,children:it.child===null?0:2,date:'',nights:5});
  const total=isStay?it.price*st.nights:(it.price*st.adults+(it.child||0)*st.children);
  const kidsOk=it.child!==null;
  document.body.classList.add('has-sticky');
  setTimeout(()=>{const sb=$('#stickyBook');sb.innerHTML=`<span><b>${money(total)}</b> <span class="meta">${isStay?st.nights+' nights':'total'}</span></span><a class="btn primary" href="#bookPanel" onclick="document.getElementById('bdate').focus()">Book now</a>`;sb.setAttribute('aria-hidden','false')});
  return `${crumbs(isStay?[['Stay','#/stay'],[it.name]]:[['Explore','#/explore'],[it.name]])}
  <div class="detail">
   <div>
    <h1>${it.name}</h1>
    <div class="tags">${it.fam?'<span class="tag fam">Family-friendly</span>':''}<span class="tag">${it.area}</span>${isStay?`<span class="tag">${it.stars}</span>`:`<span class="tag">${it.dur}</span>`}</div>
    <div class="gallery">${ph(it.c,'Main photo')}<div class="col">${ph([it.c[1],it.c[0]],'Photo 2')}${ph(it.c,'Photo 3')}</div></div>
    <p>${it.desc}</p>
    ${isStay?`<div class="facts"><div><b>Check-in</b>3 p.m.</div><div><b>Check-out</b>11 a.m.</div><div><b>Area</b>${it.area}</div><div><b>Inspected</b>Government licensed</div></div>`
    :`<div class="facts"><div><b>Duration</b>${it.dur}</div><div><b>Ages</b>${it.ages}</div><div><b>Hours</b>${it.hours}</div><div><b>What to bring</b>${it.bring}</div></div>`}
    <div class="alert">Closed on Taniti’s national holidays. <a href="#/know?open=holidays">Check dates</a> before you book.</div>
    <div class="box"><h3>How to get there</h3>
     <p class="meta" style="margin:4px 0 10px">${it.area==='Island-wide'?'Pickup from Taniti City hotels is included.':it.area==='Merriton Landing'?'Easy walk from Merriton Landing hotels; taxis from Taniti City.':'Walkable from Taniti City hotels; public bus 5 a.m.–11 p.m.'}</p>
     <a href="#/getting-around">See bus, taxi and bike options</a></div>
   </div>
   <aside class="book" id="bookPanel" aria-labelledby="bookH">
    <h2 id="bookH">${isStay?'Book your stay':'Book this activity'}</h2>
    <p class="meta" style="margin:0 0 12px">${isStay?'$'+it.price+' per night':(it.price?'$'+it.price+' adult'+(kidsOk?' · $'+it.child+' child':''):'Free, no booking needed')}</p>
    <div class="field"><label for="bdate">${isStay?'Check-in date':'Date'}</label><input id="bdate" type="date" value="${st.date}"></div>
    ${isStay?`<div class="stepper"><span>Nights</span><div><button data-step="nights:-1" aria-label="Fewer nights">−</button><output>${st.nights}</output><button data-step="nights:1" aria-label="More nights">+</button></div></div>`:''}
    <div class="stepper"><span>Adults</span><div><button data-step="adults:-1" aria-label="Fewer adults">−</button><output>${st.adults}</output><button data-step="adults:1" aria-label="More adults">+</button></div></div>
    ${kidsOk?`<div class="stepper"><span>Children</span><div><button data-step="children:-1" aria-label="Fewer children">−</button><output>${st.children}</output><button data-step="children:1" aria-label="More children">+</button></div></div>`:'<p class="meta">Adults 18+ only.</p>'}
    <div class="total"><span>Total</span><span>${money(total)}</span></div>
    <p class="err" id="berr" role="alert"></p>
    ${it.price||isStay?`<button class="btn primary" style="width:100%" id="bookNow" data-kind="${isStay?'stay':'act'}">Book now</button>`:''}
    <button class="btn" style="width:100%;margin-top:8px" data-save="${isStay?'stay':'act'}:${it.id}" aria-pressed="${inTrip(isStay?'stay':'act',it.id)}">${inTrip(isStay?'stay':'act',it.id)?'♥ Saved to My Trip':'♡ Save to My Trip'}</button>
    <p class="meta" style="font-size:13px;margin:10px 0 0">Free cancellation up to 48 hours before. Prices in U.S. dollars.</p>
   </aside>
  </div>`;
 },
 dine(){
  const groups=['Local fish and rice','American','Pan-Asian'];
  return `${crumbs([['Dine']])}<h1>Where to eat</h1><p class="lead">Taniti has 10 restaurants, two supermarkets, two smaller grocery stores, and a convenience store open 24 hours a day.</p>
  ${groups.map(g=>`<h2>${g}</h2><div class="grid g3">${DINE.filter(d=>d[1]===g).map(d=>`<div class="box" style="margin:0"><h3>${d[0]}</h3><div class="tags"><span class="tag">${d[1]}</span><span class="tag">${d[2]}</span></div><a href="#/dine" onclick="toast('Menu and reservations open on the restaurant page in the full site');return false">View menu &amp; reserve</a></div>`).join('')}</div>`).join('')}
  <h2>Groceries</h2><div class="box">2 supermarkets and 2 grocery stores in Taniti City, plus a 24-hour convenience store. Alcohol is not sold between midnight and 9 a.m.</div>`;
 },
 'getting-around'(){
  return `${crumbs([['Getting Around']])}<h1>Getting around Taniti</h1><p class="lead">You don’t need a car. Taniti City is flat and walkable, and Merriton Landing is easy to explore on foot.</p>
  <div class="map" role="img" aria-label="Simple island map showing Taniti City, Merriton Landing, the airport and the volcano"><span style="left:40%;top:62%">Taniti City</span><span style="left:47%;top:30%">Merriton Landing</span><span style="left:28%;top:50%">Airport</span><span style="left:50%;top:46%">Volcano</span><span style="left:60%;top:66%">Yellow Leaf Bay</span></div>
  <h2>Arriving</h2>
  <div class="grid g2"><div class="box" style="margin:0"><h3>By air</h3><p class="meta">Most visitors fly into Taniti’s airport, which serves small jets and propeller planes. Rental cars and taxis are available at the airport.</p></div>
  <div class="box" style="margin:0"><h3>By cruise ship</h3><p class="meta">A small cruise ship docks in Yellow Leaf Bay one night a week, a short walk from Taniti City.</p></div></div>
  <h2>On the island</h2>
  <div class="list">
   <div class="box" style="margin:0"><h3>Public bus</h3><p><b>Daily, 5 a.m. to 11 p.m.</b> in Taniti City. Private buses serve the rest of the island.</p></div>
   <div class="box" style="margin:0"><h3>Taxis</h3><p>Available throughout Taniti City.</p></div>
   <div class="box" style="margin:0"><h3>Rental cars</h3><p>From the rental agency near the airport. <a href="#/getting-around" onclick="toast('Opens the rental agency booking page in the full site');return false">Reserve a car</a></p></div>
   <div class="box" style="margin:0"><h3>Bikes</h3><p>Rent bikes and helmets from several vendors. <b>Helmets are required by law.</b></p></div>
  </div>`;
 },
 know(p){
  const o=p.open;
  const items=[
   ['money','Money and payments','Taniti uses the U.S. dollar. Many businesses also accept euros and yen, and most take major credit cards. Several banks exchange currency.'],
   ['power','Power outlets','Outlets are 120 volts, the same as in the United States. Visitors from the U.S. and Canada do not need an adapter.'],
   ['language','Language','Many younger Tanitians speak fluent English. Very little English is spoken in rural areas, especially by older residents, so a phrase list helps outside the city.'],
   ['safety','Safety and health','Violent crime is very rare, but pickpocketing is increasing as tourism grows, so keep valuables close. There is one hospital, with many multilingual staff, and several clinics.'],
   ['alcohol','Alcohol rules','The drinking age is 18. Alcohol is not served or sold between midnight and 9:00 a.m.'],
   ['holidays','Holiday calendar','Taniti has many national holidays, and many attractions and restaurants close on them. Holiday dates for the coming year will be published here by the Tourism Office. Check before booking.']];
  return `${crumbs([['Know Before You Go']])}<h1>Know before you go</h1><p class="lead">The practical details travelers ask about most.</p>
  ${items.map(i=>`<details id="k-${i[0]}" ${o===i[0]?'open':''}><summary>${i[1]}</summary><div class="in">${i[2]}</div></details>`).join('')}`;
 },
 trip(){
  if(!trip.length)return `${crumbs([['My Trip']])}<h1>My Trip</h1><div class="empty"><b>Your trip is empty.</b><p>Save activities and places to stay, then book them together.</p><a class="btn primary" href="#/explore">Find things to do</a> <a class="btn" href="#/stay">Find a place to stay</a></div>`;
  const rows=trip.map((t,i)=>{const it=find(t.kind,t.id);const sub=t.kind==='stay'?it.price*t.nights:(it.price*t.adults+(it.child||0)*t.children);t._sub=sub;return `<tr><td><a href="#/item/${t.kind}/${t.id}"><b>${it.name}</b></a><br><span class="meta">${t.kind==='stay'?'Stay':'Activity'} · ${it.area}</span></td><td>${t.kind==='stay'?t.nights+' nights, ':''}${t.adults} adults${t.children?', '+t.children+' children':''}${t.date?'<br>'+t.date:'<br><span class="meta">Date to choose</span>'}</td><td><b>${money(sub)}</b></td><td><a class="linkbtn" href="#/item/${t.kind}/${t.id}">Edit</a><button class="linkbtn" data-remove="${i}">Remove</button></td></tr>`}).join('');
  const tot=trip.reduce((s,t)=>s+t._sub,0);
  return `${crumbs([['My Trip']])}<h1>My Trip</h1>
  <ol class="steps" aria-label="Booking progress"><li class="on" aria-current="step">1. Trip</li><li>2. Details</li><li>3. Payment</li><li>4. Confirmed</li></ol>
  <table class="trip"><thead><tr><th>Item</th><th>Guests and dates</th><th>Price</th><th><span style="position:absolute;left:-999px">Actions</span></th></tr></thead><tbody>${rows}</tbody></table>
  <div class="total" style="max-width:420px;margin-left:auto"><span>Trip total</span><span>${money(tot)}</span></div>
  <div class="row" style="justify-content:flex-end"><a class="btn" href="#/explore">Add more</a><a class="btn primary" href="#/checkout/2">Continue to details</a></div>`;
 },
 checkout(p,step){
  step=+step||2;
  const st=['1. Trip','2. Details','3. Payment','4. Confirmed'];
  const bar=`<ol class="steps" aria-label="Booking progress">${st.map((s,i)=>`<li class="${i+1<step?'done':i+1===step?'on':''}" ${i+1===step?'aria-current="step"':''}>${s}</li>`).join('')}</ol>`;
  const c=window._c||(window._c={});
  if(step===2)return `${crumbs([['My Trip','#/trip'],['Details']])}<h1>Your details</h1>${bar}
   <form id="f2" class="box" novalidate>
    <div class="row"><div class="field"><label for="nm">Full name</label><input id="nm" autocomplete="name" value="${c.nm||''}" required></div>
    <div class="field"><label for="em">Email</label><input id="em" type="email" autocomplete="email" value="${c.em||''}" required></div></div>
    <div class="row"><div class="field"><label for="phn">Phone</label><input id="phn" type="tel" autocomplete="tel" value="${c.phn||''}"></div>
    <div class="field"><label for="ht">Where you’re staying (optional)</label><input id="ht" value="${c.ht||''}" placeholder="Helps with tour pickups"></div></div>
    <p class="err" id="e2" role="alert"></p>
    <div class="row" style="justify-content:space-between"><a class="btn" href="#/trip">Back</a><button class="btn primary">Continue to payment</button></div>
   </form>`;
  if(step===3)return `${crumbs([['My Trip','#/trip'],['Payment']])}<h1>Payment</h1>${bar}
   <form id="f3" class="box" novalidate>
    <p class="meta">Prototype only: enter any numbers. Prices are charged in U.S. dollars.</p>
    <div class="field"><label for="cc">Card number</label><input id="cc" inputmode="numeric" autocomplete="cc-number" placeholder="1234 5678 9012 3456"></div>
    <div class="row"><div class="field"><label for="ex">Expiry (MM/YY)</label><input id="ex" placeholder="08/27"></div><div class="field"><label for="cv">Security code</label><input id="cv" inputmode="numeric"></div></div>
    <p class="err" id="e3" role="alert"></p>
    <div class="row" style="justify-content:space-between"><a class="btn" href="#/checkout/2">Back</a><button class="btn primary">Confirm booking</button></div>
   </form>`;
  const conf=c.conf||'TAN-'+Math.floor(100000+Math.random()*899999);c.conf=conf;
  return `${crumbs([['Booking confirmed']])}${bar}<section class="confirm" aria-labelledby="ch"><div class="check" aria-hidden="true">✓</div>
   <h1 id="ch">Booking confirmed</h1><p>Confirmation number <b>${conf}</b>. A copy has been sent to <b>${c.em||'your email'}</b>.</p>
   <ul>${(c.items||[]).map(x=>`<li>${x}</li>`).join('')}</ul>
   <p class="meta">Tip: many attractions close on national holidays. <a href="#/know?open=holidays">Check the calendar</a>.</p>
   <div class="row"><a class="btn primary" href="#/explore">Add another activity</a><a class="btn" href="#/stay">Find a place to stay</a><a class="btn" href="#/getting-around">Plan getting around</a></div></section>`;
 }
};

function parse(){
 const h=location.hash.replace(/^#\/?/,'');const [path,qs]=h.split('?');const parts=path.split('/').filter(Boolean);
 const p={};(qs||'').split('&').filter(Boolean).forEach(kv=>{const [k,v]=kv.split('=');p[k]=decodeURIComponent(v||'')});
 return {parts,p};
}
let lastRoute='';
function render(){
 const {parts,p}=parse();const name=parts[0]||'home';
 document.body.classList.remove('has-sticky');const sb=$('#stickyBook');sb.innerHTML='';sb.setAttribute('aria-hidden','true');
 const v=views[name]||views.home;
 app.innerHTML=v(p,parts[1],parts[2]);
 const sec=name==='item'?(parts[1]==='stay'?'stay':'explore'):name==='checkout'?'trip':name;
 document.querySelectorAll('nav.main a').forEach(a=>a.dataset.sec===sec?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const titles={home:'Visit Taniti',explore:'Things to do',stay:'Where to stay',dine:'Where to eat','getting-around':'Getting around',know:'Know before you go',trip:'My Trip',checkout:'Checkout',item:'Details'};
 document.title=(titles[name]||'Visit Taniti')+' — Visit Taniti';
 const route=location.hash;
 if(route!==lastRoute){window.scrollTo(0,0);if(lastRoute)app.focus({preventScroll:true});lastRoute=route;
  if(p.open){const d=document.getElementById('k-'+p.open);if(d)setTimeout(()=>d.scrollIntoView({block:'center'}),50)}}
 $('#mainNav').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false');
 wire(name,parts);
}
function wire(name,parts){
 document.querySelectorAll('[data-save]').forEach(b=>b.onclick=e=>{e.preventDefault();const [k,id]=b.dataset.save.split(':');toggleSave(k,id)});
 if(name==='explore'){
  const f=window._f;
  document.querySelectorAll('[data-ft]').forEach(c=>c.onchange=()=>{c.checked?f.types.add(c.dataset.ft):f.types.delete(c.dataset.ft);reExplore()});
  document.querySelectorAll('[data-fa]').forEach(c=>c.onchange=()=>{c.checked?f.areas.add(c.dataset.fa):f.areas.delete(c.dataset.fa);reExplore()});
  document.querySelectorAll('[data-fp]').forEach(c=>c.onchange=()=>{f.price=c.dataset.fp;reExplore()});
  $('#sort').onchange=e=>{f.sort=e.target.value;reExplore()};
  $('#clearF').onclick=()=>{f.types.clear();f.areas.clear();f.price='any';f.q='';reExplore()};
  $('#tf').onclick=()=>{window._fo=!window._fo;render()};
 }
 if(name==='item'){
  const st=window._b;const isStay=parts[1]==='stay';const it=find(isStay?'stay':'act',parts[2]);
  document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{const [k,d]=b.dataset.step.split(':');const min=k==='adults'||k==='nights'?1:0;st[k]=Math.max(min,Math.min(k==='nights'?21:12,st[k]+ +d));render()});
  $('#bdate').onchange=e=>{st.date=e.target.value;$('#berr').textContent=''};
  const bn=$('#bookNow');if(bn)bn.onclick=()=>{
   if(!st.date){$('#berr').textContent='Please choose a '+(isStay?'check-in date':'date')+' first.';$('#bdate').focus();return}
   const kind=isStay?'stay':'act';const i=trip.findIndex(t=>t.kind===kind&&t.id===it.id);
   const entry={kind,id:it.id,adults:st.adults,children:st.children,date:st.date,nights:st.nights};
   if(i>=0)trip[i]=entry;else trip.push(entry);saveTrip();location.hash='#/trip';};
 }
 if(name==='trip')document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{const t=trip[+b.dataset.remove];const it=find(t.kind,t.id);trip.splice(+b.dataset.remove,1);saveTrip();toast(it.name+' removed');render()});
 if(name==='checkout'){
  const c=window._c;
  const f2=$('#f2');if(f2)f2.onsubmit=e=>{e.preventDefault();c.nm=$('#nm').value.trim();c.em=$('#em').value.trim();c.phn=$('#phn').value;c.ht=$('#ht').value;
   if(!c.nm||!/^\S+@\S+\.\S+$/.test(c.em)){$('#e2').textContent='Please enter your name and a valid email address.';(!c.nm?$('#nm'):$('#em')).focus();return}
   location.hash='#/checkout/3'};
  const f3=$('#f3');if(f3)f3.onsubmit=e=>{e.preventDefault();
   if($('#cc').value.replace(/\D/g,'').length<12||!$('#ex').value||!$('#cv').value){$('#e3').textContent='Please complete all card fields.';$('#cc').focus();return}
   c.items=trip.map(t=>{const it=find(t.kind,t.id);return it.name+(t.date?' — '+t.date:'')});c.conf=null;trip=[];saveTrip();location.hash='#/checkout/4'};
 }
}
function reExplore(){const y=window.scrollY;render();window.scrollTo(0,y)}
$('#menuBtn').onclick=()=>{const n=$('#mainNav');const o=n.classList.toggle('open');$('#menuBtn').setAttribute('aria-expanded',o)};
window.addEventListener('hashchange',()=>{if(!location.hash.startsWith('#/item'))window._b=null;if(location.hash.startsWith('#/explore')&&location.hash.includes('?'))window._f=null;render()});
saveTrip();render();
