const ADMIN_EMAIL="amacksin09@gmail.com";
const FB="https:"+"//www.gstatic."+"com/firebasejs/10.12.2/";
function addS(u,cb){let s=document.createElement('script');s.src=u;s.onload=cb;document.head.appendChild(s);}
addS(FB+"firebase-app-compat.js",()=>addS(FB+"firebase-auth-compat.js",()=>{
  firebase.initializeApp({apiKey:"AIzaSyAT2I1NnD5O_4JtDCVhoBxHla-FHfs85B4",authDomain:"protradeai-5d1b3."+"firebaseapp.com",projectId:"protradeai-5d1b3"});
  const auth=firebase.auth(),msg=document.getElementById('msg');
  msg.style.color="#00e676";msg.innerText="Connected! Login ya Register karein.";
  rBtn.onclick=()=>auth.createUserWithEmailAndPassword(em.value.trim(),pw.value.trim()).catch(e=>msg.innerText=e.message);
  lBtn.onclick=()=>auth.signInWithEmailAndPassword(em.value.trim(),pw.value.trim()).catch(e=>msg.innerText=e.message);
  outBtn.onclick=()=>auth.signOut();
  auth.onAuthStateChanged(u=>{
    if(u){
      authScreen.style.display='none';uMail.innerText=u.email;
      window.IS_ADMIN=(u.email.toLowerCase()===ADMIN_EMAIL);
      role.innerText=window.IS_ADMIN?"VIP ADMIN":"STUDENT";
      if(window.IS_ADMIN){role.classList.add('badge-vip');vipBox.style.display='block';}
      else if(vipBox)vipBox.remove();
      pInfo.innerHTML=`Email: <b>${u.email}</b><br>Plan: <b>${window.IS_ADMIN?'VIP Admin (Full Access)':'Student Plan'}</b>`;
      if(window.renderCourseAndPractice)window.renderCourseAndPractice();
    }else authScreen.style.display='flex';
  });
}));

const PAIRS=[
  {id:"EURUSD",n:"EUR/USD (Forex)",b:1.0845,d:5,p:91},{id:"GBPUSD",n:"GBP/USD (Forex)",b:1.2632,d:5,p:89},
  {id:"USDJPY",n:"USD/JPY (Forex)",b:154.42,d:3,p:88},{id:"AUDCAD",n:"AUD/CAD (OTC)",b:0.8941,d:5,p:92},
  {id:"EURGBP",n:"EUR/GBP (OTC)",b:0.8582,d:5,p:87},{id:"USDCHF",n:"USD/CHF (Forex)",b:0.8815,d:5,p:86},
  {id:"NZDUSD",n:"NZD/USD (OTC)",b:0.6042,d:5,p:90},{id:"USDCAD",n:"USD/CAD (Forex)",b:1.3891,d:5,p:88},
  {id:"EURJPY",n:"EUR/JPY (OTC)",b:167.45,d:3,p:91},{id:"GBPJPY",n:"GBP/JPY (Forex)",b:195.12,d:3,p:89},
  {id:"BTCUSDT",n:"BTC/USD (Crypto)",b:94500,d:2,p:93},{id:"ETHUSDT",n:"ETH/USD (Crypto)",b:3320,d:2,p:90},
  {id:"SOLUSDT",n:"SOL/USD (Crypto)",b:215.4,d:2,p:88},{id:"XRPUSDT",n:"XRP/USD (Crypto)",b:1.485,d:4,p:87},
  {id:"XAUUSD",n:"GOLD XAU/USD",b:2645.5,d:2,p:91},{id:"XAGUSD",n:"SILVER XAG/USD",b:31.45,d:3,p:86},
  {id:"UKOIL",n:"BRENT OIL",b:73.8,d:2,p:85},{id:"US30",n:"DOW JONES US30",b:43850,d:1,p:89},
  {id:"NAS100",n:"NASDAQ 100",b:20640,d:1,p:90},{id:"SPX500",n:"S&P 500",b:5920,d:1,p:88}
];
const TFS=[{s:5,l:"5s"},{s:10,l:"10s"},{s:15,l:"15s"},{s:30,l:"30s"},{s:60,l:"1m"},{s:120,l:"2m"},{s:180,l:"3m"},{s:300,l:"5m"},{s:900,l:"15m"},{s:1800,l:"30m"},{s:3600,l:"1h"}];
PAIRS.forEach((x,i)=>pair.innerHTML+=`<option value="${i}">${x.n} • ${x.p}%</option>`);
TFS.forEach(t=>{tf.innerHTML+=`<option value="${t.s}">${t.l}</option>`;dur.innerHTML+=`<option value="${t.s}" ${t.s===60?'selected':''}>${t.l}</option>`;});

