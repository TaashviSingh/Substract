/* ═══════════════════════════════════════════════════════════════════════
   SubGuardian — Ultimate AI FinTech Prototype
   Modern Glassmorphism · Gradient Accents · Chat AI Agent
   Full 7-step onboarding + 4-tab interactive main app
   ═══════════════════════════════════════════════════════════════════════ */

const { useState, useEffect, useRef, Fragment } = React;

// ─── Lucide Icon Component ─────────────────────────────────────────
function kebabToPascal(s) { return s.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(''); }
function kebabToCamel(s) { return s.split('-').map((w, i) => i === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(''); }

function LI({ name, size = 20, color = "currentColor", sw = 1.8, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || !window.lucide) return;
    ref.current.innerHTML = `<i data-lucide="${name}"></i>`;
    window.lucide.createIcons({
      icons: window.lucide.icons,
      nameAttr: "data-lucide",
      attrs: {
        width: size,
        height: size,
        stroke: color,
        "stroke-width": sw
      }
    });
  }, [name, size, color, sw]);
  return React.createElement("span", { ref, className: `inline-flex items-center justify-center shrink-0 ${className}` });
}

// ─── Data ──────────────────────────────────────────────────────────
const SUBS = [
  { id:1, name:"Netflix", plan:"Premium", amt:15.49, color:"#E50914", letter:"N", due:"Nov 15", days:32, cat:"Streaming", insight:"12 hours watched this month. Good engagement." },
  { id:2, name:"Spotify", plan:"Premium", amt:10.99, color:"#1DB954", letter:"S", due:"Tomorrow", days:1, cat:"Streaming", aiTip:true, insight:"45 hours listened. Excellent value — top 3% of users." },
  { id:3, name:"Adobe CC", plan:"All Apps", amt:54.99, color:"#FF0000", letter:"A", due:"Nov 20", days:37, cat:"Productivity", insight:"Only Photoshop used. Photography plan saves $45/mo.", cancelSteps:4 },
  { id:4, name:"FitnessPro", plan:"Annual", amt:29.99, color:"#8B5CF6", letter:"F", due:"Dec 1", days:48, cat:"Health", inactive:true, insight:"No activity for 28 days. Likely unused." },
  { id:5, name:"iCloud+", plan:"200GB", amt:2.99, color:"#007AFF", letter:"i", due:"Nov 18", days:35, cat:"Cloud Storage", insight:"142GB of 200GB used. Good utilization rate." },
  { id:6, name:"ChatGPT", plan:"Plus", amt:20.00, color:"#10A37F", letter:"C", due:"Nov 22", days:39, cat:"Productivity", insight:"186 prompts this month. High-value power user." },
  { id:7, name:"YouTube", plan:"Premium", amt:13.99, color:"#FF0000", letter:"Y", due:"Nov 25", days:42, cat:"Streaming", insight:"38 hours ad-free. Estimated $12 saved in ad time." },
  { id:8, name:"Notion", plan:"Plus", amt:8.00, color:"#000", letter:"N", due:"Nov 28", days:45, cat:"Productivity", insight:"Daily active user. Core productivity tool." },
];
const TOTAL = SUBS.reduce((s, x) => s + x.amt, 0);

function SubLogo({ sub, size = "h-10 w-10", text = "text-sm" }) {
  return React.createElement("div", {
    className: `${size} rounded-xl flex items-center justify-center font-bold text-white ${text} shrink-0 shadow-sm`,
    style: { background: sub.color }
  }, sub.letter);
}

// ═══════════════════════════════════════════════════════════════════
// STEP 1: SPLASH
// ═══════════════════════════════════════════════════════════════════
function Splash({ onDone }) {
  const [out, setOut] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setOut(true), 2000);
    const t2 = setTimeout(onDone, 2500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return React.createElement("div", {
    className: `flex flex-col items-center justify-center h-full bg-[#25C869] relative overflow-hidden transition-opacity duration-500 ${out ? "opacity-0" : "opacity-100"}`
  },
    React.createElement("div", { className: "splash-enter flex items-center justify-center" },
      React.createElement("h1", { className: "text-[42px] font-sans font-black text-white tracking-tight" }, "SubGuardian")
    )
  );
}

// ═══════════════════════════════════════════════════════════════════
// STEP 2: AUTH (Carousel + Login/Signup)
// ═══════════════════════════════════════════════════════════════════
function AuthScreen({ onNext }) {
  const [dot, setDot] = useState(0);
  useEffect(() => {
    const iv = setInterval(() => setDot(d => (d + 1) % 5), 3000);
    return () => clearInterval(iv);
  }, []);

  const slideText = [
    { title: "The #1 Most Loved Subscription App", desc: "Auto-detect subscriptions, cut hidden costs, and save money effortlessly." },
    { title: "Your AI Financial Concierge", desc: "Say goodbye to monthly fees you didn't know you had." },
    { title: "Split Costs With Friends", desc: "Create shared circles and easily manage your family plans." },
    { title: "Never Miss A Renewal", desc: "Get highly-accurate alerts before any free trial converts into a paid plan." },
    { title: "Total Privacy & Security", desc: "We use bank-level encryption. We never sell your personal data." }
  ];

  return React.createElement("div", { className: "flex flex-col h-full bg-white screen-up relative" },
    // Top Image Section
    React.createElement("div", { 
      className: "relative w-full h-[55%] bg-slate-900 border-b border-gray-200 flex flex-col items-center pt-14",
      style: { 
        backgroundImage: "url('auth_bg.png?v=3')",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }
    },
      // Gradient overlay focusing text
      React.createElement("div", { className: "absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/30" }),
      React.createElement("h1", { className: "text-3xl font-sans font-black text-[#25C869] tracking-tight relative z-10" }, "SubGuardian")
    ),

    // Bottom White Section
    React.createElement("div", { className: "flex-1 w-full bg-white relative z-10 flex flex-col px-6 pt-10 pb-10" },
      // Text details
      React.createElement("div", { className: "flex-1 flex flex-col justify-start" },
        React.createElement("h2", { className: "text-[32px] font-sans font-bold text-[#1a202c] leading-tight tracking-tight mb-4" }, slideText[dot].title),
        React.createElement("p", { className: "text-[15px] font-sans text-slate-700 leading-relaxed font-medium" }, slideText[dot].desc)
      ),

      // Dots
      React.createElement("div", { className: "flex justify-center gap-2 mb-8 mt-4" },
        [0, 1, 2, 3, 4].map(i =>
          React.createElement("div", { 
            key: i, 
            className: `h-[7px] w-[7px] rounded-full transition-colors duration-300 ${i === dot ? "bg-slate-500" : "bg-slate-200"}` 
          })
        )
      ),

      // Buttons
      React.createElement("div", { className: "space-y-3" },
        React.createElement("button", {
          id: "btn-signup",
          onClick: onNext,
          className: "w-full py-[18px] rounded-2xl bg-[#25C869] text-white font-sans font-bold text-[16px] tracking-wide active:scale-[0.98] transition-transform"
        }, "Sign up"),
        React.createElement("button", {
          id: "btn-login",
          onClick: onNext,
          className: "w-full py-[18px] rounded-2xl bg-[#F4F4F4] text-[#1a202c] font-sans font-bold text-[16px] tracking-wide active:scale-[0.98] transition-transform hover:bg-[#e5e5e5]"
        }, "Log in")
      )
    )
  );
}

