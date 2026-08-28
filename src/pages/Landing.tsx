import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const services = [
  {
    icon: "✂️",
    title: "Precision Cut",
    desc: "Classic and modern cuts tailored to your style. Every line clean, every fade flawless.",
    price: "From $35",
  },
  {
    icon: "🪒",
    title: "Hot Towel Shave",
    desc: "Traditional straight-razor shave with hot towel treatment. The pinnacle of grooming.",
    price: "From $45",
  },
  {
    icon: "🧔",
    title: "Beard Sculpt",
    desc: "Shape, define and condition your beard with precision tools and premium products.",
    price: "From $30",
  },
  {
    icon: "💈",
    title: "Cut & Beard Combo",
    desc: "The full experience — haircut paired with beard sculpt for a complete transformation.",
    price: "From $60",
  },
  {
    icon: "🧴",
    title: "Scalp Treatment",
    desc: "Deep cleanse and revitalise with our signature scalp massage and conditioning ritual.",
    price: "From $25",
  },
  {
    icon: "👦",
    title: "Kids Cut",
    desc: "Patient, friendly cuts for the little ones. Makes every visit something to look forward to.",
    price: "From $20",
  },
];

const testimonials = [
  {
    name: "Marcus D.",
    handle: "@marcusd",
    text: "Best barber in the city, hands down. I've been coming here for two years and I've never walked out disappointed. The hot towel shave is worth every penny.",
    stars: 5,
  },
  {
    name: "Jamie R.",
    handle: "@jamierocks",
    text: "The attention to detail is insane. They actually listen to what you want and deliver something even better. The vibe in the shop is next level.",
    stars: 5,
  },
  {
    name: "Chris A.",
    handle: "@chrisatl",
    text: "Switched over after years with my old barber and I'm kicking myself for not doing it sooner. Consistent, clean, and worth every dollar.",
    stars: 5,
  },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1519145897500-869c40ccb024?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1504703395950-b89145a5425b?w=600&h=600&fit=crop",
];

const pricingPlans = [
  {
    name: "Classic",
    price: "$35",
    tag: null,
    perks: ["Precision Haircut", "Style Consultation", "Hot Towel Finish", "Product Styling"],
  },
  {
    name: "Signature",
    price: "$65",
    tag: "Most Popular",
    perks: ["Everything in Classic", "Beard Sculpt", "Scalp Massage", "Premium Products", "10% Off Next Visit"],
  },
  {
    name: "Premium",
    price: "$95",
    tag: "Best Value",
    perks: ["Everything in Signature", "Hot Towel Straight Shave", "Eyebrow Tidy", "Face Moisturiser", "Priority Booking"],
  },
];

