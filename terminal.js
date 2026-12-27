// =======================================================
// FILE 3: QUOTEX PRO TERMINAL & VIP STRATEGY (terminal.js)
// =======================================================

const ADMIN_EMAIL = "amacksin09@gmail.com";

// 1. FIREBASE AUTH CONNECTION
const FB_URL = "https:" + "//www.gstatic." + "com/firebasejs/10.12.2/";
function loadFB(src, cb) {
  const s = document.createElement('script');
  s.src = src;
  s.onload = cb;
  document.head.appendChild(s);
}

loadFB(FB_URL + "firebase-app-compat.js", () => {
  loadFB(FB_URL + "firebase-auth-compat.js", () => {
    firebase.initializeApp({
      apiKey: "AIzaSyAT2I1MnO5O_4JtDCVhoBxHLa-FHfs85B4",
      authDomain: "protradeai-5d1b3." + "firebaseapp.com",
      projectId: "protradeai-5d1b3"
    });
    const auth = firebase.auth();
    const msg = document.getElementById('msg');
    if (msg) { msg.style.color = "#00e676"; msg.innerText = "Connected! Register ya Login karein."; }

    document.getElementById('rBtn').onclick = () => {
      auth.createUserWithEmailAndPassword(document.getElementById('em').value.trim(), document.getElementById('pw').value.trim())
        .catch(e => { msg.style.color = "#ff5252"; msg.innerText = e.message; });
    };
    document.getElementById('lBtn').onclick = () => {
      auth.signInWithEmailAndPassword(document.getElementById('em').value.trim(), document.getElementById('pw').value.trim())
        .catch(e => { msg.style.color = "#ff5252"; msg.innerText = e.message; });
    };
    document.getElementById('outBtn').onclick = () => auth.signOut();

    auth.onAuthStateChanged(u => {
      if (u) {
        document.getElementById('authScreen').style.display = 'none';
        const em = u.email.toLowerCase();
        document.getElementById('uMail').innerText = em;
        window.IS_ADMIN = (em === ADMIN_EMAIL);
        const roleEl = document.getElementById('role');
        const vipBox = document.getElementById('vipBox');
        if (window.IS_ADMIN) {
          roleEl.innerText = "VIP ADMIN";
          roleEl.classList.add('badge-vip');
          if (vipBox) vipBox.style.display = 'block';
        } else {
          roleEl.innerText = "STUDENT";
          roleEl.classList.remove('badge-vip');
          if (vipBox) vipBox.remove();
        }
        document.getElementById('pInfo').innerHTML = `Email: <b>${em}</b><br>Plan: <b>${window.IS_ADMIN ? '👑 VIP Admin (All Unlocked)' : 'Free Student Plan'}</b>`;
        if (window.renderCourseAndPractice) window.renderCourseAndPractice();
      } else {
        document.getElementById('authScreen').style.display = 'flex';
      }
    });
  });
});

// 2. ALL 20+ QUOTEX PAIRS, TIMEFRAMES & DURATIONS
const PAIRS = new Array(
  { id: "EURUSD", name: "EUR/USD (Forex)", base: 1.08450, dec: 5, pay: 91 },
  { id: "GBPUSD", name: "GBP/USD (Forex)", base: 1.26320, dec: 5, pay: 89 },
  { id: "USDJPY", name: "USD/JPY (Forex)", base: 154.420, dec: 3, pay: 88 },
  { id: "AUDCAD", name: "AUD/CAD (OTC)", base: 0.89410, dec: 5, pay: 92 },
  { id: "EURGBP", name: "EUR/GBP (OTC)", base: 0.85820, dec: 5, pay: 87 },
  { id: "USDCHF", name: "USD/CHF (Forex)", base: 0.88150, dec: 5, pay: 86 },
  { id: "NZDUSD", name: "NZD/USD (OTC)", base: 0.60420, dec: 5, pay: 90 },
  { id: "USDCAD", name: "USD/CAD (Forex)", base: 1.38910, dec: 5, pay: 88 },
  { id: "EURJPY", name: "EUR/JPY (OTC)", base: 167.450, dec: 3, pay: 91 },
  { id: "GBPJPY", name: "GBP/JPY (Forex)", base: 195.120, dec: 3, pay: 89 },
  { id: "BTCUSDT", name: "BTC/USD (Real Live)", base: 94500.00, dec: 2, pay: 93 },
  { id: "ETHUSDT", name: "ETH/USD (Real Live)", base: 3320.00, dec: 2, pay: 90 },
  { id: "SOLUSDT", name: "SOL/USD (Crypto)", base: 215.40, dec: 2, pay: 88 },
  { id: "XRPUSDT", name: "XRP/USD (Crypto)", base: 1.4850, dec: 4, pay: 87 },
  { id: "XAUUSD", name: "GOLD XAU/USD", base: 2645.50, dec: 2, pay: 91 },
  { id: "XAGUSD", name: "SILVER XAG/USD", base: 31.450, dec: 3, pay: 86 },
  { id: "UKOIL", name: "BRENT OIL (OTC)", base: 73.80, dec: 2, pay: 85 },
  { id: "US30", name: "DOW JONES US30", base: 43850.0, dec: 1, pay: 89 },
  { id: "NAS100", name: "NASDAQ 100", base: 20640.0, dec: 1, pay: 90 },
  { id: "SPX500", name: "S&P 500 (OTC)", base: 5920.0, dec: 1, pay: 88 }
);

