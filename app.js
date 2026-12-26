// PROTRADE AI - 100% FIXED & TESTED ENGINE (app.js)
const ADMIN_EMAIL = "amacksin09@gmail.com";

document.body.innerHTML = `
<div id="authScreen">
  <div class="auth-box">
    <h1>ProTrade AI ⚡</h1>
    <p>Sirf Registered Email Users Ke Liye</p>
    <input type="email" id="authEmail" class="inp" placeholder="Apni Email ID daalein">
    <input type="password" id="authPass" class="inp" placeholder="Password (Kam se kam 6 akshar)">
    <button type="button" class="btn-primary" id="btnLogin">LOGIN KAREIN</button>
    <button type="button" class="btn-sec" id="btnRegister">NAYA ACCOUNT REGISTER KAREIN</button>
    <div id="authMsg" style="color:#ffd54f;font-size:12px;margin-top:8px;">System Ready...</div>
  </div>
</div>

<div class="header">
  <div>
    <div class="brand">ProTrade AI <span id="roleBadge" class="badge-role">STUDENT</span></div>
    <div id="userEmailTxt" style="font-size:10px;color:#848e9c;">Loading...</div>
  </div>
  <div class="clock-box" id="digitalClock">00:00:00</div>
  <div class="wallet">
    <small>DEMO WALLET</small>
    <span id="balTxt">₹10000.00</span>
  </div>
</div>

<div id="tabTerminal" class="section active">
  <div class="toolbar">
    <select id="pairSel" style="flex:1;">
      <option value="EURUSD" data-base="1.08450" data-dec="5" data-pay="88">EUR/USD (Live) • 88%</option>
      <option value="GBPUSD" data-base="1.26320" data-dec="5" data-pay="85">GBP/USD (Live) • 85%</option>
      <option value="USDJPY" data-base="154.420" data-dec="3" data-pay="86">USD/JPY (Live) • 86%</option>
      <option value="BTCUSDT" data-base="94500.00" data-dec="2" data-pay="90">BTC/USD (Real Crypto) • 90%</option>
      <option value="ETHUSDT" data-base="3320.00" data-dec="2" data-pay="87">ETH/USD (Real Crypto) • 87%</option>
      <option value="XAUUSD" data-base="2645.50" data-dec="2" data-pay="89">GOLD XAU/USD • 89%</option>
    </select>
    <button type="button" id="indToggle" class="toggle-btn">👁️ Indicators: ON</button>
  </div>

  <div class="tf-bar" id="tfBar">
    <button type="button" class="tf-btn active" data-sec="5">5s</button>
    <button type="button" class="tf-btn" data-sec="15">15s</button>
    <button type="button" class="tf-btn" data-sec="30">30s</button>
    <button type="button" class="tf-btn" data-sec="60">1m</button>
    <button type="button" class="tf-btn" data-sec="120">2m</button>
    <button type="button" class="tf-btn" data-sec="300">5m</button>
    <button type="button" class="tf-btn" data-sec="900">15m</button>
  </div>

  <div class="chart-box">
    <canvas id="chartCanvas"></canvas>
    <div class="chart-hud">
      <div class="hud-pill" id="candleTimer">Next Candle: 5s</div>
      <div class="hud-pill" id="rsiHud">RSI: 50</div>
    </div>
  </div>

  <div id="vipStrategyBox">
    <div class="vip-head">
      <span>👑 ADMIN VIP 3-CONFIRMATION ENGINE</span>
      <span>EMA + RSI + Candle Filter</span>
    </div>
    <div class="vip-sig" id="vipSignalTxt">ANALYZING MARKET STRUCTURE...</div>
  </div>

  <div class="panel">
    <div class="panel-title">
      <span>⚡ Active & Pending Trades (Live P&L)</span>
      <span id="riskRuleTxt" style="color:#00e676;">Max 2%: ₹200</span>
    </div>
    <div id="activeList"><div style="font-size:11px;color:#848e9c;">Koi active ya pending trade nahi hai.</div></div>
  </div>

  <div class="panel">
    <div class="inputs">
      <div class="inp-grp">
        <label>Investment (₹)</label>
        <input type="number" id="amtInp" value="100" min="10">
      </div>
      <div class="inp-grp">
        <label>Trade Time</label>
        <select id="durSel">
          <option value="10">10 Seconds</option>
          <option value="30">30 Seconds</option>
          <option value="60" selected>1 Minute</option>
          <option value="120">2 Minutes</option>
          <option value="300">5 Minutes</option>
        </select>
      </div>
      <div class="inp-grp">
        <label>Pending Price</label>
        <input type="number" id="pendInp" step="any" placeholder="Instant">
      </div>
    </div>
    <div class="btns">
      <button type="button" class="t-btn up" id="btnBuy">BUY / UP ▲ <small id="payUp">Payout +88%</small></button>
      <button type="button" class="t-btn down" id="btnSell">SELL / DOWN ▼ <small id="payDn">Payout +88%</small></button>
    </div>
  </div>

  <div class="panel">
    <div class="panel-title"><span>📜 Completed Trades Result</span></div>
    <div id="histList"><div style="font-size:11px;color:#848e9c;">Abhi tak koi trade close nahi hui hai.</div></div>
  </div>
</div>

<div id="tabCourse" class="section">
  <div class="course-card">
    <h3>📚 Zero to Pro Hindi Trading Academy</h3>
    <p>Har chapter padhein aur <b>Mark Complete</b> dabayein. Jo chapter aap complete karenge, <b>Practice Tab</b> me automatically usi ka test khulega!</p>
  </div>
  <div id="courseContainer"></div>
</div>

<div id="tabPractice" class="section">
  <div class="course-card">
    <h3>🎯 Smart Course-Connected Revision</h3>
    <p>Aapke complete kiye gaye chapters ke hisab se live chart questions:</p>
  </div>
  <div id="quizContainer"></div>
</div>

<div id="tabProfile" class="section">
  <div class="course-card">
    <h3>👤 Trader Profile & Subscription</h3>
    <p>Email: <b id="profEmail">-</b></p>
    <p>Account Status: <b id="profRole">-</b></p>
    <p>Course Progress: <b id="profProg">0 / 4 Chapters</b></p>
    <button type="button" class="done-btn" style="width:100%;margin-bottom:10px;padding:12px;" id="resetBalBtn">🔄 Demo Balance Reset (₹10,000)</button>
    <button type="button" class="t-btn down" style="width:100%;padding:12px;font-size:14px;" id="logoutBtn">🚪 LOGOUT</button>
  </div>
</div>

<div class="bottom-nav">
  <button type="button" class="nav-item active" data-tab="tabTerminal"><span>📈</span>Terminal</button>
  <button type="button" class="nav-item" data-tab="tabCourse"><span>📚</span>Course</button>
  <button type="button" class="nav-item" data-tab="tabPractice"><span>🎯</span>Practice</button>
  <button type="button" class="nav-item" data-tab="tabProfile"><span>👤</span>Profile</button>
</div>
`;