// ═══════════════════════════════════════════════════════════════════
// STEP 3: BASIC INFO
// ═══════════════════════════════════════════════════════════════════
function InfoScreen({ onNext }) {
  const [n, setN] = useState(""); const [e, setE] = useState(""); const [p, setP] = useState("");
  const valid = n.length > 0 && e.length > 0;

  return React.createElement("div", { className: "flex flex-col h-full bg-white screen-up" },
    React.createElement("div", { className: "px-6 pt-6 pb-2 flex gap-1.5" },
      [1,0,0,0].map((a, i) => React.createElement("div", { key: i, className: `h-1 flex-1 rounded-full ${a ? "bg-emerald-500" : "bg-gray-200"}` }))
    ),
    React.createElement("div", { className: "flex-1 px-6 pt-8 overflow-y-auto scroll-area" },
      React.createElement("h1", { className: "text-2xl font-bold text-slate-900 mb-1" }, "Create Account"),
      React.createElement("p", { className: "text-sm text-slate-500 mb-8" }, "Let's get you started with SubGuardian."),
      // Inputs
      ...[
        { id: "inp-name", label: "Full Name", ph: "Rahul Sharma", val: n, set: setN, type: "text", icon: "user" },
        { id: "inp-email", label: "Email Address", ph: "rahul@example.com", val: e, set: setE, type: "email", icon: "mail" },
        { id: "inp-phone", label: "Phone Number", ph: "+91 98765 43210", val: p, set: setP, type: "tel", icon: "phone" },
      ].map(f =>
        React.createElement("div", { key: f.id, className: "mb-5" },
          React.createElement("label", { className: "text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5 block" }, f.label),
          React.createElement("div", { className: "relative" },
            React.createElement("div", { className: "absolute left-4 top-1/2 -translate-y-1/2" },
              React.createElement(LI, { name: f.icon, size: 18, color: "#94a3b8" })
            ),
            React.createElement("input", {
              id: f.id, type: f.type, value: f.val, onChange: ev => f.set(ev.target.value),
              placeholder: f.ph,
              className: "w-full border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-sm text-slate-900 placeholder-slate-400 transition-all"
            })
          )
        )
      )
    ),
    React.createElement("div", { className: "px-6 pb-8 pt-3" },
      React.createElement("button", {
        id: "btn-info-next", onClick: onNext,
        className: `w-full py-4 rounded-full font-bold text-sm transition-all ${valid ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25 active:scale-[0.98]" : "bg-slate-100 text-slate-400"}`
      }, "Next")
    )
  );
}

// ═══════════════════════════════════════════════════════════════════
// STEP 4: SYNC
// ═══════════════════════════════════════════════════════════════════
function SyncScreen({ onNext }) {
  return React.createElement("div", { className: "flex flex-col h-full bg-white screen-up" },
    React.createElement("div", { className: "px-6 pt-6 pb-2 flex gap-1.5" },
      [1,1,0,0].map((a, i) => React.createElement("div", { key: i, className: `h-1 flex-1 rounded-full ${a ? "bg-emerald-500" : "bg-gray-200"}` }))
    ),
    React.createElement("div", { className: "flex-1 px-6 pt-8 flex flex-col" },
      React.createElement("h1", { className: "text-2xl font-bold text-slate-900 mb-1" }, "Connect to Auto-Detect"),
      React.createElement("p", { className: "text-sm text-slate-500 mb-10" }, "How should we find your subscriptions?"),
      // Illustration
      React.createElement("div", { className: "flex justify-center mb-10" },
        React.createElement("div", { className: "relative" },
          React.createElement("div", { className: "h-28 w-28 rounded-full bg-gradient-to-br from-emerald-500/15 to-teal-500/10 flex items-center justify-center" },
            React.createElement("div", { className: "h-20 w-20 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/15 flex items-center justify-center" },
              React.createElement(LI, { name: "link-2", size: 32, color: "#10b981", sw: 1.8 })
            )
          ),
          React.createElement("div", { className: "absolute inset-0 rounded-full border-2 border-emerald-500/20 pulse-ring" }),
          React.createElement("div", { className: "absolute inset-0 rounded-full border-2 border-emerald-500/10 pulse-ring pulse-ring-delay" })
        )
      ),
      // Gmail
      React.createElement("button", {
        id: "btn-gmail", onClick: onNext,
        className: "w-full glass-light rounded-2xl p-4 flex items-center gap-4 mb-3 border border-emerald-500/20 hover:border-emerald-500/40 transition-all active:scale-[0.98] shadow-sm"
      },
        React.createElement("div", { className: "h-11 w-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-sm" },
          React.createElement(LI, { name: "mail", size: 22, color: "#fff", sw: 2 })
        ),
        React.createElement("div", { className: "flex-1 text-left" },
          React.createElement("p", { className: "text-sm font-bold text-slate-900" }, "Connect Gmail"),
          React.createElement("p", { className: "text-[11px] text-emerald-600 font-medium" }, "Recommended · Read-only")
        ),
        React.createElement(LI, { name: "chevron-right", size: 18, color: "#94a3b8" })
      ),
      // Bank
      React.createElement("button", {
        id: "btn-bank", onClick: onNext,
        className: "w-full border-2 border-slate-200 rounded-2xl p-4 flex items-center gap-4 mb-4 hover:border-emerald-500/30 transition-all active:scale-[0.98]"
      },
        React.createElement("div", { className: "h-11 w-11 rounded-xl bg-slate-100 flex items-center justify-center" },
          React.createElement(LI, { name: "building-2", size: 22, color: "#64748b", sw: 1.8 })
        ),
        React.createElement("div", { className: "flex-1 text-left" },
          React.createElement("p", { className: "text-sm font-bold text-slate-900" }, "Connect Bank Account"),
          React.createElement("p", { className: "text-[11px] text-slate-400" }, "Visa, Mastercard, UPI")
        ),
        React.createElement(LI, { name: "chevron-right", size: 18, color: "#94a3b8" })
      ),
      React.createElement("button", {
        id: "btn-manual", onClick: onNext,
        className: "text-sm text-slate-400 hover:text-emerald-500 transition py-2 underline underline-offset-4 mx-auto"
      }, "I'll add them manually later")
    )
  );
}

