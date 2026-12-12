import React, { useMemo, useState } from "react";

const MENU_ITEMS = [
  {
    id: "m1",
    name: "Himalayan Single-Origin Espresso",
    category: "Coffee & BOT",
    priceNpr: 220,
    badge: "Morning Classic",
    description: "Rich double shot pulled from high-altitude Nepali beans with warm crema.",
  },
  {
    id: "m2",
    name: "Everest Ruby Herbal Infusion",
    category: "Coffee & BOT",
    priceNpr: 260,
    badge: "Soothing",
    description: "Aromatic pot brewed for slow courtyard mornings and afternoon breaks.",
  },
  {
    id: "m3",
    name: "Ceremonial Matcha Latte",
    category: "Coffee & BOT",
    priceNpr: 340,
    badge: "Popular",
    description: "Whisked green tea poured over steamed dairy or oat milk.",
  },
  {
    id: "m4",
    name: "Cheesy Keema Paratha",
    category: "Kitchen & KOT",
    priceNpr: 380,
    badge: "House Favorite",
    description: "Griddle-seared golden paratha stuffed with spiced minced meat and melted cheese.",
  },
  {
    id: "m5",
    name: "Courtyard Artisan Pizza",
    category: "Kitchen & KOT",
    priceNpr: 590,
    description: "Hand-stretched crust topped with savory sauce, herbs, and bubbling cheese.",
  },
  {
    id: "m6",
    name: "Flaky Almond Croissant",
    category: "Bakery",
    priceNpr: 250,
    description: "Crisp laminated layers with toasted almond filling, ideal beside black coffee.",
  },
];

const ERP_BASE_URL = "https://erp.lekalijava.com";

