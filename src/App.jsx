import React, { useEffect, useMemo, useState } from "react";

const CATEGORIES = [
  "All",
  "Coffee & Espresso",
  "Tea, Matcha & Drinks",
  "Breakfast & Bakery",
  "Mo:Mo & Noodles",
  "Sandwiches, Wraps & Burgers",
  "Lekali Style & Snacks",
];

const ERP_BASE_URL = "https://erp.lekalijava.com";

function LekaliLogo({ className = "h-10 w-10" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="Lekali Java Logo">
      <rect x="4" y="4" width="56" height="56" rx="18" fill="#4A2B16" />
      <rect x="7" y="7" width="50" height="50" rx="15" stroke="#E8C9A0" strokeOpacity="0.45" strokeWidth="1.5" />
      <path d="M19 36C19 25.5 27.5 18 39 18H45V23C45 33.5 36.5 41 25 41H19V36Z" fill="#FBF7F0" />
      <path d="M22 38C27.5 33 34 27.5 42 21" stroke="#4A2B16" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="44" cy="43" r="4" fill="#D49B54" />
    </svg>
  );
}

export default function App() {
  const [menuItems, setMenuItems] = useState([]);
  const [menuLoading, setMenuLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const [clubName, setClubName] = useState("");
  const [clubPhone, setClubPhone] = useState("");
  const [clubBirthdayMonth, setClubBirthdayMonth] = useState("January");
  const [clubStatus, setClubStatus] = useState("");
  const [clubSubmitting, setClubSubmitting] = useState(false);

  const [resName, setResName] = useState("");
  const [resPhone, setResPhone] = useState("");
  const [resGuests, setResGuests] = useState("2");
  const [resDate, setResDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [resTime, setResTime] = useState("10:00");
  const [resStatus, setResStatus] = useState("");
  const [resSubmitting, setResSubmitting] = useState(false);

  useEffect(() => {
    fetch("/menu.json")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setMenuItems(Array.isArray(data) ? data : []))
      .catch(() => setMenuItems([]))
      .finally(() => setMenuLoading(false));
  }, []);

  const filteredMenu = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      const catOk = selectedCategory === "All" || item.category === selectedCategory;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [menuItems, selectedCategory, searchQuery]);

  const groupedSections = useMemo(() => {
    const map = new Map();
    for (const item of filteredMenu) {
      if (!map.has(item.section)) map.set(item.section, []);
      map.get(item.section).push(item);
    }
    return Array.from(map.entries());
  }, [filteredMenu]);

  const handleClubSubmit = async (e) => {
    e.preventDefault();
    setClubSubmitting(true);
    setClubStatus("");
    try {
      const res = await fetch(`${ERP_BASE_URL}/api/customers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: clubName.trim(),
          phone: clubPhone.trim(),
          birthdayMonth: clubBirthdayMonth,
          membershipTier: "CLUB_MEMBER",
          optInMarketing: 1,
        }),
      });
      if (res.ok) {
        setClubStatus("Welcome to Lekali Java Club! Your membership is active.");
        setClubName("");
        setClubPhone("");
      } else {
        setClubStatus("Signup received. Our café team will confirm your membership shortly.");
      }
    } catch {
      setClubStatus("Could not reach server right now. Please try again or sign up at the counter.");
    } finally {
      setClubSubmitting(false);
    }
  };

  const handleReservationSubmit = async (e) => {
    e.preventDefault();
    setResSubmitting(true);
    setResStatus("");
    try {
      const res = await fetch(`${ERP_BASE_URL}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName: resName.trim(),
          phone: resPhone.trim(),
          guests: Number(resGuests) || 2,
          date: resDate,
          time: resTime,
        }),
      });
      if (res.ok) {
        setResStatus("Table reservation confirmed! We look forward to hosting you.");
        setResName("");
        setResPhone("");
      } else {
        setResStatus("Reservation received. Feel free to call +977 9761727987 for instant seating.");
      }
    } catch {
      setResStatus("Could not reach server right now. Call +977 9761727987 to hold your table.");
    } finally {
      setResSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAF6EF] via-[#F4EDE1] to-[#ECE2D1] text-[#23150E] relative overflow-x-hidden">
      {/* Subtle Warm Ambient Glows */}
      <div className="pointer-events-none fixed -top-28 -left-24 h-96 w-96 rounded-full bg-amber-300/25 blur-3xl" />
      <div className="pointer-events-none fixed top-1/3 -right-24 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl" />

      {/* Floating Frosted Navigation */}
      <header className="sticky top-0 z-30 border-b border-stone-900/10 bg-[#FAF6EF]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-3">
            <LekaliLogo className="h-9 w-9 ios-tap shadow-sm" />
            <div>
              <span className="block text-base font-bold tracking-tight leading-tight">Lekali Java</span>
              <span className="block text-[11px] font-medium text-stone-500">
                Samakhusi • 05:30 AM – 10:00 PM
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-xs font-semibold text-stone-700 md:flex">
            <a href="#menu" className="hover:text-[#4A2B16] transition">Menu</a>
            <a href="#club" className="hover:text-[#4A2B16] transition">Java Club</a>
            <a href="#reserve" className="hover:text-[#4A2B16] transition">Reserve</a>
            <a href="#visit" className="hover:text-[#4A2B16] transition">Visit</a>
          </nav>

          <a href="#reserve" className="espresso-btn rounded-full px-4 py-2 text-xs font-semibold">
            Book a Table
          </a>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* Editorial Glass Hero */}
        <section className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16">
          <div className="anim-rise glass-panel rounded-[2rem] p-7 sm:p-12 grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-900/10 px-3 py-1 text-xs font-semibold text-emerald-900">
                  <span className="h-2 w-2 rounded-full bg-emerald-600" />
                  Open Daily • 05:30 AM – 10:00 PM
                </span>
                <span className="rounded-full border border-stone-900/10 bg-white/80 px-3 py-1 text-xs font-medium text-stone-600">
                  Est. 2024 • Samakhusi Townplanning
                </span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl leading-[1.06]">
                Specialty coffee, momos, parathas, and warm Samakhusi hospitality.
              </h1>

              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-stone-600">
                Fresh ingredients, great experience—from sunrise espresso and V60 hand brews to
                ceremonial matcha, stuffed parathas, jhol momos, and Newari-style specials.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a href="#menu" className="espresso-btn rounded-full px-6 py-3 text-sm font-semibold">
                  Explore Menu ({menuItems.length || "100+"})
                </a>
                <a
                  href="#club"
                  className="ios-tap rounded-full border border-stone-900/15 bg-white/85 px-6 py-3 text-sm font-semibold text-stone-800 hover:bg-white"
                >
                  Join Java Club
                </a>
              </div>
            </div>

            {/* Quick Café Info Card */}
            <div className="lg:col-span-4 rounded-3xl border border-stone-900/10 bg-[#FAF6EF]/90 p-5 space-y-3.5 text-xs">
              <p className="font-bold uppercase tracking-widest text-[#8F5A2C]">House Highlights</p>
              <div className="space-y-2.5 text-stone-700">
                <div className="flex justify-between border-b border-stone-900/10 pb-2">
                  <span className="font-semibold">Strawberry Matcha</span>
                  <span className="font-bold text-[#4A2B16]">NPR 350</span>
                </div>
                <div className="flex justify-between border-b border-stone-900/10 pb-2">
                  <span className="font-semibold">Mutton / Haddi Jhol Mo:Mo</span>
                  <span className="font-bold text-[#4A2B16]">NPR 520 / 590</span>
                </div>
                <div className="flex justify-between border-b border-stone-900/10 pb-2">
                  <span className="font-semibold">Cheese Keema Paratha</span>
                  <span className="font-bold text-[#4A2B16]">NPR 250</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Green Salad (New)</span>
                  <span className="font-bold text-[#4A2B16]">NPR 250</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Menu Browser */}
        <section id="menu" className="border-t border-stone-900/10 bg-white/40 py-14 sm:py-20 backdrop-blur-md">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8F5A2C]">
                  Updated Café &amp; Kitchen Menu
                </p>
                <h2 className="mt-1 text-3xl font-bold tracking-tight">
                  {menuLoading ? "Loading Menu..." : `Showing ${filteredMenu.length} of ${menuItems.length} Items`}
                </h2>
              </div>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search momo, matcha, salad, nachos, latte..."
                className="w-full sm:w-80 rounded-full border border-stone-900/15 bg-white/90 px-4 py-2.5 text-sm placeholder:text-stone-400 focus:border-[#4A2B16] focus:outline-none"
              />
            </div>

            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`ios-tap whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold ${
                    selectedCategory === category
                      ? "espresso-btn"
                      : "border border-stone-900/10 bg-white/80 text-stone-700 hover:bg-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {!menuLoading && groupedSections.length === 0 ? (
              <div className="glass-panel rounded-3xl p-8 text-center text-sm text-stone-600">
                No items match your search. Try another dish or clear the filter.
              </div>
            ) : (
              <div className="space-y-10">
                {groupedSections.map(([sectionName, items]) => (
                  <div key={sectionName} className="space-y-4">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-bold tracking-tight text-[#4A2B16]">{sectionName}</h3>
                      <div className="h-px flex-1 bg-stone-900/10" />
                      <span className="text-xs font-medium text-stone-500">{items.length} items</span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((item) => (
                        <article
                          key={item.id}
                          className="glass-panel ios-lift flex flex-col justify-between rounded-3xl p-5"
                        >
                          <div className="space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="text-base font-bold leading-snug">{item.name}</h4>
                              {item.badge && (
                                <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-950">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-xs leading-relaxed text-stone-600">{item.description}</p>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-stone-900/10 pt-3">
                            <span className="text-[11px] font-medium text-stone-500">{item.category}</span>
                            <span className="text-sm font-extrabold text-[#4A2B16]">{item.priceLabel}</span>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Club & Reservations */}
        <section className="border-t border-stone-900/10 py-14 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-7 px-4 sm:px-6 lg:grid-cols-2">
            <div id="club" className="glass-panel rounded-[2rem] p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8F5A2C]">Loyalty &amp; Perks</p>
                <h2 className="mt-1 text-2xl font-bold">Join Lekali Java Club</h2>
                <p className="mt-1 text-sm text-stone-600">
                  Member offers, seasonal drink drops, and birthday treats.
                </p>
              </div>

              <form onSubmit={handleClubSubmit} className="space-y-3.5">
                <input
                  required
                  value={clubName}
                  onChange={(e) => setClubName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full rounded-2xl border border-stone-900/15 bg-white/90 px-4 py-2.5 text-sm focus:border-[#4A2B16] focus:outline-none"
                />
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <input
                    required
                    value={clubPhone}
                    onChange={(e) => setClubPhone(e.target.value)}
                    placeholder="+977 98XXXXXXXX"
                    className="w-full rounded-2xl border border-stone-900/15 bg-white/90 px-4 py-2.5 text-sm focus:border-[#4A2B16] focus:outline-none"
                  />
                  <select
                    value={clubBirthdayMonth}
                    onChange={(e) => setClubBirthdayMonth(e.target.value)}
                    className="w-full rounded-2xl border border-stone-900/15 bg-white/90 px-4 py-2.5 text-sm focus:border-[#4A2B16] focus:outline-none"
                  >
                    {[
                      "January", "February", "March", "April", "May", "June",
                      "July", "August", "September", "October", "November", "December",
                    ].map((month) => (
                      <option key={month} value={month}>{month}</option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  disabled={clubSubmitting}
                  className="espresso-btn w-full rounded-2xl py-3 text-sm font-semibold disabled:opacity-50"
                >
                  {clubSubmitting ? "Joining..." : "Join the Club"}
                </button>
                {clubStatus && <p className="text-xs font-semibold text-emerald-800">{clubStatus}</p>}
              </form>
            </div>

            <div id="reserve" className="glass-panel rounded-[2rem] p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8F5A2C]">
                  Inside • Courtyard • Rooftop
                </p>
                <h2 className="mt-1 text-2xl font-bold">Reserve a Table</h2>
                <p className="mt-1 text-sm text-stone-600">
                  Save a spot for morning coffee, brunch, or evening meetups.
                </p>
              </div>

              <form onSubmit={handleReservationSubmit} className="space-y-3.5">
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <input
                    required
                    value={resName}
                    onChange={(e) => setResName(e.target.value)}
                    placeholder="Guest Name"
                    className="w-full rounded-2xl border border-stone-900/15 bg-white/90 px-4 py-2.5 text-sm focus:border-[#4A2B16] focus:outline-none"
                  />
                  <input
                    required
                    value={resPhone}
                    onChange={(e) => setResPhone(e.target.value)}
                    placeholder="+977 98XXXXXXXX"
                    className="w-full rounded-2xl border border-stone-900/15 bg-white/90 px-4 py-2.5 text-sm focus:border-[#4A2B16] focus:outline-none"
                  />
                </div>
                <div className="grid gap-3.5 sm:grid-cols-3">
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={resGuests}
                    onChange={(e) => setResGuests(e.target.value)}
                    className="w-full rounded-2xl border border-stone-900/15 bg-white/90 px-4 py-2.5 text-sm focus:border-[#4A2B16] focus:outline-none"
                  />
                  <input
                    type="date"
                    value={resDate}
                    onChange={(e) => setResDate(e.target.value)}
                    className="w-full rounded-2xl border border-stone-900/15 bg-white/90 px-4 py-2.5 text-sm focus:border-[#4A2B16] focus:outline-none"
                  />
                  <input
                    type="time"
                    value={resTime}
                    onChange={(e) => setResTime(e.target.value)}
                    className="w-full rounded-2xl border border-stone-900/15 bg-white/90 px-4 py-2.5 text-sm focus:border-[#4A2B16] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={resSubmitting}
                  className="espresso-btn w-full rounded-2xl py-3 text-sm font-semibold disabled:opacity-50"
                >
                  {resSubmitting ? "Requesting..." : "Request Reservation"}
                </button>
                {resStatus && <p className="text-xs font-semibold text-emerald-800">{resStatus}</p>}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer id="visit" className="relative z-10 border-t border-stone-900/10 bg-white/65 py-10 text-xs text-stone-600 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3.5">
            <LekaliLogo className="h-10 w-10 shrink-0" />
            <div className="space-y-0.5">
              <p className="text-sm font-bold text-[#23150E]">Lekali Java (लेकाली जाभा) • Est. 2024</p>
              <p>Samakhusi Townplanning, Kathmandu • Open Daily 05:30 AM – 10:00 PM</p>
              <p>
                <a href="tel:+9779761727987" className="font-semibold hover:underline">+977 9761727987</a>
                {" • "}@Lekalijava • www.lekalijava.com
              </p>
            </div>
          </div>
          <p className="text-stone-500">© {new Date().getFullYear()} Lekali Java. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}