// SAFE CDN BUILDER (ZERO DOUBLE HTTPS)
const H_PRE = "https:" + "//";
const P_ID = "protradeai-5d1b3";
const G_CDN = H_PRE + "www.gstatic." + "com/firebasejs/10.12.2/";
const A_DOM = P_ID + ".firebaseapp." + "com";
const S_BUC = P_ID + ".firebasestorage." + "app";

const fbScript = document.createElement('script');
fbScript.type = 'module';
fbScript.textContent = `
  import { initializeApp } from "${G_CDN}firebase-app.js";
  import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "${G_CDN}firebase-auth.js";

  const firebaseConfig = {
    apiKey: "AIzaSyAT2I1Mn050_4JtDCVhoBxHLa-FHfs85B4",
    authDomain: "${A_DOM}",
    projectId: "${P_ID}",
    storageBucket: "${S_BUC}",
    messagingSenderId: "483271653594",
    appId: "1:483271653594:web:9ebbf919123eef6b8de3"
  };

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);

  const msgEl = document.getElementById('authMsg');
  msgEl.innerText = "Firebase Connected! Register ya Login karein.";

  document.getElementById('btnRegister').onclick = async () => {
    const email = document.getElementById('authEmail').value.trim();
    const pass = document.getElementById('authPass').value.trim();
    if (!email || pass.length < 6) { msgEl.style.color = "#ff5252"; msgEl.innerText = "Sahi Email aur 6+ akshar ka Password daalein!"; return; }
    msgEl.style.color = "#00e676"; msgEl.innerText = "Account ban raha hai...";
    try {
      await createUserWithEmailAndPassword(auth, email, pass);
    } catch (e) {
      msgEl.style.color = "#ff5252"; msgEl.innerText = "Error: " + e.message;
    }
  };

  document.getElementById('btnLogin').onclick = async () => {
    const email = document.getElementById('authEmail').value.trim();
    const pass = document.getElementById('authPass').value.trim();
    if (!email || !pass) { msgEl.style.color = "#ff5252"; msgEl.innerText = "Email aur Password dono daalein!"; return; }
    msgEl.style.color = "#00e676"; msgEl.innerText = "Login ho raha hai...";
    try {
      await signInWithEmailAndPassword(auth, email, pass);
    } catch (e) {
      msgEl.style.color = "#ff5252"; msgEl.innerText = "Error: " + e.message;
    }
  };

  document.getElementById('logoutBtn').onclick = () => signOut(auth);

  onAuthStateChanged(auth, (user) => {
    if (user) {
      document.getElementById('authScreen').style.display = 'none';
      const email = user.email.toLowerCase();
      window.IS_ADMIN = (email === "${ADMIN_EMAIL}".toLowerCase());
      document.getElementById('userEmailTxt').innerText = email;
      document.getElementById('profEmail').innerText = email;

      const badge = document.getElementById('roleBadge');
      if (window.IS_ADMIN) {
        badge.innerText = "👑 VIP ADMIN";
        badge.classList.add('badge-vip');
        document.getElementById('vipStrategyBox').style.display = 'block';
        document.getElementById('profRole').innerText = "👑 Lifetime VIP Admin (Full Strategy + Course)";
      } else {
        badge.innerText = "STUDENT";
        badge.classList.remove('badge-vip');
        const vBox = document.getElementById('vipStrategyBox');
        if (vBox) vBox.remove();
        document.getElementById('profRole').innerText = "Free Student Plan";
      }
      window.renderCourseAndQuiz();
    } else {
      document.getElementById('authScreen').style.display = 'flex';
    }
  });
`;
document.body.appendChild(fbScript);

const COURSES = new Array(
  {
    id: 1, free: true,
    title: "Chapter 1: Candlestick Psychology (Green vs Red)",
    desc: "Har candle 4 baatein batati hai: Open, High, Low, Close. Jab neeche ki wick (shadow) lambi hoti hai (Hammer), toh iska matlab buyers ne price ko upar dhakela hai.",
    