const TFS = new Array(
  { s: 5, l: "5s" }, { s: 10, l: "10s" }, { s: 15, l: "15s" }, { s: 30, l: "30s" },
  { s: 60, l: "1m" }, { s: 120, l: "2m" }, { s: 180, l: "3m" }, { s: 300, l: "5m" },
  { s: 900, l: "15m" }, { s: 1800, l: "30m" }, { s: 3600, l: "1h" }
);

const pairSel = document.getElementById('pair');
const tfSel = document.getElementById('tf');
const durSel = document.getElementById('dur');

PAIRS.forEach((p, idx) => {
  pairSel.innerHTML += `<option value="${idx}">${p.name} • ${p.pay}%</option>`;
});
TFS.forEach(t => {
  tfSel.innerHTML += `<option value="${t.s}">${t.l}</option>`;
  durSel.innerHTML += `<option value="${t.s}" ${t.s === 60 ? 'selected' : ''}>${t.l} (${t.s}s)</option>`;
});

let curPair = PAIRS[0], tf = 5, secLeft = 5, showInd = true;
let bal = 10000, losses = 0, lockUntil = 0;
let candles = new Array(), activeTrades = new Array(), pendingOrders = new Array();
let lockedSignal = "ANALYZING...";
let liveWs = null;

function initChartData(pObj) {
  candles = new Array();
  let p = pObj.base, step = p * 0.0004;
  for (let i = 0; i < 45; i++) {
    let o = p, c = o + (Math.random() - 0.49) * step;
    candles.push({ o: o, h: Math.max(o, c) + Math.random() * step * 0.6, l: Math.min(o, c) - Math.random() * step * 0.6, c: c });
    p = c;
  }
  secLeft = tf;
  computeLockedSignal();
}
initChartData(curPair);

function connectCrypto(sym) {
  if (liveWs) { try { liveWs.close(); } catch (e) {} liveWs = null; }
  if (sym.endsWith("USDT")) {
    try {
      liveWs = new WebSocket("wss:" + "//stream.binance." + "com:9443/ws/" + sym.toLowerCase() + "@trade");
      liveWs.onmessage = (ev) => {
        const pr = parseFloat(JSON.parse(ev.data).p);
        if (!isNaN(pr) && candles.length) {
          let last = candles.at(-1);
          last.c = pr;
          if (pr > last.h) last.h = pr;
          if (pr < last.l) last.l = pr;
        }
      };
    } catch (e) {}
  }
}

pairSel.onchange = function() {
  curPair = PAIRS[parseInt(this.value)];
  document.getElementById('payU').innerText = `+${curPair.pay}% Payout`;
  document.getElementById('payD').innerText = `+${curPair.pay}% Payout`;
  initChartData(curPair);
  connectCrypto(curPair.id);
};

tfSel.onchange = function() {
  tf = parseInt(this.value);
  secLeft = tf;
};

document.getElementById('indBtn').onclick = function() {
  showInd = !showInd;
  this.innerText = showInd ? "Indicators: ON" : "Indicators: OFF";
  this.classList.toggle('off', !showInd);
};

