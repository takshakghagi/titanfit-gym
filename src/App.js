import { useState, useEffect } from "react";

const COLORS = {
  obsidian: "#0A0A0F",
  charcoal: "#111118",
  steel: "#1A1A26",
  iron: "#252535",
  copper: "#C8622A",
  flame: "#E8773A",
  ember: "#FF9A5C",
  gold: "#D4A017",
  silver: "#A0A8C0",
  white: "#F0F2FF",
  mist: "#8090B0",
};

const plans = [
  {
    name: "Iron",
    price: "₹999",
    period: "/month",
    features: ["Gym Floor Access", "Locker Room", "Basic Equipment", "1 Guest Pass/Month"],
    highlight: false,
  },
  {
    name: "Steel",
    price: "₹1,899",
    period: "/month",
    features: ["Everything in Iron", "Group Classes", "Personal Trainer (2x/week)", "Nutrition Consultation", "Unlimited Guest Passes"],
    highlight: true,
  },
  {
    name: "Titan",
    price: "₹3,499",
    period: "/month",
    features: ["Everything in Steel", "24/7 Access", "Dedicated Coach", "Custom Meal Plans", "Priority Booking", "Spa & Recovery Zone"],
    highlight: false,
  },
];

const trainers = [
  { name: "Arjun Mehta", role: "Strength & Conditioning", exp: "8 Years", img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=500&fit=crop&crop=face" },
  { name: "Priya Sharma", role: "Yoga & Flexibility", exp: "6 Years", img: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=500&fit=crop&crop=face" },
  { name: "Ravi Kumar", role: "HIIT & Cardio", exp: "10 Years", img: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&h=500&fit=crop&crop=face" },
  { name: "Sneha Rao", role: "CrossFit & Boxing", exp: "5 Years", img: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=400&h=500&fit=crop&crop=face" },
];

const stats = [
  { value: "2,400+", label: "Active Members" },
  { value: "18+", label: "Expert Trainers" },
  { value: "50+", label: "Classes / Week" },
  { value: "7", label: "Years of Excellence" },
];

const classes = [
  { name: "Power Lifting", time: "6:00 AM", duration: "60 min", trainer: "Arjun Mehta", slots: 4 },
  { name: "Morning Yoga", time: "7:00 AM", duration: "45 min", trainer: "Priya Sharma", slots: 8 },
  { name: "HIIT Blast", time: "8:00 AM", duration: "45 min", trainer: "Ravi Kumar", slots: 2 },
  { name: "Boxing Basics", time: "5:00 PM", duration: "60 min", trainer: "Sneha Rao", slots: 6 },
  { name: "Evening CrossFit", time: "6:30 PM", duration: "75 min", trainer: "Sneha Rao", slots: 5 },
  { name: "Zumba Party", time: "7:30 PM", duration: "45 min", trainer: "Priya Sharma", slots: 10 },
];

const galleryImgs = [
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop",
];

const testimonials = [
  { name: "Rahul Verma", result: "Lost 18 kg in 5 months", text: "TitanFit completely transformed my life. The coaches are incredible and the atmosphere is electric every single morning.", avatar: "RV" },
  { name: "Nisha Patel", result: "Gained 8 kg muscle", text: "Best investment I ever made. The personalized training and nutrition plans here are on another level.", avatar: "NP" },
  { name: "Amit Joshi", result: "Marathon ready in 3 months", text: "From couch to marathon — TitanFit made it happen. The trainers believed in me even when I didn't.", avatar: "AJ" },
];

const navItems = ["Home", "Classes", "Trainers", "Pricing", "Gallery", "Contact"];

export default function GymWebsite() {
  const [activeNav, setActiveNav] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", goal: "" });
  const [submitted, setSubmitted] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial(p => (p + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveNav(id);
    setMenuOpen(false);
  };

  const handleSubmit = () => {
    if (formData.name && formData.email) {
      setSubmitted(true);
    }
  };

  const navBg = scrollY > 60
    ? "rgba(10,10,15,0.97)"
    : "transparent";

  return (
    <div style={{ background: COLORS.obsidian, color: COLORS.white, fontFamily: "'Rajdhani', sans-serif", minHeight: "100vh", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@300;400;500;600;700&family=Bebas+Neue&display=swap" rel="stylesheet" />

      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0A0A0F; }
        ::-webkit-scrollbar-thumb { background: #C8622A; border-radius: 2px; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes slideIn { from { opacity: 0; transform: translateX(-30px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes glow { 0%,100% { box-shadow: 0 0 20px rgba(200,98,42,0.3); } 50% { box-shadow: 0 0 40px rgba(200,98,42,0.6); } }
        .nav-link { color: #A0A8C0; text-decoration: none; font-size: 15px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; padding: 8px 0; transition: color 0.3s; cursor: pointer; border: none; background: none; }
        .nav-link:hover, .nav-link.active { color: #E8773A; }
        .btn-primary { background: linear-gradient(135deg, #C8622A, #E8773A); color: white; border: none; padding: 14px 36px; font-family: 'Rajdhani', sans-serif; font-size: 16px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%); transition: all 0.3s; }
        .btn-primary:hover { background: linear-gradient(135deg, #E8773A, #FF9A5C); transform: translateY(-2px); }
        .btn-outline { background: transparent; color: #E8773A; border: 1.5px solid #E8773A; padding: 12px 32px; font-family: 'Rajdhani', sans-serif; font-size: 15px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%); transition: all 0.3s; }
        .btn-outline:hover { background: rgba(200,98,42,0.15); }
        .section-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(42px, 7vw, 80px); line-height: 0.9; letter-spacing: 3px; }
        .card-hover { transition: transform 0.3s, box-shadow 0.3s; }
        .card-hover:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(200,98,42,0.2); }
        .tag { display: inline-block; background: rgba(200,98,42,0.15); color: #E8773A; font-size: 12px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; padding: 6px 16px; border-left: 2px solid #E8773A; margin-bottom: 16px; }
        .input-field { width: 100%; background: rgba(255,255,255,0.04); border: 1px solid rgba(160,168,192,0.2); color: #F0F2FF; padding: 14px 18px; font-family: 'Rajdhani', sans-serif; font-size: 15px; outline: none; transition: border-color 0.3s; }
        .input-field:focus { border-color: #C8622A; }
        .input-field::placeholder { color: #8090B0; }
        .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; }
        .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 24px; }
        .grid-4 { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; }
        .divider { width: 60px; height: 3px; background: linear-gradient(90deg, #C8622A, #FF9A5C); margin: 20px 0 32px; }
      `}</style>

      {/* NAVBAR */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, background: navBg, borderBottom: scrollY > 60 ? "1px solid rgba(200,98,42,0.15)" : "none", transition: "all 0.4s", padding: "0 5%" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#C8622A,#E8773A)", clipPath: "polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "white", fontWeight: 900, fontSize: 14 }}>T</span>
            </div>
            <div>
              <div style={{ fontFamily: "'Bebas Neue'", fontSize: 24, letterSpacing: 3, lineHeight: 1 }}>TITANFIT</div>
              <div style={{ fontSize: 9, color: COLORS.mist, letterSpacing: 3, textTransform: "uppercase" }}>Elite Performance Gym</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="desktop-nav">
            {navItems.map(n => (
              <button key={n} className={`nav-link ${activeNav === n ? "active" : ""}`} onClick={() => scrollTo(n)}>{n}</button>
            ))}
            <button className="btn-primary" style={{ padding: "10px 24px", fontSize: 13 }} onClick={() => scrollTo("Contact")}>Join Now</button>
          </div>

          <button onClick={() => setMenuOpen(p => !p)} style={{ display: "none", background: "none", border: "none", color: COLORS.white, fontSize: 28, cursor: "pointer" }} className="mobile-menu-btn">☰</button>
        </div>
        {menuOpen && (
          <div style={{ background: COLORS.charcoal, padding: "20px 0", borderTop: "1px solid rgba(200,98,42,0.2)" }}>
            {navItems.map(n => (
              <button key={n} className="nav-link" style={{ display: "block", padding: "12px 24px", width: "100%", textAlign: "left" }} onClick={() => scrollTo(n)}>{n}</button>
            ))}
          </div>
        )}
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>

      {/* HERO */}
      <section id="Home" ref={heroRef} style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&h=900&fit=crop')", backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.25)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(10,10,15,0.9) 50%, rgba(200,98,42,0.08) 100%)" }} />

        <div style={{ position: "relative", zIndex: 1, padding: "120px 5% 80px", maxWidth: 900 }}>
          <div className="tag" style={{ animation: "fadeUp 0.6s ease both" }}>Pune's Premier Fitness Destination</div>
          <h1 className="section-title" style={{ fontSize: "clamp(60px, 12vw, 130px)", animation: "fadeUp 0.8s ease 0.1s both" }}>
            FORGE YOUR<br />
            <span style={{ color: COLORS.copper }}>BEST SELF</span>
          </h1>
          <p style={{ color: COLORS.silver, fontSize: "clamp(16px, 2vw, 20px)", maxWidth: 520, lineHeight: 1.7, margin: "24px 0 40px", animation: "fadeUp 0.8s ease 0.2s both", fontWeight: 300 }}>
            Where iron meets ambition. Train with elite coaches, push past every limit, and become the strongest version of yourself.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", animation: "fadeUp 0.8s ease 0.3s both" }}>
            <button className="btn-primary" onClick={() => scrollTo("Contact")}>Start Free Trial</button>
            <button className="btn-outline" onClick={() => scrollTo("Classes")}>View Schedule</button>
          </div>

          <div style={{ display: "flex", gap: 48, marginTop: 72, flexWrap: "wrap", animation: "fadeUp 0.8s ease 0.5s both" }}>
            {stats.map(s => (
              <div key={s.label}>
                <div style={{ fontFamily: "'Bebas Neue'", fontSize: 48, color: COLORS.flame, lineHeight: 1 }}>{s.value}</div>
                <div style={{ color: COLORS.mist, fontSize: 13, letterSpacing: 2, textTransform: "uppercase", marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: "absolute", right: "5%", bottom: 60, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, animation: "fadeUp 1s ease 0.8s both" }}>
          <span style={{ color: COLORS.mist, fontSize: 11, letterSpacing: 3, textTransform: "uppercase", writingMode: "vertical-rl" }}>Scroll</span>
          <div style={{ width: 1, height: 60, background: "linear-gradient(180deg, #C8622A, transparent)" }} />
        </div>
      </section>

      {/* ABOUT / FEATURES */}
      <section style={{ padding: "100px 5%", background: COLORS.charcoal }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <div className="tag">Why Choose TitanFit</div>
            <h2 className="section-title">BUILT FOR<br /><span style={{ color: COLORS.copper }}>CHAMPIONS</span></h2>
            <div className="divider" />
            <p style={{ color: COLORS.silver, lineHeight: 1.8, fontSize: 16, marginBottom: 40, fontWeight: 300 }}>
              TitanFit isn't just a gym — it's a forge. We combine cutting-edge equipment, science-backed training, and a community of warriors who push each other to greatness every single day.
            </p>
            {[
              { icon: "⚡", title: "State-of-Art Equipment", desc: "Premium machines & free weights from the world's top brands" },
              { icon: "🎯", title: "Personalised Programs", desc: "Custom plans tailored to your body type, goals, and schedule" },
              { icon: "🔥", title: "Expert Coaching", desc: "18+ certified trainers with international competition experience" },
              { icon: "🛡️", title: "Recovery & Wellness", desc: "Dedicated recovery zone with steam, sauna & physiotherapy" },
            ].map(f => (
              <div key={f.title} style={{ display: "flex", gap: 16, marginBottom: 24 }} className="card-hover">
                <div style={{ width: 48, height: 48, background: "rgba(200,98,42,0.12)", border: "1px solid rgba(200,98,42,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{f.icon}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16, letterSpacing: 1, marginBottom: 4 }}>{f.title}</div>
                  <div style={{ color: COLORS.mist, fontSize: 14 }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ position: "relative" }}>
            <img src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&h=700&fit=crop" alt="Gym" style={{ width: "100%", height: 550, objectFit: "cover", display: "block" }} />
            <div style={{ position: "absolute", bottom: -20, left: -20, background: "linear-gradient(135deg,#C8622A,#E8773A)", padding: "24px 32px", animation: "glow 3s ease infinite" }}>
              <div style={{ fontFamily: "'Bebas Neue'", fontSize: 48, lineHeight: 1 }}>4.9★</div>
              <div style={{ fontSize: 12, letterSpacing: 2, textTransform: "uppercase" }}>Google Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* CLASSES */}
      <section id="Classes" style={{ padding: "100px 5%", background: COLORS.obsidian }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="tag">Weekly Schedule</div>
          <h2 className="section-title">TODAY'S <span style={{ color: COLORS.copper }}>CLASSES</span></h2>
          <div className="divider" style={{ margin: "20px auto 0" }} />
        </div>
        <div className="grid-2">
          {classes.map((c, i) => (
            <div key={i} className="card-hover" style={{ background: COLORS.steel, border: "1px solid rgba(160,168,192,0.08)", padding: "24px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", borderLeft: "3px solid #C8622A" }}>
              <div>
                <div style={{ fontFamily: "'Bebas Neue'", fontSize: 22, letterSpacing: 2, marginBottom: 6 }}>{c.name}</div>
                <div style={{ color: COLORS.mist, fontSize: 13 }}>Trainer: <span style={{ color: COLORS.silver }}>{c.trainer}</span></div>
                <div style={{ color: COLORS.mist, fontSize: 13 }}>{c.duration}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: "'Bebas Neue'", fontSize: 32, color: COLORS.flame }}>{c.time}</div>
                <div style={{ fontSize: 12, color: c.slots < 4 ? "#E8773A" : COLORS.mist, letterSpacing: 1 }}>{c.slots} slots left</div>
                <button className="btn-outline" style={{ marginTop: 10, padding: "8px 20px", fontSize: 12 }}>Book</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TRAINERS */}
      <section id="Trainers" style={{ padding: "100px 5%", background: COLORS.charcoal }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="tag">Meet The Team</div>
          <h2 className="section-title">ELITE <span style={{ color: COLORS.copper }}>COACHES</span></h2>
          <div className="divider" style={{ margin: "20px auto 0" }} />
        </div>
        <div className="grid-4">
          {trainers.map((t, i) => (
            <div key={i} className="card-hover" style={{ background: COLORS.steel, overflow: "hidden" }}>
              <div style={{ position: "relative", overflow: "hidden" }}>
                <img src={t.img} alt={t.name} style={{ width: "100%", height: 280, objectFit: "cover", display: "block", transition: "transform 0.5s" }} onMouseEnter={e => e.target.style.transform = "scale(1.08)"} onMouseLeave={e => e.target.style.transform = "scale(1)"} />
                <div style={{ position: "absolute", top: 14, right: 14, background: "rgba(200,98,42,0.9)", padding: "4px 12px", fontSize: 11, fontWeight: 700, letterSpacing: 2 }}>{t.exp}</div>
              </div>
              <div style={{ padding: "20px 24px 24px" }}>
                <div style={{ fontFamily: "'Bebas Neue'", fontSize: 22, letterSpacing: 2, marginBottom: 4 }}>{t.name}</div>
                <div style={{ color: COLORS.flame, fontSize: 13, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>{t.role}</div>
                <div style={{ width: 30, height: 2, background: COLORS.copper, margin: "12px 0" }} />
                <button className="btn-outline" style={{ width: "100%", marginTop: 8, fontSize: 12 }}>View Profile</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="Pricing" style={{ padding: "100px 5%", background: COLORS.obsidian }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="tag">Membership Plans</div>
          <h2 className="section-title">CHOOSE YOUR <span style={{ color: COLORS.copper }}>PATH</span></h2>
          <div className="divider" style={{ margin: "20px auto 0" }} />
        </div>
        <div className="grid-3" style={{ maxWidth: 1000, margin: "0 auto" }}>
          {plans.map((p, i) => (
            <div key={i} className="card-hover" style={{ background: p.highlight ? "linear-gradient(160deg,#1A1A26,#252535)"  : COLORS.steel, border: p.highlight ? "1.5px solid #C8622A" : "1px solid rgba(160,168,192,0.08)", padding: "40px 32px", position: "relative", animation: `fadeUp 0.6s ease ${i * 0.15}s both` }}>
              {p.highlight && <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: "linear-gradient(90deg,#C8622A,#E8773A)", padding: "6px 24px", fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", whiteSpace: "nowrap" }}>Most Popular</div>}
              <div style={{ fontFamily: "'Bebas Neue'", fontSize: 32, letterSpacing: 4, marginBottom: 8 }}>{p.name}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 28 }}>
                <span style={{ fontFamily: "'Bebas Neue'", fontSize: 56, color: p.highlight ? COLORS.flame : COLORS.white }}>{p.price}</span>
                <span style={{ color: COLORS.mist, fontSize: 14 }}>{p.period}</span>
              </div>
              <div style={{ borderTop: "1px solid rgba(160,168,192,0.1)", paddingTop: 24, marginBottom: 32 }}>
                {p.features.map(f => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                    <div style={{ width: 20, height: 20, background: "rgba(200,98,42,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ color: COLORS.flame, fontSize: 12 }}>✓</span>
                    </div>
                    <span style={{ color: COLORS.silver, fontSize: 14 }}>{f}</span>
                  </div>
                ))}
              </div>
              <button className={p.highlight ? "btn-primary" : "btn-outline"} style={{ width: "100%" }} onClick={() => scrollTo("Contact")}>Get Started</button>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="Gallery" style={{ padding: "100px 5%", background: COLORS.charcoal }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="tag">Inside TitanFit</div>
          <h2 className="section-title">OUR <span style={{ color: COLORS.copper }}>WORLD</span></h2>
          <div className="divider" style={{ margin: "20px auto 0" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "repeat(2, 250px)", gap: 12 }}>
          {galleryImgs.map((src, i) => (
            <div key={i} className="card-hover" style={{ overflow: "hidden", gridColumn: i === 0 ? "span 2" : i === 3 ? "span 2" : "span 1", position: "relative" }}>
              <img src={src} alt={`Gallery ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.5s, filter 0.5s", filter: "brightness(0.75)" }} onMouseEnter={e => { e.currentTarget.querySelector("img") || (e.target.style.transform = "scale(1.08)"); e.target.style.filter = "brightness(1)"; }} onMouseLeave={e => { e.target.style.transform = "scale(1)"; e.target.style.filter = "brightness(0.75)"; }} />
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "100px 5%", background: COLORS.obsidian }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="tag">Success Stories</div>
          <h2 className="section-title">REAL <span style={{ color: COLORS.copper }}>RESULTS</span></h2>
          <div className="divider" style={{ margin: "20px auto 0" }} />
        </div>
        <div style={{ maxWidth: 700, margin: "0 auto", position: "relative" }}>
          {testimonials.map((t, i) => (
            <div key={i} style={{ display: i === activeTestimonial ? "block" : "none", background: COLORS.steel, padding: "48px 48px 40px", borderLeft: "4px solid #C8622A", animation: "slideIn 0.5s ease" }}>
              <div style={{ fontFamily: "'Bebas Neue'", fontSize: 28, color: COLORS.flame, marginBottom: 12 }}>{t.result}</div>
              <p style={{ color: COLORS.silver, fontSize: 18, lineHeight: 1.7, fontStyle: "italic", marginBottom: 32, fontWeight: 300 }}>"{t.text}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 52, height: 52, background: "linear-gradient(135deg,#C8622A,#E8773A)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 16 }}>{t.avatar}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{t.name}</div>
                  <div style={{ color: COLORS.mist, fontSize: 13 }}>TitanFit Member</div>
                </div>
              </div>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 24 }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActiveTestimonial(i)} style={{ width: i === activeTestimonial ? 32 : 10, height: 10, background: i === activeTestimonial ? COLORS.flame : "rgba(200,98,42,0.3)", border: "none", cursor: "pointer", transition: "all 0.3s" }} />
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="Contact" style={{ padding: "100px 5%", background: COLORS.charcoal }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
          <div>
            <div className="tag">Get In Touch</div>
            <h2 className="section-title">START YOUR<br /><span style={{ color: COLORS.copper }}>JOURNEY</span></h2>
            <div className="divider" />
            <p style={{ color: COLORS.silver, lineHeight: 1.8, fontSize: 16, marginBottom: 40, fontWeight: 300 }}>
              Ready to transform your body and mind? Book a free trial session and experience TitanFit firsthand.
            </p>
            {[
              { icon: "📍", label: "Location", value: "Kalyani Nagar, Pune 411006" },
              { icon: "📞", label: "Phone", value: "+91 98765 43210" },
              { icon: "✉️", label: "Email", value: "hello@titanfitpune.com" },
              { icon: "🕐", label: "Hours", value: "Mon–Sat: 5am–10pm | Sun: 6am–8pm" },
            ].map(c => (
              <div key={c.label} style={{ display: "flex", gap: 16, marginBottom: 20, alignItems: "flex-start" }}>
                <span style={{ fontSize: 20, marginTop: 2 }}>{c.icon}</span>
                <div>
                  <div style={{ color: COLORS.flame, fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 2 }}>{c.label}</div>
                  <div style={{ color: COLORS.silver, fontSize: 15 }}>{c.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: COLORS.steel, padding: 40, border: "1px solid rgba(200,98,42,0.15)" }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontFamily: "'Bebas Neue'", fontSize: 64, color: COLORS.flame }}>DONE!</div>
                <p style={{ color: COLORS.silver, marginTop: 12, fontSize: 16 }}>Your free trial is booked. We'll call you within 2 hours!</p>
                <button className="btn-primary" style={{ marginTop: 24 }} onClick={() => setSubmitted(false)}>Book Another</button>
              </div>
            ) : (
              <>
                <h3 style={{ fontFamily: "'Bebas Neue'", fontSize: 28, letterSpacing: 3, marginBottom: 24 }}>FREE TRIAL SESSION</h3>
                <div style={{ display: "grid", gap: 16 }}>
                  <input className="input-field" placeholder="Full Name *" value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} />
                  <input className="input-field" type="email" placeholder="Email Address *" value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} />
                  <input className="input-field" placeholder="Phone Number" value={formData.phone} onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))} />
                  <select className="input-field" value={formData.goal} onChange={e => setFormData(p => ({ ...p, goal: e.target.value }))} style={{ background: "rgba(255,255,255,0.04)" }}>
                    <option value="" style={{ background: "#1A1A26" }}>Select Your Goal</option>
                    <option value="weight-loss" style={{ background: "#1A1A26" }}>Weight Loss</option>
                    <option value="muscle" style={{ background: "#1A1A26" }}>Build Muscle</option>
                    <option value="fitness" style={{ background: "#1A1A26" }}>General Fitness</option>
                    <option value="sport" style={{ background: "#1A1A26" }}>Sports Training</option>
                  </select>
                  <button className="btn-primary" style={{ marginTop: 8, fontSize: 16 }} onClick={handleSubmit}>Book Free Trial →</button>
                </div>
                <p style={{ color: COLORS.mist, fontSize: 12, marginTop: 16, textAlign: "center", letterSpacing: 1 }}>No credit card required. Cancel anytime.</p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: COLORS.obsidian, borderTop: "1px solid rgba(200,98,42,0.15)", padding: "60px 5% 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: 32, letterSpacing: 4, marginBottom: 16 }}>TITANFIT</div>
            <p style={{ color: COLORS.mist, fontSize: 14, lineHeight: 1.8, maxWidth: 280, fontWeight: 300 }}>
              Pune's most elite fitness destination. Where ordinary people achieve extraordinary results.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
              {["📱", "📸", "▶️", "💼"].map((icon, i) => (
                <div key={i} style={{ width: 38, height: 38, background: "rgba(200,98,42,0.1)", border: "1px solid rgba(200,98,42,0.2)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 16, transition: "all 0.3s" }}>
                  {icon}
                </div>
              ))}
            </div>
          </div>
          {[
            { title: "Quick Links", links: ["Home", "Classes", "Trainers", "Pricing", "Gallery"] },
            { title: "Services", links: ["Personal Training", "Group Classes", "Nutrition Plans", "Recovery Zone", "Online Coaching"] },
            { title: "Support", links: ["FAQ", "Contact Us", "Membership Terms", "Privacy Policy", "Careers"] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontFamily: "'Bebas Neue'", fontSize: 18, letterSpacing: 3, marginBottom: 20, color: COLORS.flame }}>{col.title}</div>
              {col.links.map(link => (
                <div key={link} style={{ color: COLORS.mist, fontSize: 14, marginBottom: 10, cursor: "pointer", transition: "color 0.3s" }} onMouseEnter={e => e.target.style.color = "#E8773A"} onMouseLeave={e => e.target.style.color = COLORS.mist}>{link}</div>
              ))}
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(160,168,192,0.08)", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div style={{ color: COLORS.mist, fontSize: 13 }}>© 2025 TitanFit. All rights reserved.</div>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: COLORS.mist, fontSize: 12, letterSpacing: 2 }}>DESIGNED & DEVELOPED BY</div>
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: 18, letterSpacing: 3, color: COLORS.flame }}>TAKSHAK GHAGI</div>
            <div style={{ color: "#A0A8C0", fontSize: 11, letterSpacing: 3, textTransform: "uppercase" }}>TG Tech Solution</div>
          </div>
          <div style={{ color: COLORS.mist, fontSize: 13 }}>Kalyani Nagar, Pune 411006</div>
        </div>
      </footer>
    </div>
  );
}