// ═══════════════════════════════════════════════════════════════════
// STEP 5: GOALS
// ═══════════════════════════════════════════════════════════════════
function GoalsScreen({ onNext }) {
  const [sel, setSel] = useState(null);
  const goals = [
    { id: 0, icon: "trending-down", t: "Cut Down Spending", d: "Find and cancel unused subscriptions" },
    { id: 1, icon: "users", t: "Track Family Subs", d: "Manage shared plans and split costs" },
    { id: 2, icon: "clock", t: "Never Miss a Trial", d: "Alerts before free trials auto-convert" },
    { id: 3, icon: "shield-check", t: "Security & Privacy", d: "Know which services have your card" },
  ];
  return React.createElement("div", { className: "flex flex-col h-full bg-white screen-up" },
    React.createElement("div", { className: "px-6 pt-6 pb-2 flex gap-1.5" },
      [1,1,1,0].map((a, i) => React.createElement("div", { key: i, className: `h-1 flex-1 rounded-full ${a ? "bg-emerald-500" : "bg-gray-200"}` }))
    ),
    React.createElement("div", { className: "flex-1 px-6 pt-8 overflow-y-auto scroll-area" },
      React.createElement("h1", { className: "text-2xl font-bold text-slate-900 mb-1" }, "What's your main goal?"),
      React.createElement("p", { className: "text-sm text-slate-500 mb-6" }, "We'll personalize SubGuardian for you."),
      React.createElement("div", { className: "space-y-3" },
        goals.map(g =>
          React.createElement("button", {
            key: g.id, id: `goal-${g.id}`,
            onClick: () => setSel(g.id),
            className: `w-full border-2 rounded-2xl p-4 flex items-center gap-4 text-left transition-all active:scale-[0.98] ${
              sel === g.id ? "border-emerald-500 bg-emerald-50/50 shadow-md shadow-emerald-500/10" : "border-slate-200 hover:border-slate-300"
            }`
          },
            React.createElement("div", {
              className: `h-12 w-12 rounded-xl flex items-center justify-center transition-colors ${sel === g.id ? "bg-gradient-to-br from-emerald-500 to-teal-500" : "bg-slate-100"}`
            },
              React.createElement(LI, { name: g.icon, size: 22, color: sel === g.id ? "#fff" : "#64748b", sw: 1.8 })
            ),
            React.createElement("div", { className: "flex-1" },
              React.createElement("p", { className: `text-sm font-bold ${sel === g.id ? "text-emerald-700" : "text-slate-900"}` }, g.t),
              React.createElement("p", { className: "text-xs text-slate-400 mt-0.5" }, g.d)
            ),
            sel === g.id && React.createElement(LI, { name: "check-circle-2", size: 22, color: "#10b981", sw: 2.2 })
          )
        )
      )
    ),
    React.createElement("div", { className: "px-6 pb-8 pt-3" },
      React.createElement("button", {
        id: "btn-goals-next", onClick: onNext,
        className: `w-full py-4 rounded-full font-bold text-sm transition-all ${sel !== null ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25 active:scale-[0.98]" : "bg-slate-100 text-slate-400"}`
      }, "Continue")
    )
  );
}

// ═══════════════════════════════════════════════════════════════════
// STEP 6: FOCUS AREAS
// ═══════════════════════════════════════════════════════════════════
function FocusScreen({ onNext }) {
  const [areas, setAreas] = useState([]);
  const pills = ["Streaming", "Health", "Gaming", "Cloud Storage", "Security", "Food", "Productivity", "Education"];
  const toggle = (a) => setAreas(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a]);

  return React.createElement("div", { className: "flex flex-col h-full bg-white screen-up" },
    React.createElement("div", { className: "px-6 pt-6 pb-2 flex gap-1.5" },
      [1,1,1,1].map((_, i) => React.createElement("div", { key: i, className: "h-1 flex-1 rounded-full bg-emerald-500" }))
    ),
    React.createElement("div", { className: "flex-1 px-6 pt-8" },
      React.createElement("h1", { className: "text-2xl font-bold text-slate-900 mb-1" }, "Select your focus areas"),
      React.createElement("p", { className: "text-sm text-slate-500 mb-8" }, "Pick categories you want to track."),
      React.createElement("div", { className: "flex flex-wrap gap-3" },
        pills.map(p =>
          React.createElement("button", {
            key: p,
            onClick: () => toggle(p),
            className: `px-5 py-2.5 rounded-full text-sm font-semibold transition-all active:scale-95 ${
              areas.includes(p)
                ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/20"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`
          }, p)
        )
      )
    ),
    React.createElement("div", { className: "px-6 pb-8 pt-3" },
      React.createElement("button", {
        id: "btn-focus-finish", onClick: onNext,
        className: `w-full py-4 rounded-full font-bold text-sm transition-all ${areas.length > 0 ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25 active:scale-[0.98]" : "bg-slate-100 text-slate-400"}`
      }, "Finish Setup")
    )
  );
}