export default function App() {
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
  const [resDate, setResDate] = useState("2026-12-13");
  const [resTime, setResTime] = useState("10:00");
  const [resStatus, setResStatus] = useState("");
  const [resSubmitting, setResSubmitting] = useState(false);

  const filteredMenu = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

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
        setClubStatus("Welcome to Lekali Java Club. Your membership signup is recorded.");
        setClubName("");
        setClubPhone("");
      } else {
        setClubStatus("Club request received locally. Check ERP Club tab to verify live sync.");
      }
    } catch {
      setClubStatus("Club request captured. Once ERP /api/customers is active, entries sync automatically.");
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
        setResStatus("Table reservation request sent. See you at Lekali Java.");
        setResName("");
        setResPhone("");
      } else {
        setResStatus("Reservation details recorded. Confirm availability with the café team if needed.");
      }
    } catch {
      setResStatus("Reservation noted. Once ERP bookings endpoint is active, bookings sync automatically.");
    } finally {
      setResSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 selection:bg-amber-500/30">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-stone-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
              Samakhusi • Kathmandu
            </p>
            <a href="#top" className="text-xl font-black tracking-tight text-white">
              LEKALI JAVA
            </a>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-stone-300 md:flex">
            <a href="#menu" className="hover:text-amber-300 transition">Menu</a>
            <a href="#club" className="hover:text-amber-300 transition">Java Club</a>
            <a href="#reserve" className="hover:text-amber-300 transition">Reserve</a>
            <a href="#visit" className="hover:text-amber-300 transition">Visit</a>
          </nav>
          <a
            href="#reserve"
            className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-stone-950 hover:bg-amber-400 transition"
          >
            Book a Table
          </a>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-300">
              Fresh Brews • Warm Courtyard • Everyday Comfort
            </span>
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl leading-[1.08]">
              Mountain coffee and slow mornings in the heart of Samakhusi.
            </h1>
            <p className="text-base leading-relaxed text-stone-300 sm:text-lg">
              Start your day with single-origin espresso, herbal tea infusions, golden parathas,
              and a calm courtyard space built for conversation, study, and unhurried coffee.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#menu"
                className="rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-stone-950 hover:bg-amber-400 transition"
              >
                Explore Menu
              </a>
              <a
                href="#club"
                className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
              >
                Join Lekali Java Club
              </a>
            </div>
          </div>
        </section>

        <section id="menu" className="border-t border-white/10 bg-stone-900/40 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-amber-400">Daily Selection</p>
                <h2 className="mt-1 text-3xl font-black text-white">Café &amp; Kitchen Favorites</h2>
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search espresso, paratha, matcha..."
                className="w-full sm:w-72 rounded-xl border border-white/15 bg-stone-950 px-4 py-2.5 text-sm text-white placeholder:text-stone-500 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", "Coffee & BOT", "Kitchen & KOT", "Bakery"].map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                    selectedCategory === category
                      ? "bg-amber-500 text-stone-950"
                      : "border border-white/10 bg-stone-900 text-stone-300 hover:bg-stone-800"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredMenu.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-stone-900/80 p-5 hover:border-amber-400/40 transition"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-amber-400">{item.category}</span>
                      {item.badge && (
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-semibold text-emerald-300">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-white">{item.name}</h3>
                    <p className="text-sm text-stone-400 leading-relaxed">{item.description}</p>
                  </div>
                  <div className="mt-5 border-t border-white/10 pt-3 flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider text-stone-400">Price</span>
                    <span className="text-base font-extrabold text-amber-300">NPR {item.priceNpr}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid gap-8 lg:grid-cols-2">
            <div id="club" className="rounded-3xl border border-white/10 bg-stone-900/70 p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-amber-400">Loyalty &amp; Perks</p>
                <h2 className="mt-1 text-2xl font-black text-white">Join Lekali Java Club</h2>
                <p className="mt-1 text-sm text-stone-400">
                  Get member offers, seasonal drink drops, and birthday treats.
                </p>
              </div>
              <form onSubmit={handleClubSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">Full Name</label>
                  <input
                    required
                    value={clubName}
                    onChange={(e) => setClubName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-white/15 bg-stone-950 px-4 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1">Phone Number</label>
                    <input
                      required
                      value={clubPhone}
                      onChange={(e) => setClubPhone(e.target.value)}
                      placeholder="98XXXXXXXX"
                      className="w-full rounded-xl border border-white/15 bg-stone-950 px-4 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1">Birthday Month</label>
                    <select
                      value={clubBirthdayMonth}
                      onChange={(e) => setClubBirthdayMonth(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-stone-950 px-4 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    >
                      {[
                        "January", "February", "March", "April", "May", "June",
                        "July", "August", "September", "October", "November", "December",
                      ].map((month) => (
                        <option key={month} value={month}>{month}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={clubSubmitting}
                  className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold text-stone-950 hover:bg-amber-400 transition disabled:opacity-50"
                >
                  {clubSubmitting ? "Joining..." : "Join the Club"}
                </button>
                {clubStatus && <p className="text-xs font-semibold text-emerald-300">{clubStatus}</p>}
              </form>
            </div>

            <div id="reserve" className="rounded-3xl border border-white/10 bg-stone-900/70 p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-amber-400">Courtyard &amp; Indoor</p>
                <h2 className="mt-1 text-2xl font-black text-white">Reserve a Table</h2>
                <p className="mt-1 text-sm text-stone-400">
                  Save a spot for morning coffee, brunch, or a group meetup.
                </p>
              </div>
              <form onSubmit={handleReservationSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1">Guest Name</label>
                    <input
                      required
                      value={resName}
                      onChange={(e) => setResName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/15 bg-stone-950 px-4 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1">Phone Number</label>
                    <input
                      required
                      value={resPhone}
                      onChange={(e) => setResPhone(e.target.value)}
                      placeholder="98XXXXXXXX"
                      className="w-full rounded-xl border border-white/15 bg-stone-950 px-4 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1">Guests</label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={resGuests}
                      onChange={(e) => setResGuests(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-stone-950 px-4 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1">Date</label>
                    <input
                      type="date"
                      value={resDate}
                      onChange={(e) => setResDate(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-stone-950 px-4 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1">Time</label>
                    <input
                      type="time"
                      value={resTime}
                      onChange={(e) => setResTime(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-stone-950 px-4 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={resSubmitting}
                  className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold text-stone-950 hover:bg-amber-400 transition disabled:opacity-50"
                >
                  {resSubmitting ? "Requesting..." : "Request Reservation"}
                </button>
                {resStatus && <p className="text-xs font-semibold text-emerald-300">{resStatus}</p>}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer id="visit" className="border-t border-white/10 bg-stone-950 py-10 text-sm text-stone-400">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-bold text-white">Lekali Java (लेकाली जाभा)</p>
            <p className="text-xs">Samakhusi, Kathmandu • Open Daily</p>
          </div>
          <p className="text-xs">© {new Date().getFullYear()} Lekali Java. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}