let cp=PAIRS[0],tfS=5,sec=5,ind=true,bal=10000,loss=0,lock=0,cnds=[],trds=[],pends=[];
function initC(o){cnds=[];let p=o.b,st=p*0.0004;for(let i=0;i<42;i++){let c=p+(Math.random()-0.49)*st;cnds.push({o:p,h:Math.max(p,c)+Math.random()*st*0.5,l:Math.min(p,c)-Math.random()*st*0.5,c:c});p=c;}sec=tfS;lockSig();}
initC(cp);
pair.onchange=function(){cp=PAIRS[this.value];payU.innerText=`+${cp.p}% Payout`;payD.innerText=`+${cp.p}% Payout`;initC(cp);};
tf.onchange=function(){tfS=parseInt(this.value);sec=tfS;};
indBtn.onclick=function(){ind=!ind;this.innerText=ind?"Indicators: ON":"Indicators: OFF";this.classList.toggle('off',!ind);};
rstBtn.onclick=()=>{bal=10000;loss=0;lock=0;document.getElementById('bal').innerText="₹10000.00";rsk.innerText="₹200";alert("Balance Reset!");};

function lockSig(){
  if(cnds.length<22)return;
  let cl=cnds.slice(0,-1),k9=0.2,k21=2/22,e9=cl[0].c,e21=cl[0].c,g=0,ls=0;
  for(let i=1;i<cl.length;i++){e9=cl[i].c*k9+e9*(1-k9);e21=cl[i].c*k21+e21*(1-k21);}
  for(let i=cl.length-14;i<cl.length;i++){let d=cl[i].c-cl[i-1].c;if(d>=0)g+=d;else ls-=d;}
  let rsi=ls===0?100:Math.round(100-(100/(1+g/ls))),prv=cl.at(-1);
  if(e9>e21&&rsi>=50&&rsi<=72&&prv.c>prv.o){sigTxt.style.color="#00e676";sigTxt.innerText="🔥 NEXT CANDLE: CALL / UP ▲ (LOCKED)";sigConf.innerText="87% Match";}
  else if(e9<e21&&rsi<=50&&rsi>=28&&prv.c<prv.o){sigTxt.style.color="#ff5252";sigTxt.innerText="🔥 NEXT CANDLE: PUT / DOWN ▼ (LOCKED)";sigConf.innerText="86% Match";}
  else{sigTxt.style.color="#ffd54f";sigTxt.innerText="⏳ WAIT FOR CANDLE CLOSE";sigConf.innerText="Filtering Noise";}
}

function go(dir){
  if(Date.now()<lock)return alert("🛑 DISCIPLINE LOCK: 3 Loss ke baad 2 min rest!");
  let a=parseFloat(amt.value),d=parseInt(dur.value),pd=parseFloat(pend.value),mx=Math.max(10,Math.floor(bal*0.02));
  if(isNaN(a)||a<=0||a>bal)return alert("Sahi amount daalein!");
  if(a>mx&&!confirm(`Max safe 2% = ₹${mx}. Continue?`))return;
  bal-=a;document.getElementById('bal').innerText="₹"+bal.toFixed(2);rsk.innerText="₹"+Math.max(10,Math.floor(bal*0.02));
  if(!isNaN(pd)&&pd>0){pends.push({id:cp.id,n:cp.n,dir,a,tg:pd,d,pay:cp.p/100});pend.value='';}
  else trds.push({id:cp.id,n:cp.n,dir,a,en:cnds.at(-1).c,left:d,pay:cp.p/100,tm:new Date().toLocaleTimeString('en-IN',{hour12:false})});
}
upBtn.onclick=()=>go('UP');dnBtn.onclick=()=>go('DOWN');