// ═══════════════════════════════════════════════════════════════════
// STEP 7: LOADING / ANALYZING
// ═══════════════════════════════════════════════════════════════════
function LoadingScreen({ onDone }) {
  const [pct, setPct] = useState(0);
  const [msg, setMsg] = useState("Parsing through email...");

  useEffect(() => {
    const stages = [
      { p: 30, m: "Parsing through email...", t: 600 },
      { p: 55, m: "Scanning payment history...", t: 1200 },
      { p: 80, m: "Extracting active subscriptions...", t: 1800 },
      { p: 100, m: "Found 8 subscriptions!", t: 2500 },
    ];
    const ts = stages.map(s => setTimeout(() => { setPct(s.p); setMsg(s.m); }, s.t));
    const d = setTimeout(onDone, 3200);
    return () => { ts.forEach(clearTimeout); clearTimeout(d); };
  }, []);

  return React.createElement("div", { className: "flex flex-col items-center justify-center h-full bg-white relative overflow-hidden" },
    React.createElement("div", { className: "flex flex-col items-center" },
      // Credit card illustration
      React.createElement("div", { className: "relative mb-12 w-48 h-32" },
        // Back card
        React.createElement("div", { className: "absolute top-4 -right-3 w-48 h-32 bg-emerald-50 rounded-xl border border-emerald-100 shadow-sm transition-transform duration-500" }),
        // Front card
        React.createElement("div", { className: "absolute top-0 left-0 w-48 h-32 bg-[#25C869] rounded-xl shadow-lg flex flex-col p-4 animate-pulse overflow-hidden" },
          React.createElement("div", { className: "w-8 h-6 bg-white/30 rounded mb-4" }),
          React.createElement("div", { className: "w-24 h-2 bg-white/60 rounded-full mb-2" }),
          React.createElement("div", { className: "w-16 h-2 bg-white/40 rounded-full" }),
          React.createElement("div", { className: "absolute -bottom-6 -right-6 w-24 h-24 bg-white/10 rounded-full blur-2xl" })
        )
      ),
      
      // Loading spinner & msg
      React.createElement("div", { className: "flex flex-col items-center min-h-[100px]" },
        React.createElement("div", { className: "mb-6 spin" },
          React.createElement(LI, { name: "loader-2", size: 36, color: "#25C869", sw: 2.5 })
        ),
        React.createElement("h2", { className: "text-lg font-bold text-slate-900 mb-1 text-center transition-all duration-300" }, msg),
        React.createElement("p", { className: "text-sm text-slate-500" }, "This will only take a moment")
      )
    )
  );
}

// ═══════════════════════════════════════════════════════════════════
// MAIN APP COMPONENTS
// ═══════════════════════════════════════════════════════════════════

// ── Top Header ──
function TopHeader() {
  return React.createElement("div", {
    className: "shrink-0 glass border-b border-white/10 px-5 pt-4 pb-3 flex items-center justify-between z-20"
  },
    React.createElement("div", { className: "flex items-center gap-3" },
      React.createElement("div", {
        className: "h-10 w-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-emerald-500/20"
      }, "R"),
      React.createElement("div", null,
        React.createElement("p", { className: "text-[11px] text-slate-400 font-medium" }, "Good morning"),
        React.createElement("p", { className: "text-sm font-bold text-slate-900" }, "Rahul")
      )
    ),
    React.createElement("button", {
      className: "h-10 w-10 rounded-full bg-white/60 backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-sm"
    },
      React.createElement(LI, { name: "bell", size: 20, color: "#64748b" })
    )
  );
}

// ── Bottom Nav ──
function BottomNav({ active, setActive, setSub }) {
  const tabs = [
    { key: "home", label: "Home", icon: "home" },
    { key: "subs", label: "Subs", icon: "credit-card" },
    { key: "circles", label: "Circles", icon: "users" },
    { key: "ai", label: "AI Agent", icon: "sparkles" },
  ];
  return React.createElement("div", {
    className: "shrink-0 bg-white/80 backdrop-blur-xl border-t border-gray-200 flex items-center justify-around py-2 pb-3 z-20 relative"
  },
    tabs.map(t =>
      React.createElement("button", {
        key: t.key, id: `nav-${t.key}`,
        onClick: () => { setActive(t.key); setSub(null); },
        className: `flex flex-col items-center gap-0.5 py-1 px-4 transition-all ${active === t.key ? "" : "opacity-50"}`
      },
        React.createElement(LI, { name: t.icon, size: 22, color: active === t.key ? "#10b981" : "#64748b", sw: active === t.key ? 2.2 : 1.8 }),
        React.createElement("span", { className: `text-[10px] font-semibold ${active === t.key ? "text-emerald-500" : "text-slate-400"}` }, t.label)
      )
    )
  );
}

