// PROTRADE AI - ZERO ERROR ENGINE (app.js)
const ADMIN_EMAIL = "amacksin09@gmail.com";

// Show instant status so we know app.js loaded
const statusBox = document.getElementById('authMsg');
if (statusBox) {
  statusBox.style.color = "#ffd54f";
  statusBox.innerText = "Engine Loaded! Connecting Firebase...";
}

// 1. FIREBASE AUTH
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
  if (msgEl) {
    msgEl.style.color = "#00e676";
    msgEl.innerText = "Connected! Register ya Login karein.";
  }

  document.getElementById('btnRegister').onclick = async () => {
    const email = document.getElementById('authEmail').value.trim();
    const pass = document.getElementById('authPass').value.trim();
    if (!email || pass.length < 6) {
      msgEl.style.color = "#ff5252";
      msgEl.innerText = "Sahi Email aur 6+ akshar ka Password daalein!";
      return;
    }
    msgEl.style.color = "#00e676";
    msgEl.innerText = "Account ban raha hai...";
    try {
      await createUserWithEmailAndPassword(auth, email, pass);
    } catch (e) {
      msgEl.style.color = "#ff5252";
      msgEl.innerText = "Error: " + e.message;
    }
  };

  document.getElementById('btnLogin').onclick = async () => {
    const email = document.getElementById('authEmail').value.trim();
    const pass = document.getElementById('authPass').value.trim();
    if (!email || !pass) {
      msgEl.style.color = "#ff5252";
      msgEl.innerText = "Email aur Password dono daalein!";
      return;
    }
    msgEl.style.color = "#00e676";
    msgEl.innerText = "Login ho raha hai...";
    try {
      await signInWithEmailAndPassword(auth, email, pass);
    } catch (e) {
      msgEl.style.color = "#ff5252";
      msgEl.innerText = "Error: " + e.message;
    }
  };

  const logoutBtn = document.getElementById('btnLogout');
  if (logoutBtn) logoutBtn.onclick = () => signOut(auth);

  onAuthStateChanged(auth, (user) => {
    if (user) {
      document.getElementById('authScreen').style.display = 'none';
      const email = user.email.toLowerCase();
      window.IS_ADMIN = (email === "${ADMIN_EMAIL}".toLowerCase());
      document.getElementById('userEmailTxt').innerText = email;
      const profEmail = document.getElementById('profEmail');
      if (profEmail) profEmail.innerText = email;

      const badge = document.getElementById('roleBadge');
      const vipBox = document.getElementById('vipStrategyBox');
      const profRole = document.getElementById('profRole');

      if (window.IS_ADMIN) {
        badge.innerText = "VIP ADMIN";
        badge.classList.add('badge-vip');
        if (vipBox) vipBox.style.display = 'block';
        if (profRole) profRole.innerText = "Lifetime VIP Admin (Strategy + Full Course)";
      } else {
        badge.innerText = "STUDENT";
        badge.classList.remove('badge-vip');
        if (vipBox) vipBox.remove();
        if (profRole) profRole.innerText = "Free Student Plan";
      }
      if (window.renderCourseAndQuiz) window.renderCourseAndQuiz();
    } else {
      document.getElementById('authScreen').style.display = 'flex';
    }
  });
