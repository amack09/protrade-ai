// =======================================================
// FILE 2: ZERO-TO-PRO HINDI COURSE & PRACTICE LAB (course.js)
// =======================================================

// Auto-fix bottom nav buttons & load Firebase SDK cleanly
const navEl = document.querySelector('.nav');
if (navEl) {
  navEl.innerHTML = '';
  const tabs = new Array(
    { id: 't1', ic: '📈', lb: 'Terminal', act: true },
    { id: 't2', ic: '📚', lb: '0-Pro Course', act: false },
    { id: 't3', ic: '🎯', lb: 'Practice', act: false },
    { id: 't4', ic: '👤', lb: 'Profile', act: false }
  );
  tabs.forEach(t => {
    const b = document.createElement('button');
    if (t.act) b.className = 'act';
    b.onclick = () => window.sw(t.id, b);
    const sp = document.createElement('span');
    sp.innerText = t.ic;
    b.appendChild(sp);
    b.appendChild(document.createTextNode(t.lb));
    navEl.appendChild(b);
  });
}

window.sw = function(id, btn) {
  document.querySelectorAll('.sec').forEach(s => s.classList.remove('act'));
  document.querySelectorAll('.nav button').forEach(b => b.classList.remove('act'));
  const el = document.getElementById(id);
  if (el) el.classList.add('act');
  if (btn) btn.classList.add('act');
};