// ═══════════════════════════════════════════════════════════════════
// TAB A: HOME
// ═══════════════════════════════════════════════════════════════════
function HomeTab({ setSub, setTab }) {
  const inactive = SUBS.find(s => s.inactive);
  const active = SUBS.filter(s => !s.inactive).slice(0, 3);

  return React.createElement("div", { className: "flex-1 overflow-y-auto scroll-area bg-slate-50 screen-fade" },
    React.createElement("div", { className: "px-5 pb-28" },
      // Hero AI Card
      React.createElement("div", {
        className: "bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-6 shadow-xl text-white mt-4 relative overflow-hidden"
      },
        React.createElement("div", { className: "absolute top-0 right-0 w-40 h-40 rounded-full bg-white/5 -mr-10 -mt-10" }),
        React.createElement("div", { className: "absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white/5 -ml-6 -mb-6" }),
        React.createElement("div", { className: "relative z-10" },
          React.createElement("div", { className: "flex items-center gap-2 mb-3" },
            React.createElement(LI, { name: "sparkles", size: 16, color: "#fff", sw: 2 }),
            React.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-white/80" }, "AI Insight")
          ),
          React.createElement("h2", { className: "text-lg font-bold leading-snug" }, `${inactive?.name || "A subscription"} is inactive.`),
          React.createElement("p", { className: "text-white/75 text-sm mt-1" }, "28 days since last use. Save $29.99/mo."),
          React.createElement("button", {
            id: "btn-hero-cancel",
            onClick: () => setSub(inactive),
            className: "bg-white text-emerald-600 rounded-full w-full py-3 font-bold mt-4 text-sm shadow-lg shadow-emerald-900/20 hover:bg-white/95 active:scale-[0.98] transition-all"
          }, "1-Click Cancel")
        )
      ),

      // Stats
      React.createElement("div", { className: "grid grid-cols-2 gap-3 mt-5" },
        React.createElement("div", { className: "glass-light rounded-2xl p-4 shadow-sm" },
          React.createElement("p", { className: "text-[11px] font-semibold text-slate-400 uppercase tracking-wider" }, "Monthly Spend"),
          React.createElement("p", { className: "text-2xl font-extrabold text-slate-900 mt-1" }, `$${TOTAL.toFixed(2)}`),
          React.createElement("div", { className: "flex items-center gap-1 mt-1" },
            React.createElement(LI, { name: "trending-up", size: 14, color: "#ef4444", sw: 2 }),
            React.createElement("span", { className: "text-[11px] text-red-500 font-medium" }, "+12% vs last month")
          )
        ),
        React.createElement("div", { className: "glass-light rounded-2xl p-4 shadow-sm" },
          React.createElement("p", { className: "text-[11px] font-semibold text-slate-400 uppercase tracking-wider" }, "Active Subs"),
          React.createElement("p", { className: "text-2xl font-extrabold text-slate-900 mt-1" }, "8"),
          React.createElement("div", { className: "flex items-center gap-1 mt-1" },
            React.createElement(LI, { name: "arrow-down", size: 14, color: "#10b981", sw: 2 }),
            React.createElement("span", { className: "text-[11px] text-emerald-500 font-medium" }, "1 flagged unused")
          )
        )
      ),

      // Subscription list
      React.createElement("div", { className: "mt-6" },
        React.createElement("div", { className: "flex items-center justify-between mb-3" },
          React.createElement("p", { className: "text-[11px] font-semibold text-slate-400 uppercase tracking-wider" }, "Active Subscriptions"),
          React.createElement("button", { onClick: () => setTab("subs"), className: "text-xs font-semibold text-emerald-500" }, "See All")
        ),
        React.createElement("div", { className: "space-y-2" },
          active.map(sub =>
            React.createElement("button", {
              key: sub.id, id: `home-sub-${sub.id}`,
              onClick: () => setSub(sub),
              className: "w-full bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm border border-white/50 hover:shadow-md active:scale-[0.99] transition-all text-left"
            },
              React.createElement(SubLogo, { sub }),
              React.createElement("div", { className: "flex-1 min-w-0" },
                React.createElement("p", { className: "text-sm font-semibold text-slate-900" }, sub.name),
                React.createElement("p", { className: "text-xs text-slate-400 mt-0.5" }, `Due ${sub.due}`)
              ),
              React.createElement("span", { className: "text-sm font-bold text-slate-900" }, `-$${sub.amt.toFixed(2)}`)
            )
          )
        )
      )
    )
  );
}

// ═══════════════════════════════════════════════════════════════════
// TAB B: SUBS + TIMELINE OVERLAY
// ═══════════════════════════════════════════════════════════════════
function SubsTab({ setSub }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const filters = ["All", "Ending Soon", "Entertainment", "Productivity"];

  let list = [...SUBS];
  if (filter === "Ending Soon") list.sort((a, b) => a.days - b.days);
  if (filter === "Entertainment") list = list.filter(s => s.cat === "Streaming");
  if (filter === "Productivity") list = list.filter(s => s.cat === "Productivity");
  if (search.trim()) list = list.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));

  return React.createElement("div", { className: "flex-1 overflow-y-auto scroll-area bg-slate-50 screen-fade" },
    React.createElement("div", { className: "px-5 pb-28" },
      React.createElement("h1", { className: "text-2xl font-bold text-slate-900 mt-4 mb-4" }, "Subscriptions"),
      // Search
      React.createElement("div", { className: "relative mb-4" },
        React.createElement("div", { className: "absolute left-4 top-1/2 -translate-y-1/2" }, React.createElement(LI, { name: "search", size: 18, color: "#94a3b8" })),
        React.createElement("input", {
          value: search, onChange: e => setSearch(e.target.value),
          placeholder: "Search subscriptions...",
          className: "w-full glass-light rounded-xl py-3 pl-12 pr-4 text-sm text-slate-700 placeholder-slate-400 border border-white/30 shadow-sm"
        })
      ),
      // Filters
      React.createElement("div", { className: "chip-scroll flex gap-2 mb-5 overflow-x-auto pb-1" },
        filters.map(f =>
          React.createElement("button", {
            key: f, onClick: () => setFilter(f),
            className: `shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
              filter === f ? "bg-slate-900 text-white shadow-md" : "bg-white text-slate-600 border border-slate-200"
            }`
          }, f)
        )
      ),
      // List
      React.createElement("div", { className: "space-y-3" },
        list.map(sub =>
          React.createElement("button", {
            key: sub.id, id: `sub-card-${sub.id}`,
            onClick: () => setSub(sub),
            className: "w-full bg-white rounded-2xl p-4 flex items-center gap-3.5 shadow-sm border border-white/50 hover:shadow-md active:scale-[0.99] transition-all text-left"
          },
            React.createElement(SubLogo, { sub, size: "h-11 w-11", text: "text-base" }),
            React.createElement("div", { className: "flex-1 min-w-0" },
              React.createElement("div", { className: "flex items-center gap-1.5" },
                React.createElement("p", { className: "text-sm font-bold text-slate-900" }, sub.name),
                sub.aiTip && React.createElement(LI, { name: "sparkles", size: 13, color: "#10b981", sw: 2 })
              ),
              React.createElement("p", { className: "text-xs text-slate-400 mt-0.5" }, `Due ${sub.due}`)
            ),
            React.createElement("div", { className: "text-right" },
              React.createElement("p", { className: "text-sm font-bold text-slate-900" }, `$${sub.amt.toFixed(2)}`),
              React.createElement("p", { className: "text-[10px] text-slate-400" }, "/mo")
            )
          )
        )
      ),
      list.length === 0 && React.createElement("div", { className: "text-center py-16 opacity-50" },
        React.createElement(LI, { name: "search-x", size: 40, color: "#cbd5e1", className: "mx-auto mb-3" }),
        React.createElement("p", { className: "text-sm text-slate-400" }, "No results found")
      )
    )
  );
}