export default function Landing() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="bg-zinc-950 text-white min-h-screen overflow-x-hidden">
      {/* ─── NAV ─── */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800" : "bg-transparent"}`}>
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => scrollTo("hero")} className="flex items-center gap-2 group cursor-pointer">
            <span className="text-amber-400 text-xl font-black tracking-widest uppercase">💈 ROMJE</span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            {["services", "about", "gallery", "pricing"].map((s) => (
              <button key={s} onClick={() => scrollTo(s)} className="capitalize hover:text-amber-400 transition-colors cursor-pointer">
                {s}
              </button>
            ))}
          </nav>

          <button
            onClick={() => navigate("/book")}
            className="hidden md:inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-black text-sm font-bold px-5 py-2.5 rounded-full transition-all cursor-pointer"
          >
            Book Now
          </button>

          {/* Hamburger */}
          <button onClick={() => setMenuOpen((o) => !o)} className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer" aria-label="Toggle menu">
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-72 border-b border-zinc-800" : "max-h-0"} bg-zinc-950/98`}>
          <nav className="flex flex-col px-5 pb-5 pt-2 gap-4 text-sm font-medium text-zinc-400">
            {["services", "about", "gallery", "pricing"].map((s) => (
              <button key={s} onClick={() => scrollTo(s)} className="capitalize text-left hover:text-amber-400 transition-colors cursor-pointer py-1">
                {s}
              </button>
            ))}
            <button onClick={() => navigate("/book")} className="mt-2 w-full bg-amber-400 hover:bg-amber-300 text-black font-bold py-3 rounded-full transition-all cursor-pointer">
              Book Now
            </button>
          </nav>
        </div>
      </header>

      {/* ─── HERO ─── */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1600&h=900&fit=crop')",
          }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/60 to-zinc-950" />

        {/* Content */}
        <div className="relative z-10 px-5 max-w-3xl mx-auto">
          <span className="inline-block text-amber-400 text-xs font-bold tracking-[0.3em] uppercase mb-6 px-4 py-1.5 border border-amber-400/30 rounded-full bg-amber-400/10">
            Est. 2018 · Premium Barbershop
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black leading-none tracking-tight mb-6">
            Look Sharp.
            <br />
            <span className="text-amber-400">Feel Confident.</span>
          </h1>
          <p className="text-zinc-300 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
            Premium cuts, classic shaves, and modern style — all under one roof. Walk in as you are, leave as you want to be.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/book")}
              className="bg-amber-400 hover:bg-amber-300 text-black font-bold px-8 py-4 rounded-full text-base transition-all hover:scale-105 active:scale-95 shadow-lg shadow-amber-400/20 cursor-pointer"
            >
              Book Your Appointment
            </button>
            <button
              onClick={() => scrollTo("services")}
              className="border border-zinc-600 hover:border-zinc-400 text-white font-semibold px-8 py-4 rounded-full text-base transition-all cursor-pointer"
            >
              Explore Services
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500 text-xs">
          <span className="tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-zinc-500 to-transparent" />
        </div>
      </section>

      {/* ─── STATS STRIP ─── */}
      <section className="bg-amber-400 py-8">
        <div className="max-w-5xl mx-auto px-5 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-black">
          {[
            ["6+", "Years of Excellence"],
            ["4,200+", "Happy Clients"],
            ["12", "Expert Barbers"],
            ["4.9★", "Average Rating"],
          ].map(([num, label]) => (
            <div key={label}>
              <div className="text-3xl font-black">{num}</div>
              <div className="text-sm font-semibold opacity-70 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section id="services" className="py-24 px-5 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-amber-400 text-xs font-bold tracking-[0.3em] uppercase">What We Offer</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3 tracking-tight">Our Services</h2>
          <p className="text-zinc-400 mt-4 max-w-lg mx-auto">Every service is crafted with precision, care and a passion for the craft.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div key={s.title} className="group bg-zinc-900 border border-zinc-800 hover:border-amber-400/40 rounded-2xl p-7 transition-all duration-300 hover:bg-zinc-800/60">
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-amber-400 transition-colors">{s.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-5">{s.desc}</p>
              <span className="text-amber-400 text-sm font-bold">{s.price}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section id="about" className="py-24 bg-zinc-900/50">
        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden aspect-[4/5]">
              <img src="https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&h=1000&fit=crop" alt="Barber at work" className="w-full h-full object-cover" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-amber-400 text-black rounded-xl px-5 py-3 shadow-xl">
              <div className="text-2xl font-black">6+</div>
              <div className="text-xs font-semibold opacity-80">Years in Business</div>
            </div>
          </div>

          {/* Text */}
          <div>
            <span className="text-amber-400 text-xs font-bold tracking-[0.3em] uppercase">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-black mt-3 mb-6 tracking-tight leading-tight">
              More Than a Haircut,
              <br />
              <span className="text-amber-400">It's a Ritual.</span>
            </h2>
            <div className="space-y-4 text-zinc-400 leading-relaxed">
              <p>ROMJE Barbers was founded on one belief: every man deserves to look and feel his best. Since 2018, we've built a space where traditional techniques meet modern style.</p>
              <p>Our barbers aren't just skilled — they're artists. Each cut is a conversation, a collaboration, and a commitment to quality that doesn't cut corners.</p>
              <p>Whether it's your first visit or your fiftieth, you'll always leave feeling like the best version of yourself.</p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                ["Premium Products", "Only the finest grooming brands"],
                ["Walk-ins Welcome", "Or book your slot online"],
              ].map(([title, sub]) => (
                <div key={title} className="bg-zinc-800/60 rounded-xl p-4 border border-zinc-700">
                  <div className="text-amber-400 font-bold text-sm mb-1">{title}</div>
                  <div className="text-zinc-400 text-xs">{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── GALLERY ─── */}
      <section id="gallery" className="py-24 px-5 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-amber-400 text-xs font-bold tracking-[0.3em] uppercase">The Work</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3 tracking-tight">Gallery</h2>
          <p className="text-zinc-400 mt-4">Every cut tells a story.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {galleryImages.map((src, i) => (
            <div key={i} className="group relative overflow-hidden rounded-xl aspect-square">
              <img src={src} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-amber-400/0 group-hover:bg-amber-400/10 transition-all duration-300" />
            </div>
          ))}
        </div>
      </section>

      {/* ─── PRICING ─── */}
      <section id="pricing" className="py-24 bg-zinc-900/50">
        <div className="max-w-5xl mx-auto px-5">
          <div className="text-center mb-16">
            <span className="text-amber-400 text-xs font-bold tracking-[0.3em] uppercase">Transparent Pricing</span>
            <h2 className="text-4xl md:text-5xl font-black mt-3 tracking-tight">Choose Your Experience</h2>
            <p className="text-zinc-400 mt-4 max-w-md mx-auto">No hidden fees. No surprises. Just exceptional value.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {pricingPlans.map((plan) => {
              const isPopular = plan.tag === "Most Popular";
              return (
                <div
                  key={plan.name}
                  className={`relative rounded-2xl p-8 border flex flex-col transition-all ${
                    isPopular ? "bg-amber-400 border-amber-400 text-black scale-[1.02]" : "bg-zinc-900 border-zinc-800 text-white hover:border-zinc-600"
                  }`}
                >
                  {plan.tag && (
                    <span className={`absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-4 py-1 rounded-full ${isPopular ? "bg-black text-amber-400" : "bg-amber-400 text-black"}`}>
                      {plan.tag}
                    </span>
                  )}
                  <div className="mb-6">
                    <h3 className={`text-xl font-black mb-1 ${isPopular ? "text-black" : ""}`}>{plan.name}</h3>
                    <div className={`text-5xl font-black ${isPopular ? "text-black" : "text-amber-400"}`}>{plan.price}</div>
                    <div className={`text-sm mt-1 ${isPopular ? "text-black/70" : "text-zinc-500"}`}>per session</div>
                  </div>
                  <ul className="space-y-3 flex-1 mb-8">
                    {plan.perks.map((perk) => (
                      <li key={perk} className="flex items-center gap-2 text-sm">
                        <span className={isPopular ? "text-black" : "text-amber-400"}>✓</span>
                        <span className={isPopular ? "text-black" : "text-zinc-300"}>{perk}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => navigate("/book")}
                    className={`w-full py-3 rounded-full font-bold text-sm transition-all cursor-pointer ${
                      isPopular ? "bg-black hover:bg-zinc-800 text-white" : "bg-amber-400 hover:bg-amber-300 text-black"
                    }`}
                  >
                    Book Now
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="py-24 px-5 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-amber-400 text-xs font-bold tracking-[0.3em] uppercase">Client Love</span>
          <h2 className="text-4xl md:text-5xl font-black mt-3 tracking-tight">What They're Saying</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-7 flex flex-col gap-4">
              <div className="flex gap-0.5">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <span key={i} className="text-amber-400 text-lg">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-zinc-300 leading-relaxed text-sm flex-1">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-2 border-t border-zinc-800">
                <div className="w-9 h-9 rounded-full bg-amber-400/20 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold text-sm">{t.name[0]}</div>
                <div>
                  <div className="font-bold text-sm">{t.name}</div>
                  <div className="text-zinc-500 text-xs">{t.handle}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── BOOK CTA ─── */}
      <section id="book" className="relative py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=1600&h=800&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-zinc-950/85" />
        <div className="relative z-10 max-w-2xl mx-auto px-5 text-center">
          <span className="text-amber-400 text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Ready for a Fresh Look?</span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6">
            Book Your Seat
            <br />
            <span className="text-amber-400">Today.</span>
          </h2>
          <p className="text-zinc-300 mb-10 text-lg max-w-md mx-auto">Appointments fill up fast. Secure your slot and experience the ROMJE difference.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/book")}
              className="flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-black font-bold px-8 py-4 rounded-full text-base transition-all hover:scale-105 active:scale-95 shadow-lg shadow-amber-400/20 cursor-pointer"
            >
              ✂️ Book Your Appointment
            </button>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-6 text-zinc-500 text-sm">
            <span>📍 123 Main Street, Brooklyn, NY</span>
            <span>🕐 Mon–Sat: 9am – 8pm</span>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-black border-t border-zinc-800 py-12 px-5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="text-amber-400 text-xl font-black tracking-widest uppercase mb-3">💈 ROMJE BARBERS</div>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">Premium cuts and classic shaves for the modern man. Your look, our craft.</p>
            <div className="flex gap-4 mt-5">
              {["IG", "FB", "TT", "YT"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 rounded-full border border-zinc-700 hover:border-amber-400 hover:text-amber-400 flex items-center justify-center text-zinc-500 text-xs font-bold transition-all"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest">Navigate</h4>
            <ul className="space-y-2 text-zinc-500 text-sm">
              {["Services", "About", "Gallery", "Pricing"].map((l) => (
                <li key={l}>
                  <button onClick={() => scrollTo(l.toLowerCase())} className="hover:text-amber-400 transition-colors cursor-pointer">
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest">Hours</h4>
            <ul className="space-y-2 text-zinc-500 text-sm">
              <li className="flex justify-between gap-4">
                <span>Mon – Fri</span>
                <span className="text-zinc-300">9am – 8pm</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Saturday</span>
                <span className="text-zinc-300">8am – 7pm</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Sunday</span>
                <span className="text-zinc-300">Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row justify-between gap-3 text-zinc-600 text-xs">
          <span>© 2026 ROMJE Barbers. All rights reserved.</span>
          <span>Crafted with care.</span>
        </div>
      </footer>
    </div>
  );
}
