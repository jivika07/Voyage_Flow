import { useMemo, useState, useEffect } from "react";
import bali from "@/assets/bali.png";
import maldives from "@/assets/maldives.png";
import newyork from "@/assets/newyork.png";
import santorini from "@/assets/santorini.png";
import seoul from "@/assets/seoul.png";

// Simple modal component (custom, not alert/confirm)
function Modal({ open, title, message, onClose }: { open: boolean; title: string; message: string; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative w-[90%] max-w-md rounded-xl bg-card p-6 text-card-foreground shadow-glow">
        <h2 className="text-xl font-semibold mb-2">{title}</h2>
        <p className="mb-4 text-sm text-muted-foreground">{message}</p>
        <button onClick={onClose} className="px-4 py-2 rounded-md bg-primary text-primary-foreground transition-smooth hover:opacity-90">Close</button>
      </div>
    </div>
  );
}

// Data: price options
const travelOptions = [
  { id: "economy", label: "Economy Flight", price: 400 },
  { id: "business", label: "Business Flight", price: 900 },
  { id: "train", label: "Rail Pass", price: 120 },
];
const foodOptions = [
  { id: "street", label: "Street Food Tour", price: 50 },
  { id: "dining", label: "Fine Dining", price: 180 },
  { id: "breakfast", label: "Breakfast Included", price: 30 },
];
const activityOptions = [
  { id: "citypass", label: "City Pass", price: 80 },
  { id: "snorkel", label: "Snorkeling", price: 120 },
  { id: "museum", label: "Museum Ticket", price: 25 },
];