// ── Timeline Overlay ──
function TimelineOverlay({ sub, onClose }) {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const now = new Date();
  const prev = new Date(now); prev.setMonth(prev.getMonth() - 1);
  const fut = new Date(now); fut.setMonth(now.getMonth() + 2);

  const nodes = [
    { date: `${months[prev.getMonth()]} 15`, label: "Previous Charge", st: "past" },
    { date: `${months[now.getMonth()]} 15`, label: "Next Charge", st: "current", amt: `$${sub.amt.toFixed(2)}` },
    { date: `${months[fut.getMonth()]} 15`, label: "Future Charge", st: "future" },
  ];

  return React.createElement("div", { className: "absolute inset-0 bg-white z-30 flex flex-col slide-up-full" },
    // Top bar
    React.createElement("div", { className: "shrink-0 flex items-center justify-between px-5 pt-4 pb-3" },
      React.createElement("button", { onClick: onClose, className: "h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition active:scale-95" },
        React.createElement(LI, { name: "chevron-left", size: 22, color: "#0f172a" })
      ),
      React.createElement("span", { className: "text-sm font-semibold text-emerald-500" }, "Manage")
    ),
    // Content
    React.createElement("div", { className: "flex-1 overflow-y-auto scroll-area px-5 pb-28" },
      // Hero
      React.createElement("div", { className: "flex flex-col items-center mt-2 mb-6" },
        React.createElement(SubLogo, { sub, size: "h-16 w-16", text: "text-2xl" }),
        React.createElement("h1", { className: "text-xl font-bold text-slate-900 mt-3" }, `${sub.name} ${sub.plan}`),
        React.createElement("p", { className: "text-3xl font-extrabold text-slate-900 mt-1 tracking-tight" }, `$${sub.amt.toFixed(2)}`),
        React.createElement("span", { className: "text-sm text-slate-400" }, " / mo")
      ),
      // AI Insight
      React.createElement("div", { className: "gradient-border rounded-2xl p-4 mb-6" },
        React.createElement("div", { className: "flex items-start gap-3" },
          React.createElement("div", { className: "h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 flex items-center justify-center shrink-0" },
            React.createElement(LI, { name: "sparkles", size: 18, color: "#10b981" })
          ),
          React.createElement("div", null,
            React.createElement("p", { className: "text-[11px] font-bold text-emerald-600 uppercase tracking-wider mb-1" }, "AI Insight"),
            React.createElement("p", { className: "text-sm text-slate-700 leading-relaxed" }, sub.insight)
          )
        )
      ),
      // Timeline
      React.createElement("div", { className: "mb-6" },
        React.createElement("p", { className: "text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-4" }, "Billing Cycle"),
        React.createElement("div", { className: "relative pl-8" },
          React.createElement("div", { className: "absolute left-[11px] top-2 bottom-2 w-0.5 bg-slate-200" }),
          nodes.map((nd, i) =>
            React.createElement("div", { key: i, className: `relative flex items-start gap-4 ${i < 2 ? "pb-8" : ""}` },
              React.createElement("div", {
                className: `absolute -left-8 top-0.5 h-6 w-6 rounded-full border-2 flex items-center justify-center ${
                  nd.st === "current" ? "border-emerald-500 bg-emerald-500 shadow-md shadow-emerald-500/30" :
                  nd.st === "past" ? "border-slate-300 bg-slate-300" : "border-slate-300 bg-white"
                }`
              }, nd.st === "current" && React.createElement("div", { className: "h-2 w-2 rounded-full bg-white" })),
              React.createElement("div", { className: "flex-1 flex items-start justify-between" },
                React.createElement("div", null,
                  React.createElement("p", { className: `text-sm ${nd.st === "current" ? "font-bold text-slate-900" : "text-slate-500"}` }, nd.label),
                  React.createElement("p", { className: "text-xs text-slate-400 mt-0.5" }, nd.date)
                ),
                nd.amt && React.createElement("p", { className: "text-sm font-bold text-slate-900" }, nd.amt)
              )
            )
          )
        )
      ),
      // Actions
      React.createElement("div", { className: "space-y-3 mb-6" },
        React.createElement("button", {
          className: "w-full bg-white rounded-2xl p-4 flex items-center gap-3.5 shadow-sm border border-slate-100 hover:shadow-md transition-all"
        },
          React.createElement("div", { className: "h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center" },
            React.createElement(LI, { name: "calendar-clock", size: 20, color: "#10b981" })
          ),
          React.createElement("div", { className: "flex-1 text-left" },
            React.createElement("p", { className: "text-sm font-semibold text-slate-900" }, "Set Calendar Routine"),
            React.createElement("p", { className: "text-xs text-slate-400" }, "Auto-pause schedule")
          ),
          React.createElement(LI, { name: "chevron-right", size: 18, color: "#cbd5e1" })
        )
      )
    ),
    // Cancel button
    React.createElement("div", { className: "shrink-0 px-5 py-4 pb-5 border-t border-slate-100 bg-white" },
      React.createElement("button", {
        id: "btn-cancel-sub",
        className: "w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3.5 rounded-full transition-all text-sm shadow-lg shadow-red-500/20 active:scale-[0.98]"
      }, "Cancel Subscription")
    )
  );
}

