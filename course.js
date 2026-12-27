// =========================================================================
// FILE 2: ZERO-TO-PRO TRADING BOOK & CONNECTED PRACTICE LAB (course.js)
// =========================================================================

// Ensure all 4 sections & bottom nav exist cleanly
function ensureFullLayout() {
  const b = document.body;
  if (!document.getElementById('t3')) {
    const d3 = document.createElement('div');
    d3.id = 't3'; d3.className = 'sec';
    d3.innerHTML = '<div class="mod-card" style="border-color:#2962ff"><div style="display:flex;justify-content:space-between;align-items:center"><h3 style="color:#00e676;font-size:16px">🎯 Smart Practice & Flashcards</h3><span id="accBadge" class="badge" style="font-size:11px">Accuracy: 0%</span></div><p style="font-size:12px;color:#b2b5be;margin-top:4px">Course me jo chapters aap Complete karenge, unke Flashcards aur Chart Scenarios yahan automatically jud jayenge.</p></div><div id="qList"></div>';
    b.appendChild(d3);
  }
  if (!document.getElementById('t4')) {
    const d4 = document.createElement('div');
    d4.id = 't4'; d4.className = 'sec';
    d4.innerHTML = '<div class="mod-card"><h3 style="color:#00e676;margin-bottom:8px">👤 Trader Profile & Membership</h3><p id="pInfo" style="font-size:13px;line-height:1.6;margin-bottom:12px"></p><button class="btn btn-gold" id="subManageBtn" style="margin-bottom:8px">⭐ Unlock Full Pro Book (₹499/mo)</button><button class="btn btn-b" id="rstBtn" style="margin-bottom:8px">🔄 Reset Demo Wallet (₹10,000)</button><button class="btn dn" id="outBtn" style="width:100%">🚪 LOGOUT</button></div>';
    b.appendChild(d4);
  }
  let nav = document.querySelector('.nav');
  if (!nav) { nav = document.createElement('div'); nav.className = 'nav'; b.appendChild(nav); }
  nav.innerHTML = '';
  const items = new Array(
    { id: 't1', ic: '📈', lb: 'Terminal', act: true },
    { id: 't2', ic: '📖', lb: 'Pro Book', act: false },
    { id: 't3', ic: '🎯', lb: 'Practice', act: false },
    { id: 't4', ic: '👤', lb: 'Profile', act: false }
  );
  items.forEach(it => {
    const btn = document.createElement('button');
    if (it.act) btn.className = 'act';
    btn.onclick = () => window.sw(it.id, btn);
    const sp = document.createElement('span'); sp.innerText = it.ic;
    btn.appendChild(sp); btn.appendChild(document.createTextNode(it.lb));
    nav.appendChild(btn);
  });
}
ensureFullLayout();

window.sw = function(id, btn) {
  document.querySelectorAll('.sec').forEach(s => s.classList.remove('act'));
  document.querySelectorAll('.nav button').forEach(x => x.classList.remove('act'));
  const el = document.getElementById(id);
  if (el) el.classList.add('act');
  if (btn) btn.classList.add('act');
};

