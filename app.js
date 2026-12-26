const ADMIN_EMAIL = "amacksin09@gmail.com";
const msgEl = document.getElementById('authMsg');
if (msgEl) { msgEl.style.color = "#ffd54f"; msgEl.innerText = "Engine Ready! Connecting..."; }

// Load Firebase Compat SDK (Zero Module/CORS Issues)
function loadScript(src, cb) {
  const s = document.createElement('script');
  s.src = src;
  s.onload = cb;
  document.head.appendChild(s);
}

const FB_BASE = "https:" + "//www.gstatic." + "com/firebasejs/10.12.2/";
loadScript(FB_BASE + "firebase-app-compat.js", () => {
  loadScript(FB_BASE + "firebase-auth-compat.js", () => {
    const firebaseConfig = {
      apiKey: "AIzaSyAT2I1Mn050_4JtDCVhoBxHLa-FHfs85B4",
      authDomain: "protradeai-5d1b3." + "firebaseapp.com",
      projectId: "protradeai-5d1b3",
      storageBucket: "protradeai-5d1b3." + "firebasestorage.app",
      messagingSenderId: "483271653594",
      appId: "1:483271653594:web:9ebbf919123eef6b8de3"
    };
    firebase.initializeApp(firebaseConfig);
    const auth = firebase.auth();
    if (msgEl) { msgEl.style.color = "#00e676"; msgEl.innerText = "Connected! Register ya Login karein."; }

    document.getElementById('btnRegister').onclick = () => {
      const em = document.getElementById('authEmail').value.trim();
      const pw = document.getElementById('authPass').value.trim();
      if (!em || pw.length < 6) { msgEl.style.color = "#ff5252"; msgEl.innerText = "Valid Email aur 6+ digit Password daalein!"; return; }
      msgEl.innerText = "Creating account...";
      auth.createUserWithEmailAndPassword(em, pw).catch(e => { msgEl.style.color = "#ff5252"; msgEl.innerText = e.message; });
    };

    document.getElementById('btnLogin').onclick = () => {
      const em = document.getElementById('authEmail').value.trim();
      const pw = document.getElementById('authPass').value.trim();
      if (!em || !pw) { msgEl.style.color = "#ff5252"; msgEl.innerText = "Email aur Password daalein!"; return; }
      msgEl.innerText = "Logging in...";
      auth.signInWithEmailAndPassword(em, pw).catch(e => { msgEl.style.color = "#ff5252"; msgEl.innerText = e.message; });
    };

    const outBtn = document.getElementById('btnLogout');
    if (outBtn) outBtn.onclick = () => auth.signOut();

    auth.onAuthStateChanged(user => {
      if (user) {
        document.getElementById('authScreen').style.display = 'none';
        const em = user.email.toLowerCase();
        window.IS_ADMIN = (em === ADMIN_EMAIL.toLowerCase());
        document.getElementById('userEmailTxt').innerText = em;
        const pEm = document.getElementById('profEmail');
        if (pEm) pEm.innerText = em;
        const badge = document.getElementById('roleBadge');
        const vipBox = document.getElementById('vipStrategyBox');
        const pRole = document.getElementById('profRole');
        if (window.IS_ADMIN) {
          badge.innerText = "VIP ADMIN"; badge.classList.add('badge-vip');
          if (vipBox) vipBox.style.display = 'block';
          if (pRole) pRole.innerText = "Lifetime VIP Admin (Full Access)";
        } else {
          badge.innerText = "STUDENT"; badge.classList.remove('badge-vip');
          if (vipBox) vipBox.remove();
          if (pRole) pRole.innerText = "Free Student Plan";
        }
        renderCourse();
      } else {
        document.getElementById('authScreen').style.display = 'flex';
      }
    });
  });
});

// Course & Quiz
const COURSES = new Array(
  { id: 1, free: true, title: "Ch 1: Candlestick Psychology", desc: "Hammer candle support par buyers ki taqat dikhati hai aur Shooting Star resistance par sellers ki.", q: "Support par Hammer banne par agla move kya hota hai?", opts: new Array("UP (Buyers Strong)", "DOWN (Sellers Strong)"), ans: 0 },
  { id: 2, free: true, title: "Ch 2: Pro Mindset & 2% Risk Rule", desc: "Ek trade me capital ka sirf 2% lagayein aur lagatar 3 loss ke baad trading rok dein.", q: "₹10,000 par max safe trade kitna hai?", opts: new Array("₹2,000", "₹200 (2%)"), ans: 1 },
  { id: 3, free: false, title: "Ch 3: Support & Resistance Breakout", desc: "Level tutne ke baad candle close hone ka wait karein taaki fake breakout se bachein.", q: "Resistance par price aksar kya karta hai?", opts: new Array("Reject hokar neeche aata hai", "Double ho jata hai"), ans: 0 },
  { id: 4, free: false, title: "Ch 4: 3-Confirmation VIP Strategy", desc: "EMA Trend + RSI Momentum + Candle Direction teeno milne par hi trade lein.", q: "Best trade ke liye kitne confirmation chahiye?", opts: new Array("1", "3 Confirmations"), ans: 1 }
);
let doneCh = JSON.parse(localStorage.getItem('pt_done') || '[]');
let isSub = localStorage.getItem('pt_sub') === 'true';