export default function VoyageFlow() {
  const [page, setPage] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") root.classList.add("theme-light");
    else root.classList.remove("theme-light");
  }, [theme]);

  // Registration form state
  const [reg, setReg] = useState({ name: "", phone: "", pin: "", email: "" });
  const [errors, setErrors] = useState<{ [k: string]: string }>({});

  // Calculator selections
  const [selected, setSelected] = useState<string[]>([]);

  const total = useMemo(() => {
    const priceMap: Record<string, number> = {};
    [...travelOptions, ...foodOptions, ...activityOptions].forEach((o) => (priceMap[o.id] = o.price));
    return selected.reduce((sum, id) => sum + (priceMap[id] || 0), 0);
  }, [selected]);

  // Helpers
  const openModal = (title: string, message: string, autoNavTo?: 0 | 1 | 2 | 3 | 4, delayMs = 1200) => {
    setModalTitle(title);
    setModalMessage(message);
    setModalOpen(true);
    if (autoNavTo) {
      setTimeout(() => {
        setModalOpen(false);
        setPage(autoNavTo);
      }, delayMs);
    }
  };

  const validateReg = () => {
    const newErrors: { [k: string]: string } = {};
    const phoneOk = /^\d{10}$/.test(reg.phone);
    const pinOk = /^\d{6}$/.test(reg.pin);
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reg.email);
    if (!reg.name.trim()) newErrors.name = "Name is required";
    if (!phoneOk) newErrors.phone = "Phone must be exactly 10 digits";
    if (!pinOk) newErrors.pin = "PIN must be exactly 6 digits";
    if (!emailOk) newErrors.email = "Enter a valid email (e.g., user@domain.com)";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateReg()) {
      openModal("Registration Successful", "Welcome aboard! Redirecting to Travel Blog...", 2);
    }
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const startOver = () => {
    setPage(1);
    setReg({ name: "", phone: "", pin: "", email: "" });
    setErrors({});
    setSelected([]);
  };

  const goToSection = (id: string) => {
    setPage(2);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <div className="min-h-screen w-full text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-semibold glow-text">VoyageFlow</h1>
          <nav className="flex items-center gap-2 text-sm">
            {[
              { p: 0, label: "Home" },
              { p: 1, label: "Register" },
              { p: 2, label: "Blog" },
              { p: 3, label: "Calculator" },
              { p: 4, label: "Confirm" },
            ].map((item) => (
              <button
                key={item.p}
                onClick={() => setPage(item.p as 0 | 1 | 2 | 3 | 4)}
                className={`px-3 py-1 rounded-md transition-smooth ${page === item.p ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => openModal("Login", "Login is simulated. Proceeding to registration...", 1)}
              className="ml-2 px-3 py-1 rounded-md bg-secondary text-secondary-foreground hover:opacity-90"
            >
              Login
            </button>
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="ml-2 px-3 py-1 rounded-md bg-muted hover:bg-primary hover:text-primary-foreground"
            >
              {theme === "dark" ? "Light" : "Dark"}
            </button>
          </nav>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-4 py-6 space-y-8">
        {page === 0 && (
          <section aria-label="Landing" className="relative rounded-xl p-8 bg-card text-card-foreground shadow-glow text-center overflow-hidden">
            {/* Background collage */}
            <div className="absolute inset-0 -z-10">
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 opacity-35">
                <img src={newyork} alt="NY" className="w-full h-24 sm:h-28 object-cover rounded" />
                <img src={santorini} alt="Santorini" className="w-full h-24 sm:h-28 object-cover rounded" />
                <img src={maldives} alt="Maldives" className="w-full h-24 sm:h-28 object-cover rounded" />
                <img src={bali} alt="Bali" className="w-full h-24 sm:h-28 object-cover rounded" />
                <img src={seoul} alt="Seoul" className="w-full h-24 sm:h-28 object-cover rounded" />
                <img src={newyork} alt="NY" className="w-full h-24 sm:h-28 object-cover rounded" />
                <img src={santorini} alt="Santorini" className="w-full h-24 sm:h-28 object-cover rounded" />
                <img src={maldives} alt="Maldives" className="w-full h-24 sm:h-28 object-cover rounded" />
                <img src={bali} alt="Bali" className="w-full h-24 sm:h-28 object-cover rounded" />
                <img src={seoul} alt="Seoul" className="w-full h-24 sm:h-28 object-cover rounded" />
                <img src={newyork} alt="NY" className="w-full h-24 sm:h-28 object-cover rounded" />
                <img src={santorini} alt="Santorini" className="w-full h-24 sm:h-28 object-cover rounded" />
              </div>
              <div className="absolute inset-0 gradient-overlay" />
            </div>

            <h2 className="text-3xl font-semibold mb-2">Explore. Select. Simulate.</h2>
            <p className="text-sm text-muted-foreground mb-6">Plan a trip in minutes.</p>
            <div className="flex gap-3 justify-center mb-8">
              <button onClick={() => setPage(1)} className="px-6 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-90">Get Started</button>
              <button onClick={() => openModal("Login", "Login is simulated. Proceeding to registration...", 1)} className="px-6 py-2 rounded-md bg-secondary text-secondary-foreground hover:opacity-90">Login</button>
            </div>

            {/* Feature cards */}
            <div className="grid sm:grid-cols-3 gap-4 text-left">
              <div className="rounded-lg bg-muted p-4">
                <h3 className="font-semibold mb-1">Browse</h3>
                <p className="text-xs text-muted-foreground">Five destinations with quick tips.</p>
              </div>
              <div className="rounded-lg bg-muted p-4">
                <h3 className="font-semibold mb-1">Customize</h3>
                <p className="text-xs text-muted-foreground">Select travel, food, and activities.</p>
              </div>
              <div className="rounded-lg bg-muted p-4">
                <h3 className="font-semibold mb-1">Calculate</h3>
                <p className="text-xs text-muted-foreground">See total price update instantly.</p>
              </div>
            </div>

            {/* Destination chips */}
            <div className="mt-6 flex flex-wrap gap-2 justify-center">
              {[
                { id: "bali", label: "Bali" },
                { id: "maldives", label: "Maldives" },
                { id: "newyork", label: "New York" },
                { id: "santorini", label: "Santorini" },
                { id: "seoul", label: "Seoul" },
              ].map((s) => (
                <button key={s.id} onClick={() => goToSection(s.id)} className="px-3 py-1 rounded-md bg-muted hover:bg-primary hover:text-primary-foreground transition-smooth">
                  {s.label}
                </button>
              ))}
            </div>
          </section>
        )}
        {page === 1 && (
          <section aria-label="Registration" className="rounded-xl p-6 bg-card text-card-foreground shadow-glow">
            <h2 className="text-2xl font-semibold mb-1">User Registration</h2>
            <p className="text-sm text-muted-foreground mb-6">Please fill in your details to continue.</p>
            <form onSubmit={handleRegSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="col-span-1">
                <label className="block text-sm mb-1">Full Name</label>
                <input
                  type="text"
                  value={reg.name}
                  onChange={(e) => setReg({ ...reg, name: e.target.value })}
                  className="w-full rounded-md bg-input text-foreground border p-2 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g., Alex Traveler"
                />
                {errors.name && <p className="mt-1 text-destructive text-xs">{errors.name}</p>}
              </div>
              <div className="col-span-1">
                <label className="block text-sm mb-1">Phone (10 digits)</label>
                <input
                  type="tel"
                  value={reg.phone}
                  onChange={(e) => setReg({ ...reg, phone: e.target.value })}
                  className="w-full rounded-md bg-input text-foreground border p-2 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="9876543210"
                />
                {errors.phone && <p className="mt-1 text-destructive text-xs">{errors.phone}</p>}
              </div>
              <div className="col-span-1">
                <label className="block text-sm mb-1">PIN Code (6 digits)</label>
                <input
                  type="text"
                  value={reg.pin}
                  onChange={(e) => setReg({ ...reg, pin: e.target.value })}
                  className="w-full rounded-md bg-input text-foreground border p-2 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="560001"
                />
                {errors.pin && <p className="mt-1 text-destructive text-xs">{errors.pin}</p>}
              </div>
              <div className="col-span-1">
                <label className="block text-sm mb-1">Email Address</label>
                <input
                  type="email"
                  value={reg.email}
                  onChange={(e) => setReg({ ...reg, email: e.target.value })}
                  className="w-full rounded-md bg-input text-foreground border p-2 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="user@domain.com"
                />
                {errors.email && <p className="mt-1 text-destructive text-xs">{errors.email}</p>}
              </div>
              <div className="col-span-1 sm:col-span-2 mt-2">
                <button type="submit" className="w-full sm:w-auto px-6 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-smooth">Submit</button>
              </div>
            </form>
          </section>
        )}

        {page === 2 && (
          <section aria-label="Travel Blog" className="rounded-xl p-0 bg-card text-card-foreground shadow-glow overflow-hidden">
            {/* Sticky tabs unchanged */}
            <div className="sticky top-[60px] z-30 bg-background/80 backdrop-blur border-b border-border">
              <div className="flex flex-wrap gap-2 px-4 py-3">
                {[
                  { id: "bali", label: "Bali" },
                  { id: "maldives", label: "Maldives" },
                  { id: "newyork", label: "New York" },
                  { id: "santorini", label: "Santorini" },
                  { id: "seoul", label: "Seoul" },
                ].map((s) => (
                  <a key={s.id} href={`#${s.id}`} onClick={(e) => { e.preventDefault(); const el = document.getElementById(s.id); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }} className="px-3 py-1 rounded-md bg-muted text-foreground hover:bg-primary hover:text-primary-foreground transition-smooth">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-8 px-4 py-6">
              {[
                { id: "bali", title: "Bali", img: bali, text: "Beaches, rice terraces, vibrant culture.", suggestions: ["Ubud", "Uluwatu", "Nusa Penida"] },
                { id: "maldives", title: "Maldives", img: maldives, text: "Clear waters and overwater villas.", suggestions: ["Maafushi", "Banana Reef", "Hulhumale"] },
                { id: "newyork", title: "New York", img: newyork, text: "Landmarks and city buzz.", suggestions: ["Central Park", "Times Square", "Brooklyn Bridge"] },
                { id: "santorini", title: "Santorini", img: santorini, text: "White cliffs and sunsets.", suggestions: ["Oia", "Fira", "Akrotiri"] },
                { id: "seoul", title: "Seoul", img: seoul, text: "Palaces and street food.", suggestions: ["Gyeongbokgung", "Myeongdong", "Bukchon"] },
              ].map((s) => (
                <article key={s.id} id={s.id} className="grid sm:grid-cols-2 gap-4 items-center">
                  <img src={s.img} alt={s.title} className="w-full h-56 object-cover rounded-lg shadow-glow" />
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{s.text}</p>
                    <ul className="text-sm text-muted-foreground flex flex-wrap gap-2">
                      {s.suggestions.map((x) => (
                        <li key={x} className="px-2 py-1 rounded-md bg-muted">{x}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}

              <div className="pt-2">
                <button onClick={() => setPage(3)} className="px-6 py-2 rounded-md bg-secondary text-secondary-foreground hover:opacity-90 transition-smooth">Next: Price Calculator</button>
              </div>
            </div>
          </section>
        )}

        {page === 3 && (
          <section aria-label="Itinerary & Price Calculator" className="rounded-xl p-6 bg-card text-card-foreground shadow-glow">
            <h2 className="text-2xl font-semibold mb-1">Trip Itinerary & Price Calculator</h2>
            <p className="text-sm text-muted-foreground mb-6">Select options below. Total updates in real-time.</p>

            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold mb-2">Travel Options</h3>
                <ul className="space-y-2">
                  {travelOptions.map((o) => (
                    <li key={o.id} className="flex items-center gap-2">
                      <input id={`travel-${o.id}`} type="checkbox" checked={selected.includes(o.id)} onChange={() => toggleSelect(o.id)} />
                      <label htmlFor={`travel-${o.id}`} className="cursor-pointer">{o.label} — ${o.price}</label>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Food Packages</h3>
                <ul className="space-y-2">
                  {foodOptions.map((o) => (
                    <li key={o.id} className="flex items-center gap-2">
                      <input id={`food-${o.id}`} type="checkbox" checked={selected.includes(o.id)} onChange={() => toggleSelect(o.id)} />
                      <label htmlFor={`food-${o.id}`} className="cursor-pointer">{o.label} — ${o.price}</label>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Activities</h3>
                <ul className="space-y-2">
                  {activityOptions.map((o) => (
                    <li key={o.id} className="flex items-center gap-2">
                      <input id={`act-${o.id}`} type="checkbox" checked={selected.includes(o.id)} onChange={() => toggleSelect(o.id)} />
                      <label htmlFor={`act-${o.id}`} className="cursor-pointer">{o.label} — ${o.price}</label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <p className="text-lg font-semibold">Total Price: ${total.toLocaleString()}</p>
              <button
                onClick={() => openModal("Selections Confirmed", "Great choices! Redirecting to confirmation page...", 4)}
                className="px-6 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-smooth"
              >
                Confirm & Continue
              </button>
            </div>
          </section>
        )}

        {page === 4 && (
          <section aria-label="Confirmation" className="rounded-xl p-6 bg-card text-card-foreground shadow-glow">
            <h2 className="text-2xl font-semibold mb-1">Thank You — Booking Simulated</h2>
            <p className="text-sm text-muted-foreground mb-4">Your journey through VoyageFlow is complete.</p>

            <div className="mb-4">
              <h3 className="font-semibold mb-2">Summary</h3>
              <p className="text-sm">Selected items: {selected.length ? selected.join(", ") : "None"}</p>
              <p className="text-sm">Total: ${total.toLocaleString()}</p>
            </div>

            <div className="flex gap-3">
              <a href="https://twitter.com" target="_blank" className="px-3 py-2 rounded-md bg-muted hover:bg-primary hover:text-primary-foreground transition-smooth">Twitter</a>
              <a href="https://instagram.com" target="_blank" className="px-3 py-2 rounded-md bg-muted hover:bg-primary hover:text-primary-foreground transition-smooth">Instagram</a>
              <a href="https://facebook.com" target="_blank" className="px-3 py-2 rounded-md bg-muted hover:bg-primary hover:text-primary-foreground transition-smooth">Facebook</a>
            </div>

            <div className="mt-6">
              <button onClick={startOver} className="px-6 py-2 rounded-md bg-secondary text-secondary-foreground hover:opacity-90 transition-smooth">Start Over</button>
            </div>
          </section>
        )}
      </main>

      <Modal open={modalOpen} title={modalTitle} message={modalMessage} onClose={() => setModalOpen(false)} />
    </div>
  );
}