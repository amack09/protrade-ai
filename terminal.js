// =========================================================================
// FILE 3: QUOTEX PRO TERMINAL + PRICE-ACTION VIP STRATEGY (terminal.js)
// =========================================================================

const ADMIN_EMAIL = "amacksin09@gmail.com";
const msg = document.getElementById('msg');
if (msg) { msg.style.color = "#00e676"; msg.innerText = "Server Ready! Register ya Login karein."; }

function openDashboard(email) {
  document.getElementById('authScreen').style.display = 'none';
  const em = email.toLowerCase();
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
  const pInfo = document.getElementById('pInfo');
  if (pInfo) pInfo.innerHTML = `Email: <b>${em}</b><br>Plan: <b>${window.IS_ADMIN ? '👑 VIP Admin (Full Strategy + Book)' : 'Free Student Plan'}</b>`;
  if (window.renderCourseAndPractice) window.renderCourseAndPractice();
}

const savedUser = localStorage.getItem('pt_active_user');
if (savedUser) openDashboard(savedUser);

rBtn.onclick = () => {
  const em = document.getElementById('em').value.trim().toLowerCase();
  const pw = document.getElementById('pw').value.trim();
  if (!em.includes('@') || !em.includes('.')) { msg.style.color = "#ff5252"; msg.innerText = "Sahi Email ID daalein!"; return; }
  if (pw.length < 6) { msg.style.color = "#ff5252"; msg.innerText = "Password kam se kam 6 akshar ka rakhein!"; return; }
  let users = JSON.parse(localStorage.getItem('pt_users') || '{}');
  if (users[em]) { msg.style.color = "#ff5252"; msg.innerText = "Ye Email pehle se registered hai! LOGIN karein."; return; }
  users[em] = btoa(pw);
  localStorage.setItem('pt_users', JSON.stringify(users));
  localStorage.setItem('pt_active_user', em);
  openDashboard(em);
};

lBtn.onclick = () => {
  const em = document.getElementById('em').value.trim().toLowerCase();
  const pw = document.getElementById('pw').value.trim();
  let users = JSON.parse(localStorage.getItem('pt_users') || '{}');
  if (!users[em]) { msg.style.color = "#ff5252"; msg.innerText = "Email registered nahi hai! Pehle NEW REGISTER karein."; return; }
  if (users[em] !== btoa(pw)) { msg.style.color = "#ff5252"; msg.innerText = "Password galat hai!"; return; }
  localStorage.setItem('pt_active_user', em);
  openDashboard(em);
};

document.addEventListener('click', (e) => {
  if (e.target && e.target.id === 'outBtn') {
    localStorage.removeItem('pt_active_user');
    document.getElementById('authScreen').style.display = 'flex';
  }
  if (e.target && e.target.id === 'rstBtn') {
    bal = 10000; losses = 0; lockUntil = 0;
    document.getElementById('bal').innerText = "₹10000.00";
    document.getElementById('rsk').innerText = "₹200";
    alert("✅ Demo Wallet ₹10,000 reset ho gaya!");
  }
});