// 6 DEEP ZERO-TO-PRO MODULES (WITH VISUAL SVG DIAGRAMS)
window.PRO_MODULES = new Array(
  {
    id: 1, free: true, level: "LEVEL 1 • FOUNDATION",
    title: "Module 1: Market Structure & Candlestick Psychology",
    desc: "Har candle buyers aur sellers ki jung dikhati hai. Agar neeche ki wick (shadow) body se 2 guna lambi ho (Bullish Hammer) aur Support par bane, toh sellers haar chuke hain aur buyers price ko upar le jayenge. Ulta agar Resistance par lambi upar wali wick (Shooting Star) bane, toh price neeche girega.",
    svg: '<svg width="240" height="95" viewBox="0 0 240 95"><line x1="65" y1="10" x2="65" y2="85" stroke="#00e676" stroke-width="2"/><rect x="53" y="18" width="24" height="26" fill="#00e676"/><text x="25" y="93" fill="#00e676" font-size="10">Hammer (Strong Buy)</text><line x1="175" y1="10" x2="175" y2="85" stroke="#ff5252" stroke-width="2"/><rect x="163" y="50" width="24" height="26" fill="#ff5252"/><text x="130" y="93" fill="#ff5252" font-size="10">Shooting Star (Sell)</text></svg>',
    q: "Resistance zone par lambi upar wali wick (Shooting Star) banne ka kya matlab hai?",
    opts: new Array("Sellers ne upar se price ko reject kiya hai (DOWN)", "Buyers bahut strong hain (UP)", "Sideways market rahega"),
    ans: 0
  },
  {
    id: 2, free: true, level: "LEVEL 2 • PRO MINDSET",
    title: "Module 2: Institutional Trader Mindset vs Retail Trap",
    desc: "95% retail traders isliye fail hote hain kyunki wo har candle par trade lete hain (Overtrading) aur loss hone par double paisa lagate hain (Revenge Trading). Ek Professional Trader sniper ki tarah sirf A+ setup ka wait karta hai, loss ko business ka hissa maanta hai, aur roz sirf 3-5 quality trades leta hai.",
    svg: '<svg width="240" height="80" viewBox="0 0 240 80"><rect x="10" y="12" width="100" height="55" rx="8" fill="#1e222d" stroke="#00e676"/><text x="22" y="36" fill="#00e676" font-size="11" font-weight="bold">Sniper Entry</text><text x="22" y="52" fill="#848e9c" font-size="9">Wait for Setup</text><rect x="130" y="12" width="100" height="55" rx="8" fill="#1e222d" stroke="#ff5252"/><text x="142" y="36" fill="#ff5252" font-size="11" font-weight="bold">No Revenge</text><text x="142" y="52" fill="#848e9c" font-size="9">3 Loss = Stop</text></svg>',
    q: "Professional Trader aur aam trader ki soch me sabse bada farq kya hota hai?",
    opts: new Array("Pro trader har minute trade leta hai", "Pro trader patience rakhta hai aur loss ke baad revenge trade nahi karta", "Pro trader kabhi stop-loss nahi rakhta"),
    ans: 1
  },
  {
    id: 3, free: false, level: "LEVEL 3 • PRICE ACTION",
    title: "Module 3: Support, Resistance & Fake Breakout Trap",
    desc: "Jahan se price 2 ya 3 baar upar palta ho wo Strong Support hai. Operators aksar level tod kar retail traders ko fasate hain (Fake Breakout) aur turant wapas andar aa jate hain. Hamesha breakout ke baad 'Retest' candle ka intezar karein.",
    svg: '<svg width="240" height="85" viewBox="0 0 240 85"><line x1="10" y1="22" x2="230" y2="22" stroke="#ff5252" stroke-dasharray="4"/><line x1="10" y1="68" x2="230" y2="68" stroke="#00e676" stroke-dasharray="4"/><polyline points="20,64 65,24 110,66 155,23 195,58" fill="none" stroke="#2962ff" stroke-width="2.5"/></svg>',
    q: "Fake breakout trap se bachne ka sabse surakshit tarika kya hai?",
    opts: new Array("Level touch hote hi turant trade le lena", "Candle close aur Retest confirmation ka intezar karna", "Bada amount lagana"),
    ans: 1
  },
  {
    id: 4, free: false, level: "LEVEL 4 • CHART PATTERNS",
    title: "Module 4: High-Accuracy Reversal Patterns (Double Top/Bottom)",
    desc: "Uptrend ke baad agar price ek hi Resistance se 2 baar takra kar 'M' shape (Double Top) banaye aur neckline tode, toh strong downtrend shuru hota hai. Downtrend me 'W' shape (Double Bottom) banne par strong uptrend aata hai.",
    svg: '<svg width="240" height="85" viewBox="0 0 240 85"><polyline points="15,70 45,20 75,50 105,20 135,75" fill="none" stroke="#ff5252" stroke-width="2.5"/><text x="55" y="14" fill="#ff5252" font-size="10">M (Double Top)</text><polyline points="150,20 175,70 195,40 215,70 235,18" fill="none" stroke="#00e676" stroke-width="2.5"/><text x="165" y="82" fill="#00e676" font-size="10">W (Double Bottom)</text></svg>',
    q: "Downtrend ke baad 'W' shape (Double Bottom) banne par market kis disha me ja sakta hai?",
    opts: new Array("UP (Bullish Reversal)", "DOWN (Bearish)", "Kahin nahi"),
    ans: 0
  },
  {
    id: 5, free: false, level: "LEVEL 5 • CONFLUENCE",
    title: "Module 5: Multi-Indicator Confluence (EMA + RSI + Bollinger)",
    desc: "Koi bhi akela indicator 100% sahi nahi hota. Jab EMA 9 > EMA 21 (Uptrend) ho, RSI 50 se upar momentum dikhaye, aur price Lower Bollinger Band se bounce kare—tab winning probability sabse zyada hoti hai.",
    svg: '<svg width="240" height="80" viewBox="0 0 240 80"><circle cx="50" cy="40" r="24" fill="#1e222d" stroke="#00e5ff"/><text x="36" y="44" fill="#fff" font-size="10">EMA</text><circle cx="120" cy="40" r="24" fill="#1e222d" stroke="#ffd54f"/><text x="109" y="44" fill="#fff" font-size="10">RSI</text><circle cx="190" cy="40" r="24" fill="#1e222d" stroke="#00e676"/><text x="182" y="44" fill="#fff" font-size="10">BB</text></svg>',
    q: "Confluence trading ka kya matlab hota hai?",
    opts: new Array("Sirf ek indicator par bharosa karna", "2-3 alag technical confirmations ka ek hi signal dena", "News dekh kar tukka lagana"),
    ans: 1
  },
  {
    id: 6, free: false, level: "LEVEL 6 • CAPITAL PROTECTION",
    title: "Module 6: Compounding & 2% Money Management Rule",
    desc: "Agar aap ₹10,000 se shuru karte hain aur har trade me sirf 2% (₹200) risk lete hain, toh lagatar 10 loss ke baad bhi aapka 80% capital bacha rahega. Discipline hi aapko profitable banata hai.",
    svg: '<svg width="240" height="75" viewBox="0 0 240 75"><rect x="15" y="15" width="210" height="45" rx="8" fill="#1e222d" stroke="#ffd54f"/><text x="35" y="42" fill="#ffd54f" font-size="12" font-weight="bold">Capital × 2% = Max Safe Trade</text></svg>',
    q: "2% Risk Rule ka sabse bada fayda kya hai?",
    opts: new Array("Ek hi din me paisa double hota hai", "Bure din (losing streak) me bhi aapka account zero nahi hota", "Broker commission nahi leta"),
    ans: 1
  }
);