`;
document.body.appendChild(fbScript);

// 2. COURSE & QUIZ DATA
const COURSES = new Array(
  {
    id: 1, free: true,
    title: "Chapter 1: Candlestick Psychology (Green vs Red)",
    desc: "Har candle 4 baatein batati hai: Open, High, Low, Close. Jab neeche ki wick lambi hoti hai (Hammer), toh iska matlab buyers ne price ko upar dhakela hai.",
    q: "Support par lambi neeche wali wick (Hammer) banne par agla move kya ho sakta hai?",
    opts: new Array("UP (Buyers Strong Hain)", "DOWN (Sellers Strong Hain)", "Market Band Hoga"),
    ans: 0
  },
  {
    id: 2, free: true,
    title: "Chapter 2: Pro Trader Mindset & 2% Risk Rule",
    desc: "90% log loss recover karne ke liye bada amount lagate hain (Revenge Trading). Pro Trader ek trade me capital ka sirf 2% lagata hai aur 3 loss ke baad ruk jata hai.",
    q: "₹10,000 ke account par Pro Discipline Rule ke hisab se max trade kitna hona chahiye?",
    opts: new Array("₹2,000 (20%)", "₹200 (2%)", "₹5,000 (50%)"),
    ans: 1
  },
  {
    id: 3, free: false,
    title: "Chapter 3: Support, Resistance & Breakout Trap",
    desc: "Jahan se price baar-baar upar mudta hai wo Support hai, aur jahan se neeche girta hai wo Resistance. Fake breakout se bachne ke liye candle close hone dein.",
    q: "Resistance line par price pahunchne par aksar kya hota hai?",
    opts: new Array("Price wahan se neeche reject ho sakta hai", "Price hamesha double ho jata hai", "Kuch nahi hota"),
    ans: 0
  },
  {
    id: 4, free: false,
    title: "Chapter 4: 3-Confirmation Confluence Strategy",
    desc: "Kabhi ek indicator par trade na lein. Jab EMA Trend + RSI Momentum + Candle Direction teeno match karein, tabhi high-accuracy trade banta hai.",
    q: "High-accuracy trade ke liye kitne confirmations milana best hota hai?",
    opts: new Array("Sirf 1", "Kam se kam 3 (Trend + Momentum + Candle)", "Bina dekhe tukka"),
    ans: 1
  }
);

let completedChapters = JSON.parse(localStorage.getItem('pt_done') || '[]');
let isSubscribed = localStorage.getItem('pt_sub') === 'true';

window.renderCourseAndQuiz = function() {
  const cBox = document.getElementById('courseContainer');
  const qBox = document.getElementById('quizContainer');
  if (!cBox || !qBox) return;
  cBox.innerHTML = '';
  qBox.innerHTML = '';
  const hasFull = window.IS_ADMIN || isSubscribed;

  COURSES.forEach(ch => {
    const isDone = completedChapters.includes(ch.id);
    const card = document.createElement('div');
    card.className = (ch.free || hasFull) ? 'course-card' : 'locked-box';

    const h3 = document.createElement('h3');
    h3.innerText = (ch.free || hasFull) ? ch.title : ('LOCKED: ' + ch.title);
    card.appendChild(h3);

    const p = document.createElement('p');
    p.innerText = (ch.free || hasFull) ? ch.desc : 'Advance Strategies unlock karne ke liye Pro Membership lein.';
    card.appendChild(p);

    const btn = document.createElement('button');
    btn.type = 'button';
    if (ch.free || hasFull) {
      btn.className = isDone ? 'done-btn completed' : 'done-btn';
      btn.innerText = isDone ? 'Completed (Practice Unlocked)' : 'Mark as Complete';
      btn.onclick = () => {
        if (!completedChapters.includes(ch.id)) {
          completedChapters.push(ch.id);
          localStorage.setItem('pt_done', JSON.stringify(completedChapters));
          alert("Chapter Complete! Ab Practice tab me jakar test dein.");
          window.renderCourseAndQuiz();
        }
      };
    } else {
      btn.className = 'sub-btn';
      btn.innerText = 'Unlock Pro Course (₹499/Month)';
      btn.onclick = () => {
        if (confirm("Pro Membership (₹499/mo)\n\nDemo Mode: Abhi unlock karein?")) {
          isSubscribed = true;
          localStorage.setItem('pt_sub', 'true');
          window.renderCourseAndQuiz();
        }
      };
    }
    card.appendChild(btn);
    cBox.appendChild(card);

    if (isDone) {
      const qCard = document.createElement('div');
      qCard.className = 'course-card';
      const qTitle = document.createElement('h3');
      qTitle.innerText = 'Revision: ' + ch.title;
      qCard.appendChild(qTitle);

      const qText = document.createElement('p');
      qText.innerText = 'Sawal: ' + ch.q;
      qCard.appendChild(qText);

      ch.opts.forEach((optText, idx) => {
        const oBtn = document.createElement('button');
        oBtn.type = 'button';
        oBtn.className = 'quiz-opt';
        oBtn.innerText = optText;
        oBtn.onclick = () => {
          if (idx === ch.ans) {
            oBtn.style.background = '#00b050';
            alert("Bilkul Sahi Jawab!");
          } else {
            oBtn.style.background = '#ff3b30';
            alert("Galat Jawab! Dobara padhein.");
          }
        };
        qCard.appendChild(oBtn);
      });
      qBox.appendChild(qCard);
    }
  });

  if (completedChapters.length === 0) {
    const emptyMsg = document.createElement('div');
    emptyMsg.className = 'course-card';
    emptyMsg.innerText = 'Pehle Hindi Course tab me jakar Chapter 1 complete karein!';
    qBox.appendChild(emptyMsg);
  }
  const progEl = document.getElementById('profProg');
  if (progEl) progEl.innerText = completedChapters.length + ' / ' + COURSES.length + ' Chapters';
};

// 3. BOTTOM NAVIGATION
document.querySelectorAll('.nav-item').forEach(btn => {
  btn.onclick = function() {
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    this.classList.add('active');
    document.getElementById(this.getAttribute('data-tab')).classList.add('active');
  };
});

// 4. LIVE QUOTEX ENGINE
let bal = 10000, showInd = true, tf = 5, secLeft = 5;
let candles = new Array(), activeTrades = new Array(), pendingOrders = new Array();
let losses = 0, lockUntil = 0, pair = 'EURUSD', dec = 5, payRate = 0.88, liveWs = null;

function initCandles(base) {
  candles = new Array();
  