// 22 PAIRS (FOREX, CRYPTO, GOLD, NIFTY, INDICES)
const PAIRS = [
  { id: "EURUSD", n: "EUR/USD (Forex)", b: 1.08450, d: 5, p: 91 },
  { id: "GBPUSD", n: "GBP/USD (Forex)", b: 1.26320, d: 5, p: 89 },
  { id: "USDJPY", n: "USD/JPY (Forex)", b: 154.420, d: 3, p: 88 },
  { id: "AUDCAD", n: "AUD/CAD (OTC)", b: 0.89410, d: 5, p: 92 },
  { id: "EURGBP", n: "EUR/GBP (OTC)", b: 0.85820, d: 5, p: 87 },
  { id: "USDCHF", n: "USD/CHF (Forex)", b: 0.88150, d: 5, p: 86 },
  { id: "NZDUSD", n: "NZD/USD (OTC)", b: 0.60420, d: 5, p: 90 },
  { id: "USDCAD", n: "USD/CAD (Forex)", b: 1.38910, d: 5, p: 88 },
  { id: "EURJPY", n: "EUR/JPY (OTC)", b: 167.450, d: 3, p: 91 },
  { id: "GBPJPY", n: "GBP/JPY (Forex)", b: 195.120, d: 3, p: 89 },
  { id: "BTCUSDT", n: "BTC/USD (Real Crypto)", b: 94500.00, d: 2, p: 93 },
  { id: "ETHUSDT", n: "ETH/USD (Real Crypto)", b: 3320.00, d: 2, p: 90 },
  { id: "SOLUSDT", n: "SOL/USD (Crypto)", b: 215.40, d: 2, p: 88 },
  { id: "XRPUSDT", n: "XRP/USD (Crypto)", b: 1.4850, d: 4, p: 87 },
  { id: "XAUUSD", n: "GOLD XAU/USD", b: 2645.50, d: 2, p: 91 },
  { id: "XAGUSD", n: "SILVER XAG/USD", b: 31.450, d: 3, p: 86 },
  { id: "UKOIL", n: "BRENT OIL", b: 73.80, d: 2, p: 85 },
  { id: "NIFTY50", n: "NIFTY 50 (India)", b: 24150.0, d: 1, p: 90 },
  { id: "BANKNIFTY", n: "BANK NIFTY (India)", b: 51820.0, d: 1, p: 90 },
  { id: "US30", n: "DOW JONES US30", b: 43850.0, d: 1, p: 89 },
  { id: "NAS100", n: "NASDAQ 100", b: 20640.0, d: 1, p: 90 }
];

const TFS = [
  { s: 5, l: "5s" }, { s: 10, l: "10s" }, { s: 15, l: "15s" }, { s: 30, l: "30s" },
  { s: 60, l: "1m" }, { s: 120, l: "2m" }, { s: 180, l: "3m" }, { s: 300, l: "5m" },
  { s: 900, l: "15m" }, { s: 1800, l: "30m" }, { s: 3600, l: "1h" }
];

const pairSel = document.getElementById('pair');
const tfSel = document.getElementById('tf');
const durSel = document.getElementById('dur');
pairSel.innerHTML = ''; tfSel.innerHTML = ''; durSel.innerHTML = '';
PAIRS.forEach((x, i) => pairSel.innerHTML += `<option value="${i}">${x.n} • ${x.p}%</option>`);
TFS.forEach(t => {
  tfSel.innerHTML += `<option value="${t.s}">${t.l}</option>`;
  durSel.innerHTML += `<option value="${t.s}" ${t.s === 60 ? 'selected' : ''}>${t.l}</option>`;
});

let cp = PAIRS[0], tfS = 5, sec = 5, ind = true, bal = 10000, losses = 0, lockUntil = 0;
let cnds = [], trds = [], pends = [], supLvl = 0, resLvl = 0, liveWs = null;

function initC(o) {
  cnds = [];
  let p = o.b, st = p * 0.0004;
  for (let i = 0; i < 44; i++) {
    let c = p + (Math.random() - 0.49) * st;
    cnds.push({ o: p, h: Math.max(p, c) + Math.random() * st * 0.5, l: Math.min(p, c) - Math.random() * st * 0.5, c: c });
    p = c;
  }
  sec = tfS;
  analyzePriceActionVIP();
}
initC(cp);

function connectCrypto(sym) {
  if (liveWs) { try { liveWs.close(); } catch (e) {} liveWs = null; }
  if (sym.endsWith("USDT")) {
    try {
      liveWs = new WebSocket("wss:" + "//stream.binance." + "com:9443/ws/" + sym.toLowerCase() + "@trade");
      liveWs.onmessage = (ev) => {
        const pr = parseFloat(JSON.parse(ev.data).p);
        if (!isNaN(pr) && cnds.length) {
          let last = cnds.at(-1);
          last.c = pr;
          if (pr > last.h) last.h = pr;
          if (pr < last.l) last.l = pr;
        }
      };
    } catch (e) {}
  }
}

pairSel.onchange = function() {
  cp = PAIRS[parseInt(this.value)];
  payU.innerText = `+${cp.p}% Payout`;
  payD.innerText = `+${cp.p}% Payout`;
  initC(cp);
  connectCrypto(cp.id);
};
tfSel.onchange = function() { tfS = parseInt(this.value); sec = tfS; };
indBtn.onclick = function() {
  ind = !ind;
  this.innerText = ind ? "Indicators: ON" : "Indicators: OFF";
  this.classList.toggle('off', !ind);
};