// ═══════════════════════════════════════════════════════════════════
// TAB C: CIRCLES
// ═══════════════════════════════════════════════════════════════════
function CirclesTab({ creating, setCreating }) {
  if (creating) {
    return React.createElement("div", { className: "flex-1 overflow-y-auto scroll-area bg-slate-50 screen-up" },
      React.createElement("div", { className: "px-5 pb-28" },
        React.createElement("div", { className: "flex items-center gap-3 mt-4 mb-6" },
          React.createElement("button", { onClick: () => setCreating(false), className: "h-10 w-10 rounded-full bg-white shadow-sm flex items-center justify-center" },
            React.createElement(LI, { name: "arrow-left", size: 20, color: "#0f172a" })
          ),
          React.createElement("h1", { className: "text-xl font-bold text-slate-900" }, "Create a Shared Circle")
        ),
        React.createElement("div", { className: "mb-5" },
          React.createElement("label", { className: "text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5 block" }, "Circle Name"),
          React.createElement("input", {
            placeholder: "e.g., Roommates",
            className: "w-full border border-slate-200 rounded-xl py-3.5 px-4 text-sm text-slate-900 placeholder-slate-400 transition-all bg-white"
          })
        ),
        React.createElement("div", { className: "mb-6" },
          React.createElement("label", { className: "text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5 block" }, "Add Members"),
          React.createElement("div", { className: "relative" },
            React.createElement("div", { className: "absolute left-4 top-1/2 -translate-y-1/2" }, React.createElement(LI, { name: "search", size: 18, color: "#94a3b8" })),
            React.createElement("input", {
              placeholder: "Search contacts...",
              className: "w-full border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-sm text-slate-900 placeholder-slate-400 transition-all bg-white"
            })
          )
        ),
        // Roster
        React.createElement("p", { className: "text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-3" }, "Added Members"),
        React.createElement("div", { className: "flex gap-4 mb-8" },
          [{ name: "Rahul", c: "#10b981" }, { name: "Anita", c: "#3b82f6" }, { name: "Priya", c: "#f59e0b" }].map((m, i) =>
            React.createElement("div", { key: i, className: "flex flex-col items-center gap-1" },
              React.createElement("div", { className: "h-12 w-12 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-md", style: { background: m.c } }, m.name[0]),
              React.createElement("span", { className: "text-[11px] text-slate-500 font-medium" }, m.name)
            )
          )
        ),
        React.createElement("button", {
          onClick: () => setCreating(false),
          className: "w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold py-4 rounded-full shadow-lg shadow-emerald-500/25 active:scale-[0.98] transition-all"
        }, "Calculate Split & Save")
      )
    );
  }

  return React.createElement("div", { className: "flex-1 overflow-y-auto scroll-area bg-slate-50 screen-fade" },
    React.createElement("div", { className: "px-5 pb-28" },
      React.createElement("h1", { className: "text-2xl font-bold text-slate-900 mt-4 mb-4" }, "Circles"),
      // AI Insight
      React.createElement("div", { className: "gradient-border rounded-2xl p-4 mb-5" },
        React.createElement("div", { className: "flex items-center gap-3" },
          React.createElement("div", { className: "h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 flex items-center justify-center shrink-0" },
            React.createElement(LI, { name: "sparkles", size: 18, color: "#10b981" })
          ),
          React.createElement("div", null,
            React.createElement("p", { className: "text-sm font-semibold text-slate-900" }, "Combine Spotify plans"),
            React.createElement("p", { className: "text-xs text-slate-500 mt-0.5" }, "Switch to Family Plan to save $5/mo per person.")
          )
        )
      ),
      // Group cards
      [
        { name: "Netflix Family", members: 4, total: "$22.99", split: "$5.75/person", colors: ["#E50914","#3b82f6","#f59e0b","#ec4899"] },
        { name: "YouTube Premium", members: 3, total: "$22.99", split: "$7.66/person", colors: ["#FF0000","#10b981","#8b5cf6"] }
      ].map((g, i) =>
        React.createElement("div", { key: i, className: "bg-white rounded-2xl p-4 shadow-sm mb-3 border border-white/50" },
          React.createElement("div", { className: "flex items-center justify-between mb-3" },
            React.createElement("div", null,
              React.createElement("p", { className: "text-sm font-bold text-slate-900" }, g.name),
              React.createElement("p", { className: "text-xs text-slate-400" }, `${g.members} members · ${g.split}`)
            ),
            React.createElement("div", { className: "flex -space-x-2" },
              g.colors.map((c, j) =>
                React.createElement("div", { key: j, className: "h-7 w-7 rounded-full border-2 border-white", style: { background: c } })
              )
            )
          ),
          React.createElement("div", { className: "flex items-center justify-between pt-2 border-t border-slate-100" },
            React.createElement("span", { className: "text-xs text-slate-400" }, "Total"),
            React.createElement("span", { className: "text-sm font-bold text-slate-900" }, g.total)
          )
        )
      ),
      // Create button
      React.createElement("button", {
        id: "btn-create-circle",
        onClick: () => setCreating(true),
        className: "w-full border-2 border-dashed border-slate-300 rounded-2xl py-8 flex flex-col items-center gap-2 hover:border-emerald-500 hover:bg-emerald-50/30 transition-all mt-3"
      },
        React.createElement("div", { className: "h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center" },
          React.createElement(LI, { name: "plus", size: 24, color: "#94a3b8" })
        ),
        React.createElement("p", { className: "text-sm font-semibold text-slate-500" }, "+ Create New Circle")
      )
    )
  );
}