let doneMods = JSON.parse(localStorage.getItem('pt_mods') || '[]');
let isProSub = localStorage.getItem('pt_pro_sub') === 'true';
let quizStats = JSON.parse(localStorage.getItem('pt_qstats') || '{"right":0,"total":0}');

window.renderCourseAndPractice = function() {
  const cBox = document.getElementById('cList');
  const qBox = document.getElementById('qList');
  if (!cBox || !qBox) return;
  cBox.innerHTML = '';
  qBox.innerHTML = '';

  const hasAccess = window.IS_ADMIN || isProSub;

  window.PRO_MODULES.forEach(m => {
    const isDone = doneMods.includes(m.id);
    const card = document.createElement('div');
    card.className = 'mod-card';
    if (!m.free && !hasAccess) card.style.borderColor = '#ffd54f';

    const tag = document.createElement('span');
    tag.className = 'mod-tag';
    tag.innerText = m.level;
    card.appendChild(tag);

    const h3 = document.createElement('h3');
    h3.style.fontSize = '15px';
    h3.style.marginBottom = '6px';
    h3.innerText = (m.free || hasAccess) ? m.title : ('🔒 ' + m.title);
    card.appendChild(h3);

    if (m.free || hasAccess) {
      const svgDiv = document.createElement('div');
      svgDiv.className = 'svg-wrap';
      svgDiv.innerHTML = m.svg;
      card.appendChild(svgDiv);

      const p = document.createElement('p');
      p.style.fontSize = '13px';
      p.style.color = '#d1d4dc';
      p.style.lineHeight = '1.5';
      p.style.marginBottom = '10px';
      p.innerText = m.desc;
      card.appendChild(p);

      const btn = document.createElement('button');
      btn.className = isDone ? 'btn btn-g' : 'btn btn-b';
      btn.innerText = isDone ? '✅ Completed (Linked to Practice Lab)' : 'Mark Module Complete';
      btn.onclick = () => {
        if (!doneMods.includes(m.id)) {
          doneMods.push(m.id);
          localStorage.setItem('pt_mods', JSON.stringify(doneMods));
          window.renderCourseAndPractice();
        }
      };
      card.appendChild(btn);
    } else {
      const lp = document.createElement('p');
      lp.style.fontSize = '12px';
      lp.style.color = '#848e9c';
      lp.style.marginBottom = '10px';
      lp.innerText = 'Is Pro module aur live chart practice ko unlock karne ke liye Pro Academy Subscription lein.';
      card.appendChild(lp);

      const subBtn = document.createElement('button');
      subBtn.className = 'btn btn-gold';
      subBtn.innerText = '⭐ Subscribe Pro Academy (₹499/Month)';
      