setInterval(()=>{
  let now=new Date();clk.innerText=now.toLocaleTimeString('en-IN',{hour12:false});
  let l=cnds.at(-1);l.c+=(Math.random()-0.495)*(l.c*0.00025);
  if(l.c>l.h)l.h=l.c;if(l.c<l.l)l.l=l.c;
  if(--sec<=0){cnds.push({o:l.c,h:l.c,l:l.c,c:l.c});if(cnds.length>48)cnds.shift();sec=tfS;lockSig();}
  cTimer.innerText=`Candle: ${sec}s`;
  let k9=0.2,k21=2/22,e9=[cnds[0].c],e21=[cnds[0].c];
  for(let i=1;i<cnds.length;i++){e9.push(cnds[i].c*k9+e9[i-1]*(1-k9));e21.push(cnds[i].c*k21+e21[i-1]*(1-k21));}
  for(let i=pends.length-1;i>=0;i--){let po=pends[i];if(po.id===cp.id&&((po.dir==='UP'&&l.c<=po.tg)||(po.dir==='DOWN'&&l.c>=po.tg))){pends.splice(i,1);trds.push({id:po.id,n:po.n,dir:po.dir,a:po.a,en:l.c,left:po.d,pay:po.pay,tm:now.toLocaleTimeString('en-IN',{hour12:false})});}}
  actList.innerHTML='';
  for(let i=trds.length-1;i>=0;i--){
    let t=trds[i];t.left--;let w=(t.dir==='UP'&&l.c>t.en)||(t.dir==='DOWN'&&l.c<t.en);
    if(t.left<=0){
      trds.splice(i,1);if(hst.innerText==='No trades yet')hst.innerHTML='';
      if(w){let pr=t.a*t.pay;bal+=t.a+pr;loss=0;hst.insertAdjacentHTML('afterbegin',`<div class="tr-row"><span>✅ ${t.n} (${t.dir})</span><b style="color:#00e676">+₹${pr.toFixed(2)}</b></div>`);}
      else{loss++;hst.insertAdjacentHTML('afterbegin',`<div class="tr-row"><span>❌ ${t.n} (${t.dir})</span><b style="color:#ff5252">-₹${t.a}</b></div>`);if(loss>=3){lock=Date.now()+120000;loss=0;alert("3 Loss Cooldown!");}}
      document.getElementById('bal').innerText="₹"+bal.toFixed(2);rsk.innerText="₹"+Math.max(10,Math.floor(bal*0.02));
    }else actList.innerHTML+=`<div class="tr-row" style="border-left:3px solid ${t.dir==='UP'?'#00e676':'#ff5252'}"><span>${t.n} (${t.dir}) ₹${t.a}</span><b style="color:${w?'#00e676':'#ff5252'}">${w?'+₹'+(t.a*t.pay).toFixed(2):'-₹'+t.a} (${t.left}s)</b></div>`;
  }
  pends.forEach(po=>actList.innerHTML+=`<div class="tr-row"><span>⏳ PENDING: ${po.n}</span><b>@ ${po.tg}</b></div>`);
  if(!actList.innerHTML)actList.innerText="Koi active trade nahi hai.";
  cv.width=cv.parentElement.clientWidth;cv.height=cv.parentElement.clientHeight;
  let cx=cv.getContext('2d'),W=cv.width,H=cv.height,mn=Math.min(...cnds.map(x=>x.l)),mx=Math.max(...cnds.map(x=>x.h)),pd=(mx-mn)*0.15||0.0001;mn-=pd;mx+=pd;
  let sx=(W-64)/cnds.length,bw=Math.max(4,sx*0.65),toY=p=>H-((p-mn)/(mx-mn))*H;
  if(ind){
    cx.strokeStyle='#00e5ff';cx.beginPath();e9.forEach((v,i)=>{let x=i*sx+sx/2;i?cx.lineTo(x,toY(v)):cx.moveTo(x,toY(v));});cx.stroke();
    cx.strokeStyle='#ff9100';cx.beginPath();e21.forEach((v,i)=>{let x=i*sx+sx/2;i?cx.lineTo(x,toY(v)):cx.moveTo(x,toY(v));});cx.stroke();
  }
  cnds.forEach((c,i)=>{let x=i*sx+sx/2;cx.strokeStyle=cx.fillStyle=c.c>=c.o?'#00e676':'#ff5252';cx.beginPath();cx.moveTo(x,toY(c.h));cx.lineTo(x,toY(c.l));cx.stroke();cx.fillRect(x-bw/2,toY(Math.max(c.o,c.c)),bw,Math.max(2,Math.abs(toY(c.o)-toY(c.c))));});
  let cy=toY(l.c);cx.fillStyle='#2962ff';cx.fillRect(W-63,cy-10,63,20);cx.fillStyle='#fff';cx.font='bold 10px monospace';cx.fillText(l.c.toFixed(cp.d),W-60,cy+3);
  trds.forEach(t=>{if(t.id!==cp.id)return;let ey=toY(t.en);cx.strokeStyle=t.dir==='UP'?'#00e676':'#ff5252';cx.beginPath();cx.moveTo(0,ey);cx.lineTo(W-63,ey);cx.stroke();});
},1000);