// ═══════════════════════════════════════════════════════════════════
// TAB D: AI AGENT CHAT
// ═══════════════════════════════════════════════════════════════════
function AITab() {
  const scrollRef = useRef(null);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState([
    { from: "ai", text: "Hi Rahul 👋 I'm your AI Financial Concierge. I noticed you haven't used Adobe CC in 3 weeks. Should I bypass their dark pattern cancellation and handle it for you?" },
    { from: "user", text: "Yes, cancel it for me." },
    { from: "ai", text: "Done ✅ Cancellation email sent to Adobe. They require a 4-step process, but I navigated it automatically. You just saved $54.99/month!" },
    { from: "ai", text: "I also found that switching Spotify to a Student plan could save you 45%. Want me to look into that?" },
  ]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [msgs]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMsgs(prev => [...prev, { from: "user", text: userMsg }]);
    // Simulate AI response
    setTimeout(() => {
      setMsgs(prev => [...prev, {
        from: "ai",
        text: "I'll look into that right away. Give me a moment to analyze your options and find the best deal... 🔍"
      }]);
    }, 1200);
  };

  return React.createElement("div", { className: "flex-1 flex flex-col bg-slate-50 screen-fade" },
    // Header
    React.createElement("div", { className: "shrink-0 px-5 pt-3 pb-3" },
      React.createElement("h1", { className: "text-xl font-bold text-slate-900" }, "AI Agent"),
      React.createElement("p", { className: "text-xs text-slate-500" }, "Your financial concierge")
    ),

    // Messages
    React.createElement("div", {
      ref: scrollRef,
      className: "flex-1 overflow-y-auto scroll-area px-5 pb-4"
    },
      ...msgs.map((m, i) =>
        m.from === "ai"
          ? React.createElement("div", { key: i, className: "flex items-start gap-2.5 mb-4 max-w-[85%]" },
              React.createElement("div", { className: "h-8 w-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shrink-0 mt-1 shadow-sm" },
                React.createElement(LI, { name: "sparkles", size: 14, color: "#fff", sw: 2 })
              ),
              React.createElement("div", { className: "glass-light rounded-2xl chat-ai p-3.5 shadow-sm" },
                React.createElement("p", { className: "text-sm text-slate-700 leading-relaxed" }, m.text)
              )
            )
          : React.createElement("div", { key: i, className: "flex justify-end mb-4" },
              React.createElement("div", { className: "bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl chat-user p-3.5 max-w-[80%] shadow-md shadow-emerald-500/15" },
                React.createElement("p", { className: "text-sm text-white leading-relaxed" }, m.text)
              )
            )
      )
    ),

    // Input bar
    React.createElement("div", { className: "shrink-0 bg-white border-t border-slate-200 px-4 py-3 flex items-center gap-2" },
      React.createElement("button", { className: "h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0 hover:bg-slate-200 transition" },
        React.createElement(LI, { name: "mic", size: 20, color: "#64748b" })
      ),
      React.createElement("input", {
        value: input, onChange: e => setInput(e.target.value),
        onKeyDown: e => { if (e.key === "Enter") send(); },
        placeholder: "Ask your financial concierge...",
        className: "flex-1 bg-slate-100 rounded-full py-2.5 px-4 text-sm text-slate-700 placeholder-slate-400 outline-none focus:ring-2 focus:ring-emerald-500/20 transition"
      }),
      React.createElement("button", {
        onClick: send,
        className: "h-10 w-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shrink-0 shadow-md shadow-emerald-500/20 hover:shadow-emerald-500/40 transition active:scale-95"
      },
        React.createElement(LI, { name: "send", size: 18, color: "#fff", sw: 2 })
      )
    )
  );
}

// ═══════════════════════════════════════════════════════════════════
// APP ROOT
// ═══════════════════════════════════════════════════════════════════
function App() {
  const [currentScreen, setCurrentScreen] = useState("splash");
  const [activeTab, setActiveTab] = useState("home");
  const [selectedSub, setSelectedSub] = useState(null);
  const [isCreatingCircle, setIsCreatingCircle] = useState(false);

  const shell = (...children) =>
    React.createElement("div", {
      className: "max-w-md mx-auto h-screen bg-white flex flex-col overflow-hidden relative shadow-2xl"
    }, ...children);

  // ── Onboarding ──
  if (currentScreen === "splash") return shell(React.createElement(Splash, { onDone: () => setCurrentScreen("auth") }));
  if (currentScreen === "auth") return shell(React.createElement(AuthScreen, { onNext: () => setCurrentScreen("info") }));
  if (currentScreen === "info") return shell(React.createElement(InfoScreen, { onNext: () => setCurrentScreen("sync") }));
  if (currentScreen === "sync") return shell(React.createElement(SyncScreen, { onNext: () => setCurrentScreen("goals") }));
  if (currentScreen === "goals") return shell(React.createElement(GoalsScreen, { onNext: () => setCurrentScreen("focus") }));
  if (currentScreen === "focus") return shell(React.createElement(FocusScreen, { onNext: () => setCurrentScreen("loading") }));
  if (currentScreen === "loading") return shell(React.createElement(LoadingScreen, { onDone: () => setCurrentScreen("app") }));

  // ── Main App ──
  let tabContent;
  switch (activeTab) {
    case "home": tabContent = React.createElement(HomeTab, { setSub: setSelectedSub, setTab: setActiveTab }); break;
    case "subs": tabContent = React.createElement(SubsTab, { setSub: setSelectedSub }); break;
    case "circles": tabContent = React.createElement(CirclesTab, { creating: isCreatingCircle, setCreating: setIsCreatingCircle }); break;
    case "ai": tabContent = React.createElement(AITab); break;
    default: tabContent = React.createElement(HomeTab, { setSub: setSelectedSub, setTab: setActiveTab }); break;
  }

  return shell(
    React.createElement(TopHeader),
    tabContent,
    // FAB (hidden on AI tab)
    activeTab !== "ai" && React.createElement("button", {
      id: "fab-add",
      onClick: () => setActiveTab("subs"),
      className: "absolute bottom-24 right-6 h-14 w-14 rounded-full bg-slate-900 text-white flex items-center justify-center fab-shadow z-10 hover:bg-slate-800 active:scale-90 transition-all"
    }, React.createElement(LI, { name: "plus", size: 24, color: "#fff", sw: 2.5 })),
    React.createElement(BottomNav, { active: activeTab, setActive: setActiveTab, setSub: setSelectedSub }),
    // Timeline overlay
    selectedSub && React.createElement(TimelineOverlay, { sub: selectedSub, onClose: () => setSelectedSub(null) })
  );
}

// ─── Mount ─────────────────────────────────────────────────────────
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(App));