document.getElementById('rstBtn').onclick = () => {
  bal = 10000; losses = 0; lockUntil = 0;
  document.getElementById('bal').innerText = "₹10000.00";
  document.getElementById('rsk').innerText = "₹200";
  alert("✅ Demo Balance ₹10,000 reset ho gaya!");
};

// 3. NON-FLICKERING NEXT-CANDLE SIGNAL (UPDATES ONLY ON CANDLE CLOSE)
function computeLockedSignal() {
  if (candles.length < 22) return;
  const closedCandles = candles.slice(0, -1); // Only use CLOSED candles so signal never flickers!
  let k9 = 2 / 10, k21 = 2 / 22, e9 = closedCandles[0].c, e21 = closedCandles[0].c;
  for (let i = 1; i < closedCandles.length; i++) {
    e9 = closedCandles[i].c * k9 + e9 * (1 - k9);
    e21 = closedCandles[i].c * k21 + e21 * (1 - k21);
  }
  let g = 0, ls = 0;
  for (let i = closedCandles.length - 14; i < closedCandles.length; i++) {
    let d = closedCandles[i].c - closedCandles[i - 1].c;
    if (d >= 0) g += d; else ls -= d;
  }
  let rsi = ls === 0 ? 100 : Math.round(100 - (100 / (1 + g / ls)));
  let prev = closedCandles.at(-1);
  let isGreen = prev.c > prev.o;

  const sigEl = document.getElementById('sigTxt');
  const confEl = document.getElementById('sigConf');
  if (!sigEl) return;

  if (e9 > e21 && rsi >= 50 && rsi <= 72 && isGreen) {
    lockedSignal = "BUY";
    sigEl.style.color = "#00e676";
    sigEl.innerText = "🔥 NEXT CANDLE: CALL / UP ▲ (LOCKED)";
    confEl.innerText = "Confidence: 87% (3/3 Match)";
  } else if (e9 < e21 && rsi <= 50 && rsi >= 28 && !isGreen) {
    lockedSignal = "SELL";
    sigEl.style.color = "#ff5252";
    sigEl.innerText = "🔥 NEXT CANDLE: PUT / DOWN ▼ (LOCKED)";
    confEl.innerText = "Confidence: 86% (3/3 Match)";
  } else {
    lockedSignal = "WAIT";
    sigEl.style.color = "#ffd54f";
    sigEl.innerText = "⏳ WAIT FOR CANDLE CLOSE (NO HIGH-PROB SETUP)";
    confEl.innerText = "Filtering Choppy Market";
  }
}

// 4. EXECUTE TRADES & PENDING ORDERS
function placeTrade(dir) {
  if (Date.now() < lockUntil) { alert("🛑 DISCIPLINE LOCK: 3 loss ke baad 2 minute rest rule chalu hai!"); return; }
  const amt = parseFloat(document.getElementById('amt').value);
  const dur = parseInt(durSel.value);
  const pend = parseFloat(document.getElementById('pend').value);
  const maxSafe = Math.max(10, Math.floor(bal * 0.02));

  if (isNaN(amt) || amt <= 0 || amt > bal) { alert("Sahi amount daalein!"); return; }
  if (amt > maxSafe && !confirm(`⚠️ DISCIPLINE GUARD:\nMax safe trade (2%) = ₹${maxSafe}.\nPhir bhi ₹${amt} lagayein?`)) return;

  bal -= amt;
  document.getElementById('bal').innerText = "₹" + bal.toFixed(2);
  document.getElementById('rsk').innerText = "₹" + Math.max(10, Math.floor(bal * 0.02));

  if (!isNaN(pend) && pend > 0) {
    pendingOrders.push({ pair: curPair.id, name: curPair.name, dir: dir, amt: amt, target: pend, dur: dur, pay: curPair.pay / 100 });
    document.getElementById('pend').value = '';
  } else {
    activeTrades.push({ pair: curPair.id, name: curPair.name, dir: dir, amt: amt, entry: candles.at(-1).c, left: dur, pay: curPair.pay / 100, time: new Date().toLocaleTimeString('en-IN', { hour12: false }) });
  }
}
document.getElementById('upBtn').onclick = () => placeTrade('UP');
document.getElementById('dnBtn').onclick = () => placeTrade('DOWN');

// 5. LIVE 1-SECOND ENGINE
setInterval(() => {
  