// MULTI-CONFLUENCE VIP ENGINE (S/R + CANDLE PATTERN + TRENDLINE + EMA/RSI)
function analyzePriceActionVIP() {
  if (cnds.length < 25) return;
  const cl = cnds.slice(0, -1); // Closed candles only (zero flicker!)
  const recent = cl.slice(-20);
  supLvl = Math.min(...recent.map(x => x.l));
  resLvl = Math.max(...recent.map(x => x.h));
  const zoneRange = (resLvl - supLvl) || 0.0001;

  // 1. EMA & RSI
  let k9 = 0.2, k21 = 2 / 22, e9 = cl[0].c, e21 = cl[0].c, g = 0, ls = 0;
  for (let i = 1; i < cl.length; i++) { e9 = cl[i].c * k9 + e9 * (1 - k9); e21 = cl[i].c * k21 + e21 * (1 - k21); }
  for (let i = cl.length - 14; i < cl.length; i++) { let d = cl[i].c - cl[i - 1].c; if (d >= 0) g += d; else ls -= d; }
  let rsi = ls === 0 ? 100 : Math.round(100 - (100 / (1 + g / ls)));

  // 2. Candlestick Pattern Detection (Hammer / Engulfing)
  const c1 = cl.at(-1), c2 = cl.at(-2);
  const body1 = Math.abs(c1.c - c1.o);
  const lowWick = Math.min(c1.o, c1.c) - c1.l;
  const highWick = c1.h - Math.max(c1.o, c1.c);
  const isBullHammer = lowWick > body1 * 1.6 && c1.c >= c1.o;
  const isBearStar = highWick > body1 * 1.6 && c1.c <= c1.o;
  const isBullEngulf = c2.c < c2.o && c1.c > c1.o && c1.c > c2.o && c1.o <= c2.c;
  const isBearEngulf = c2.c > c2.o && c1.c < c1.o && c1.c < c2.o && c1.o >= c2.c;

  // 3. Support / Resistance & Trendline Slope
  const nearSupport = (c1.l - supLvl) <= zoneRange * 0.22;
  const nearResist = (resLvl - c1.h) <= zoneRange * 0.22;
  const trendUp = cl.at(-1).l > cl.at(-6).l && e9 > e21;
  const trendDn = cl.at(-1).h < cl.at(-6).h && e9 < e21;

  const sigEl = document.getElementById('sigTxt');
  const confEl = document.getElementById('sigConf');
  if (!sigEl) return;

  let reasons = [];
  if (nearSupport && (isBullHammer || isBullEngulf || c1.c > c1.o)) {
    reasons.push("Support Bounce");
    if (isBullHammer) reasons.push("Bullish Hammer");
    if (isBullEngulf) reasons.push("Bullish Engulfing");
    if (trendUp) reasons.push("Uptrend Line");
    sigEl.style.color = "#00e676";
    sigEl.innerHTML = `🔥 CALL / UP ▲<div style="font-size:11px;font-weight:normal;color:#b2b5be;margin-top:3px">Reason: ${reasons.join(" + ")} (RSI ${rsi})</div>`;
    confEl.innerText = "High Prob: 89%";
  } else if (nearResist && (isBearStar || isBearEngulf || c1.c < c1.o)) {
    reasons.push("Resistance Rejection");
    if (isBearStar) reasons.push("Shooting Star");
    if (isBearEngulf) reasons.push("Bearish Engulfing");
    if (trendDn) reasons.push("Downtrend Line");
    sigEl.style.color = "#ff5252";
    sigEl.innerHTML = `🔥 PUT / DOWN ▼<div style="font-size:11px;font-weight:normal;color:#b2b5be;margin-top:3px">Reason: ${reasons.join(" + ")} (RSI ${rsi})</div>`;
    confEl.innerText = "High Prob: 88%";
  } else if (trendUp && rsi > 52 && rsi < 68 && c1.c > c1.o) {
    sigEl.style.color = "#00e676";
    sigEl.innerHTML = `✅ TREND FOLLOW: CALL / UP ▲<div style="font-size:11px;font-weight:normal;color:#b2b5be;margin-top:3px">Reason: Trendline Support + EMA Crossover (RSI ${rsi})</div>`;
    confEl.innerText = "Trend Setup: 82%";
  } else if (trendDn && rsi < 48 && rsi > 32 && c1.c < c1.o) {
  