function renderCourse() {
  const cBox = document.getElementById('courseContainer');
  const qBox = document.getElementById('quizContainer');
  if (!cBox || !qBox) return;
  cBox.innerHTML = ''; qBox.innerHTML = '';
  const full = window.IS_ADMIN || isSub;
  COURSES.forEach(ch => {
    const done = doneCh.includes(ch.id);
    const d = document.createElement('div');
    d.className = (ch.free || full) ? 'course-card' : 'locked-box';
    const h = document.createElement('h3');
    h.innerText = (ch.free || full) ? ch.title : ('LOCKED: ' + ch.title);
    const p = document.createElement('p');
    p.innerText = (ch.free || full) ? ch.desc : 'Pro Membership se unlock karein.';
    const b = document.createElement('button');
    b.type = 'button';
    if (ch.free || full) {
      b.className = done ? 'done-btn completed' : 'done-btn';
      b.innerText = done ? 'Completed' : 'Mark Complete';
      b.onclick = () => { if (!doneCh.includes(ch.id)) { doneCh.push(ch.id); localStorage.setItem('pt_done', JSON.stringify(doneCh)); renderCourse(); } };
    } else {
      b.className = 'sub-btn'; b.innerText = 'Unlock Pro (₹499/mo)';
      b.onclick = () => { if (confirm('Unlock Pro Course?')) { isSub = true; localStorage.setItem('pt_sub', 'true'); renderCourse(); } };
    }
    d.appendChild(h); d.appendChild(p); d.appendChild(b); cBox.appendChild(d);

    if (done) {
      const qd = document.createElement('div'); qd.className = 'course-card';
      const qh = document.createElement('h3'); qh.innerText = 'Test: ' + ch.title;
      const qp = document.createElement('p'); qp.innerText = ch.q;
      qd.appendChild(qh); qd.appendChild(qp);
      ch.opts.forEach((op, idx) => {
        const ob = document.createElement('button'); ob.type = 'button'; ob.className = 'quiz-opt'; ob.innerText = op;
        ob.onclick = () => { ob.style.background = (idx === ch.ans) ? '#00b050' : '#ff3b30'; };
        qd.appendChild(ob);
      });
      qBox.appendChild(qd);
    }
  });
  const prEl = document.getElementById('profProg');
  if (prEl) prEl.innerText = doneCh.length + ' / ' + COURSES.length + ' Chapters';
}

// Tabs
document.querySelectorAll('.nav-item').forEach(btn => {
  btn.onclick = function() {
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    this.classList.add('active');
    document.getElementById(this.getAttribute('data-tab')).classList.add('active');
  };
});

// Live Chart & Trading Engine
let bal = 10000, showInd = true, tf = 5, secLeft = 5, losses = 0, lockUntil = 0;
let candles = new Array(), activeTrades = new Array(), pendingOrders = new Array();
let pair = 'EURUSD', dec = 5, payRate = 0.88;

function initCandles(base) {
  candles = new Array(); let p = base, step = p * 0.00035;
  for (let i = 0; i < 40; i++) {
    let o = p, c = o + (Math.random() - 0.49) * step;
    candles.push({ o: o, h: Math.max(o, c) + Math.random() * step * 0.5, l: Math.min(o, c) - Math.random() * step * 0.5, c: c });
    p = c;
  }
  secLeft = tf;
}
initCandles(1.08450);

document.getElementById('pairSel').onchange = function() {
  const opt = this.options.item(this.selectedIndex);
  pair = this.value; dec = parseInt(opt.getAttribute('data-dec'));
  const pay = parseInt(opt.getAttribute('data-pay')); payRate = pay / 100;
  document.getElementById('payUp').innerText = 'Payout +' + pay + '%';
  document.getElementById('payDn').innerText = 'Payout +' + pay + '%';
  initCandles(parseFloat(opt.getAttribute('data-base')));
};
document.getElementById('indToggle').onclick = function() { showInd = !showInd; this.innerText = showInd ? 'Indicators: ON' : 'Indicators: OFF'; };
document.querySelectorAll('.tf-btn').forEach(b => {
  b.onclick = function() {
    document.querySelectorAll('.tf-btn').forEach(x => x.classList.remove('active'));
    this.classList.add('active'); tf = parseInt(this.getAttribute('data-sec')); secLeft = tf;
  };
});
const rstBtn = document.getElementById('btnResetDemo');
if (rstBtn) rstBtn.onclick = () => { bal = 10000; losses = 0; lockUntil = 0; document.getElementById('balTxt').innerText = '₹10000.00'; alert('Balance Reset!'); };

function placeOrder(dir) {
  if (Date.now() < lockUntil) { alert('DISCIPLINE LOCK: 3 Loss ke baad 2 min rest!'); return; }
  const amt = parseFloat(document.getElementById('amtInp').value);
  const dur = parseInt(document.getElementById('durSel').value);
  const pend = parseFloat(document.getElementById('pendInp').value);
  const maxSafe = Math.max(10, Math.floor(bal * 0.02));
  if (isNaN(amt) || amt <= 0 || amt > bal) { alert('Sahi amount daalein!'); return; }
  if (amt > maxSafe && !confirm('Max 2% safe trade = ₹' + maxSafe + '. Continue?')) return;
  bal -= amt;
  document.getElementById('balTxt').innerText = '₹' + bal.toFixed(2);
  document.getElementById('riskRuleTxt').innerText = 'Max 2%: ₹' + Math.max(10, Math.floor(bal * 0.02));
  if (!isNaN(pend) && pend > 0) {
    pendingOrders.push({ pair: pair, dir: dir, amt: amt, target: pend, dur: dur });
    document.getElementById('pendInp').value = '';
  } else {
    