// 8-CHAPTER COMPLETE TRADING BOOK (ZERO TO ADVANCE + MINDSET + EXAMPLES)
window.BOOK_CHAPTERS = new Array(
  {
    id: 1, free: true, tag: "CHAPTER 1 • ZERO FOUNDATION",
    title: "Market Kaise Chalta Hai? (Buyers vs Sellers Psychology)",
    theory: "Chahe Binary ho, Forex, Crypto ya Futures & Options—har market sirf Supply aur Demand par chalta hai. Har green candle ka matlab hai ki us samay Buyers ne Sellers ko hara diya, aur red candle ka matlab Sellers haavi rahe. Ek candle ke 4 hisse hote hain: Open, High, Low, Close. Wick (patli dandi) batati hai ki price wahan gaya tha par tik nahi paya (Rejection).",
    svg: '<svg width="250" height="95" viewBox="0 0 250 95"><line x1="65" y1="8" x2="65" y2="85" stroke="#00e676" stroke-width="2"/><rect x="52" y="22" width="26" height="42" fill="#00e676"/><text x="28" y="93" fill="#00e676" font-size="10">Bullish (Buyers Win)</text><line x1="180" y1="8" x2="180" y2="85" stroke="#ff5252" stroke-width="2"/><rect x="167" y="25" width="26" height="42" fill="#ff5252"/><text x="142" y="93" fill="#ff5252" font-size="10">Bearish (Sellers Win)</text></svg>',
    example: "Maan lijiye Gold $2640 par khula, neeche $2635 tak gira, par closing $2644 par di. Iska matlab neeche $2635 par bade buyers baithe hain jinhone price ko upar dhakela.",
    normalVsPro: "❌ Normal Trader: Badi green candle chalti dekh kar beech me hi jaldbazi me BUY daba deta hai aur candle close hone par wick rejection me fas jata hai.\n✅ Pro Trader: Hamesha candle close hone ka wait karta hai aur wick rejection dekh kar agle move ki taiyari karta hai.",
    flashFront: "Candle ki lambi Wick (Shadow) kya darshati hai?",
    flashBack: "Price Rejection! Yani us level par opposite party (Buyers ya Sellers) bahut majboot hain.",
    q: "Agar ek red candle me neeche ki taraf bahut lambi wick bane, toh uska kya matlab hai?",
    opts: new Array("Neeche buyers ne price ko reject karke upar dhakela hai", "Market band hone wala hai", "Sellers aur zyada badh gaye hain"),
    ans: 0
  },
  {
    id: 2, free: true, tag: "CHAPTER 2 • PRO TRADER MINDSET",
    title: "Aam Trader vs Institutional Pro Mindset (90% Loss Ka Raaz)",
    theory: "Trading 20% strategy aur 80% psychology hai. Duniya ke 90% traders strategy kharab hone se nahi, balki emotions (Lalach aur Dar) se haarte hain. Market me koi bhi setup 100% nahi hota—isliye Pro Trader har trade ko sirf ek 'Probability' maanta hai.",
    svg: '<svg width="250" height="80" viewBox="0 0 250 80"><rect x="8" y="10" width="110" height="60" rx="8" fill="#1e222d" stroke="#ff5252"/><text x="18" y="34" fill="#ff5252" font-size="11" font-weight="bold">Normal: Gambling</text><text x="18" y="52" fill="#848e9c" font-size="9">No Plan • Revenge</text><rect x="132" y="10" width="110" height="60" rx="8" fill="#1e222d" stroke="#00e676"/><text x="142" y="34" fill="#00e676" font-size="11" font-weight="bold">Pro: Business</text><text x="142" y="52" fill="#848e9c" font-size="9">2% Risk • Patience</text></svg>',
    example: "Agar aapke ₹10,000 me se ₹200 ka loss ho jaye, toh aapka dimag bolega 'abhi ₹500 lagakar recover kar lo'. Yahi sabse bada jaal hai.",
    normalVsPro: "❌ Normal Trader: 2 loss hote hi gusse me bada amount lagata hai (Martingale/Revenge) aur 10 minute me pura account zero kar leta hai.\n✅ Pro Trader: Har trade me sirf 2% (₹200) lagata hai, aur lagatar 3 loss hote hi 15 minute ke liye terminal band karke rest karta hai.",
    flashFront: "Revenge Trading kya hoti hai?",
    flashBack: "Loss hone ke turant baad gusse me bina setup dekhe bada paisa lagana—jo account wash kar deta hai.",
    q: "Lagatar 3 trade loss hone par ek Professional Trader kya karta hai?",
    opts: new Array("4th trade me pura balance laga deta hai", "Trading rok kar 15-30 minute break leta hai", "Pair badal kar bina dekhe trade karta hai"),
    ans: 1
  },
  {
    id: 3, free: false, tag: "CHAPTER 3 • HIGH-PROBABILITY CANDLES",
    title: "3 Jackpot Candlestick Patterns (Hammer, Engulfing, Doji)",
    theory: "1) Bullish Hammer: Downtrend ke bottom par chhoti body aur 2x lambi neeche wick—strong UP reversal. 2) Bullish/Bearish Engulfing: Jab nayi candle pichhli candle ki poori body ko nigal le—trend change ka sabse pakka saboot. 3) Doji: Open aur Close barabar—market me confusion, breakout ka wait karein.",
    svg: '<svg width="250" height="90" viewBox="0 0 250 90"><line x1="45" y1="15" x2="45" y2="75" stroke="#00e676" stroke-width="2"/><rect x="36" y="18" width="18" height="18" fill="#00e676"/><text x="24" y="87" fill="#ccc" font-size="9">Hammer</text><rect x="105" y="35" width="14" height="22" fill="#ff5252"/><rect x="123" y="20" width="16" height="45" fill="#00e676"/><text x="102" y="87" fill="#ccc" font-size="9">Engulfing</text><line x1="195" y1="15" x2="195" y2="75" stroke="#ffd54f" stroke-width="2"/><line x1="183" y1="45" x2="207" y2="45" stroke="#ffd54f" stroke-width="3"/><text x="184" y="87" fill="#ccc" font-size="9">Doji</text></svg>',
    example: "EUR/USD girte hue 1.08200 par aaya aur wahan ek Green Engulfing candle bani jisne pichhli red candle ko dhak liya—ab agle 1-3 candles upar jane ke chances 80%+ hain.",
    normalVsPro: "❌ Normal Trader: Chart ke beech me kahin bhi Hammer dekh kar trade le leta hai.\n✅ Pro Trader: Hammer ya Engulfing sirf tabhi trade karta hai jab wo Support ya Resistance line par bane!",
    flashFront: "Engulfing Pattern kab sabse zyada kaam karta hai?",
    flashBack: "Jab wo kisi strong Support ya Resistance level par ban kar pichhli candle ko poora cover kare.",
    q: "Downtrend ke bottom par Support line par Green Engulfing candle banne par kya karna chahiye?",
    opts: new Array("CALL / UP trade plan karna chahiye", "PUT / DOWN trade lena chahiye", "Kuch nahi karna chahiye"),
    ans: 0
  },
  {
    id: 4, free: false, tag: "CHAPTER 4 • LEVELS & TRENDLINES",
    title: "Support, Resistance & Trendline Trading (Kab Trade Lein?)",
    theory: "Support wo floor hai jahan se price baar-baar uchhalta hai. Resistance wo chhat hai jahan se price girta hai. Trendline tirchi line hoti hai jo higher lows (Uptrend) ya lower highs (Downtrend) ko jodti hai. Jab price 3rd time trendline ko touch kare, wahan best entry milti hai.",
    svg: '<svg width="250" height="85" viewBox="0 0 250 85"><line x1="10" y1="18" x2="240" y2="18" stroke="#ff5252" stroke-dasharray="4"/><line x1="10" y1="70" x2="240" y2="70" stroke="#00e676" stroke-dasharray="4"/><polyline points="15,68 60,20 105,68 150,20 195,68 230,30" fill="none" stroke="#2962ff" stroke-width="2"/></svg>',
    example: "BTC/USD 2 baar $94,000 se upar gaya. Teesri baar jab price $94,000 par aaya aur chhoti green candle bani, wahi sniper BUY entry hai.",
    normalVsPro: "❌ Normal Trader: Resistance tutne se pehle hi BUY kar leta hai aur fake breakout me loss khata hai.\n✅ Pro Trader: Ya toh level se rejection par reversal trade leta hai, ya breakout ke baad Retest par entry leta hai.",
    flashFront: "Trendline par sabse surakshit entry kaunse touch par hoti hai?",
    flashBack: "3rd Touch par—kyunki pehle 2 touches se line confirm hoti hai aur 3rd touch par bounce aata hai.",
    q: "Agar price Support level ko tod kar neeche close ho jaye aur wapas us level ko touch karne aaye, toh us level ko ab kya kahenge?",
    
