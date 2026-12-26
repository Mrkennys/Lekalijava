import React, { useEffect, useMemo, useState } from "react";

const ERP_API = "https://erp.lekalijava.com/api";
const NEPAL_OFFSET_MS = 345 * 60 * 1000;

const CATEGORY_ICONS = {
  ALL: "✨",
  Coffee: "☕",
  "Drinks & Matcha": "🍵",
  "Cold Drinks": "🥤",
  Juice: "🧃",
  Breakfast: "🍳",
  "Sandwiches & Wraps": "🥪",
  "Burgers & Nachos": "🍔",
  "Mo:Mo": "🥟",
  "Noodles & Thukpa": "🍜",
  "Paratha & Snacks": "🫓",
  "Lekali Style": "🌶️",
  Pizza: "🍕",
  Bakery: "🥐",
};

const CATEGORY_ORDER = [
  "Coffee",
  "Drinks & Matcha",
  "Juice",
  "Cold Drinks",
  "Breakfast",
  "Sandwiches & Wraps",
  "Burgers & Nachos",
  "Mo:Mo",
  "Noodles & Thukpa",
  "Paratha & Snacks",
  "Lekali Style",
  "Pizza",
  "Bakery",
];

const FALLBACK_MENU = [
  { id: "es-3", name: "Cappuccino", category: "Coffee", station: "BOT", priceNpr: 180 },
  { id: "es-4", name: "Cafe Latte", category: "Coffee", station: "BOT", priceNpr: 210 },
  { id: "hb-1", name: "V60 Hand Brew", category: "Coffee", station: "BOT", priceNpr: 250 },
  { id: "lsp-3", name: "Strawberry Matcha", category: "Drinks & Matcha", station: "BOT", priceNpr: 350 },
  { id: "jc-1", name: "Watermelon Juice", category: "Juice", station: "BOT", priceNpr: 250 },
  { id: "jc-4", name: "ABC Juice", category: "Juice", station: "BOT", priceNpr: 320 },
  { id: "cd-1", name: "Coke", category: "Cold Drinks", station: "BOT", priceNpr: 100 },
  { id: "bf-2", name: "Chicken Benedict", category: "Breakfast", station: "KOT", priceNpr: 499 },
  { id: "jm-1", name: "Jhol Mo:Mo (Chicken)", category: "Mo:Mo", station: "KOT", priceNpr: 310 },
  { id: "pz-7", name: "Newari Fire Crust Pizza", category: "Pizza", station: "KOT", priceNpr: 695 },
  { id: "bk-4ch", name: "Cheese Cake", category: "Bakery", station: "BOT", priceNpr: 280 },
];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function getNepalOpenStatus() {
  const npt = new Date(Date.now() + NEPAL_OFFSET_MS);
  const mins = npt.getUTCHours() * 60 + npt.getUTCMinutes();
  return mins >= 330 && mins < 1320;
}

function getNepalTodayIso() {
  return new Date(Date.now() + NEPAL_OFFSET_MS).toISOString().slice(0, 10);
}

function BrandWordmark({ heightClass = "h-8 sm:h-9" }) {
  const [failed, setFailed] = useState(false);
  if (!failed) {
    return (
      <img
        src="/logo-wordmark.png"
        alt="Lekali Java"
        onError={() => setFailed(true)}
        className={`${heightClass} w-auto rounded-lg bg-white px-2 py-1 object-contain shadow-2xs ring-1 ring-stone-900/10`}
      />
    );
  }
  return (
    <span className="font-serif-brand text-xl font-bold tracking-tight text-[#3A1F0D]">
      Lekali Java
    </span>
  );
}

function BrandSquareIcon({ size = "h-11 w-11" }) {
  const [failed, setFailed] = useState(false);
  if (!failed) {
    return (
      <img
        src="/logo-icon.png"
        alt="Lekali Java Emblem"
        onError={() => setFailed(true)}
        className={`${size} shrink-0 rounded-[24%] bg-white p-1 object-contain shadow-sm ring-1 ring-stone-900/10`}
      />
    );
  }
  return (
    <div className={`${size} shrink-0 rounded-[24%] bg-[#4A2A12] text-[#FAF6EF] flex items-center justify-center font-black`}>
      LJ
    </div>
  );
}

export default function App() {
  const [menu, setMenu] = useState(FALLBACK_MENU);
  const [menuSource, setMenuSource] = useState("loading");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [search, setSearch] = useState("");
  const [isOpenNow, setIsOpenNow] = useState(getNepalOpenStatus);

  // Table Reservation Form
  const [bookName, setBookName] = useState("");
  const [bookPhone, setBookPhone] = useState("");
  const [bookGuests, setBookGuests] = useState("2");
  const [bookDate, setBookDate] = useState(getNepalTodayIso);
  const [bookTime, setBookTime] = useState("16:00");
  const [bookZone, setBookZone] = useState("Outside Floor");
  const [bookNotes, setBookNotes] = useState("");
  const [bookSubmitting, setBookSubmitting] = useState(false);
  const [bookStatus, setBookStatus] = useState(null);

  // Lekali Java Club Form
  const [clubName, setClubName] = useState("");
  const [clubPhone, setClubPhone] = useState("");
  const [clubEmail, setClubEmail] = useState("");
  const [clubBirthday, setClubBirthday] = useState("");
  const [clubSubmitting, setClubSubmitting] = useState(false);
  const [clubStatus, setClubStatus] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setIsOpenNow(getNepalOpenStatus()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;
    fetch(`${ERP_API}/menu?public=1`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (data && Array.isArray(data.items) && data.items.length > 0) {
          setMenu(
            data.items.map((item) => ({
              id: String(item.id || ""),
              name: String(item.name || ""),
              category: String(item.category || "Coffee"),
              station: String(item.station || "KOT"),
              priceNpr: Number(item.priceNpr ?? item.price ?? 0),
            }))
          );
          setMenuSource("live");
        } else {
          setMenuSource("fallback");
        }
      })
      .catch(() => {
        if (active) setMenuSource("fallback");
      });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const counts = new Map();
    for (const item of menu) {
      counts.set(item.category, (counts.get(item.category) || 0) + 1);
    }
    const ordered = Array.from(counts.keys()).sort((a, b) => {
      const ia = CATEGORY_ORDER.indexOf(a);
      const ib = CATEGORY_ORDER.indexOf(b);
      if (ia === -1 && ib === -1) return a.localeCompare(b);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
    return [{ name: "ALL", count: menu.length }, ...ordered.map((name) => ({ name, count: counts.get(name) }))];
  }, [menu]);

  const filteredMenu = useMemo(() => {
    const q = search.trim().toLowerCase();
    return menu.filter((item) => {
      const catOk = selectedCategory === "ALL" || item.category === selectedCategory;
      const qOk = !q || item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [menu, selectedCategory, search]);

  const groupedMenu = useMemo(() => {
    const map = new Map();
    for (const item of filteredMenu) {
      if (!map.has(item.category)) map.set(item.category, []);
      map.get(item.category).push(item);
    }
    return Array.from(map.entries()).sort((a, b) => {
      const ia = CATEGORY_ORDER.indexOf(a[0]);
      const ib = CATEGORY_ORDER.indexOf(b[0]);
      if (ia === -1 && ib === -1) return a[0].localeCompare(b[0]);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
  }, [filteredMenu]);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!bookName.trim() || !bookPhone.trim()) return;
    setBookSubmitting(true);
    setBookStatus(null);
    try {
      const res = await fetch(`${ERP_API}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName: bookName.trim(),
          phone: bookPhone.trim(),
          guests: Number(bookGuests) || 2,
          date: bookDate,
          time: bookTime,
          zone: bookZone,
          notes: bookNotes.trim(),
        }),
      });
      const data = await res.json();
      if (res.ok && (data.ok || data.success)) {
        setBookStatus({
          ok: true,
          text: `Table reserved! Ref: ${data.id || "Confirmed"} — We look forward to hosting you.`,
        });
        setBookName("");
        setBookPhone("");
        setBookNotes("");
      } else {
        setBookStatus({ ok: false, text: data.error || "Could not complete booking. Please call +977 9761727987." });
      }
    } catch {
      setBookStatus({ ok: false, text: "Network issue. Please call +977 9761727987 to confirm directly." });
    } finally {
      setBookSubmitting(false);
    }
  };

  const handleClubSubmit = async (e) => {
    e.preventDefault();
    if (!clubName.trim() || !clubPhone.trim()) return;
    setClubSubmitting(true);
    setClubStatus(null);
    try {
      const res = await fetch(`${ERP_API}/customers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: clubName.trim(),
          phone: clubPhone.trim(),
          email: clubEmail.trim(),
          birthdayMonth: clubBirthday,
        }),
      });
      const data = await res.json();
      if (res.ok && (data.ok || data.success)) {
        setClubStatus({
          ok: true,
          text: data.updated
            ? "Welcome back! Your Lekali Java Club profile has been updated."
            : "Welcome to the Lekali Java Club! You are on the list for seasonal offers & birthday treats.",
        });
        setClubName("");
        setClubPhone("");
        setClubEmail("");
        setClubBirthday("");
      } else {
        setClubStatus({ ok: false, text: data.error || "Could not save membership right now." });
      }
    } catch {
      setClubStatus({ ok: false, text: "Connection error. Please try again in a moment." });
    } finally {
      setClubSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-0">
      {/* GLOSSY FROSTED NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-white/80 bg-[#FAF5EC]/88 backdrop-blur-xl shadow-2xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5 min-w-0">
            <BrandWordmark heightClass="h-9 sm:h-10" />
            <span
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-extrabold border ${
                isOpenNow
                  ? "bg-emerald-50 text-emerald-900 border-emerald-200"
                  : "bg-rose-50 text-rose-900 border-rose-200"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${isOpenNow ? "bg-emerald-500" : "bg-rose-500"}`} />
              {isOpenNow ? "Open Now" : "Closed"}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-bold text-stone-700">
            <a href="#menu" className="hover:text-[#4A2A12] transition-colors">Menu</a>
            <a href="#reserve" className="hover:text-[#4A2A12] transition-colors">Reserve</a>
            <a href="#club" className="hover:text-[#4A2A12] transition-colors">Java Club</a>
            <a href="#visit" className="hover:text-[#4A2A12] transition-colors">Visit Us</a>
          </nav>

          <a href="#reserve" className="espresso-btn rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-extrabold whitespace-nowrap">
            Book Table
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* HERO SECTION */}
        <section className="mx-auto max-w-6xl px-4 pt-8 pb-10 sm:px-6 sm:pt-14">
          <div className="glass-panel rounded-[2.2rem] p-6 sm:p-11 grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/90 border border-amber-200 px-3.5 py-1.5 text-xs font-extrabold text-[#5C3618]">
                  📍 Samakhusi Townplanning, Kathmandu
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-200 px-3 py-1.5 text-xs font-bold text-stone-600">
                  ⏰ 5:30 AM – 10:00 PM
                </span>
              </div>

              <h1 className="font-serif-brand text-3xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.08] tracking-tight text-[#2A170A]">
                Himalayan Coffee, Fresh Kitchen &amp; Courtyard Calm.
              </h1>

              <p className="text-sm sm:text-base font-medium leading-relaxed text-stone-600 max-w-xl">
                Single-origin espresso, ceremonial matcha, cold-pressed juices, and comforting Kathmandu favorites—served across our Inside Lounge, Garden Courtyard, and Rooftop.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a href="#menu" className="espresso-btn rounded-2xl px-6 py-3.5 text-sm font-extrabold">
                  Explore Live Menu ({menu.length})
                </a>
                <a href="#reserve" className="ios-tap gloss-surface rounded-2xl px-6 py-3.5 text-sm font-extrabold text-[#3A1F0D]">
                  Reserve a Seat
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="rounded-3xl bg-gradient-to-br from-[#5A3418] to-[#2B1609] p-5 text-[#FAF5EC] space-y-2 shadow-lg border border-amber-900/40">
                <BrandSquareIcon size="h-12 w-12" />
                <p className="font-serif-brand text-lg font-bold pt-2">3 Seating Zones</p>
                <p className="text-xs text-amber-100/85">Inside Lounge (F1–F20), Courtyard (G1–G15) &amp; Rooftop (R1–R8).</p>
              </div>
              <div className="gloss-surface rounded-3xl p-5 space-y-2">
                <span className="text-3xl">☕</span>
                <p className="font-serif-brand text-lg font-bold text-[#3A1F0D] pt-2">Early Mornings</p>
                <p className="text-xs text-stone-600">Fresh pours starting 5:30 AM daily through 10:00 PM.</p>
              </div>
              <div className="col-span-2 rounded-3xl bg-gradient-to-r from-amber-50 to-orange-50/80 border border-amber-200/90 p-5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#9A602E]">Live Kitchen &amp; Bar Sync</p>
                  <p className="text-sm font-bold text-[#2A170A] mt-0.5">
                    {menuSource === "live"
                      ? `● ${menu.length} live in-stock items from Lekali Java`
                      : `${menu.length} signature menu favorites`}
                  </p>
                </div>
                <a href="#club" className="ios-tap shrink-0 rounded-full bg-white border border-amber-300 px-4 py-2 text-xs font-black text-[#4A2A12] shadow-2xs">
                  Join Club →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* LIVE SYNCED MENU SECTION */}
        <section id="menu" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A602E]">Crafted Fresh Daily</p>
              <h2 className="font-serif-brand text-3xl sm:text-4xl font-bold text-[#2A170A] mt-1">Our Menu</h2>
            </div>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search coffee, mo:mo, juice, cake..."
              className="gloss-input w-full sm:w-72 rounded-2xl px-4 py-3 text-sm font-semibold"
            />
          </div>

          {/* Category Filter Chips */}
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {categories.map(({ name, count }) => (
              <button
                key={name}
                type="button"
                onClick={() => setSelectedCategory(name)}
                className={`ios-tap rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-extrabold whitespace-nowrap border ${
                  selectedCategory === name
                    ? "espresso-btn border-transparent"
                    : "gloss-surface text-stone-700"
                }`}
              >
                {CATEGORY_ICONS[name] || "🍽️"} {name === "ALL" ? "All Items" : name}{" "}
                <span className="opacity-70">({count})</span>
              </button>
            ))}
          </div>

          {groupedMenu.length === 0 ? (
            <div className="glass-panel rounded-3xl p-10 text-center text-sm font-bold text-stone-500">
              No menu items matched "{search}". Try another keyword.
            </div>
          ) : (
            <div className="space-y-8">
              {groupedMenu.map(([catName, items]) => (
                <div key={catName} className="space-y-3">
                  <div className="flex items-center justify-between border-b border-stone-300/70 pb-2">
                    <h3 className="font-serif-brand text-xl sm:text-2xl font-bold text-[#3A1F0D]">
                      {CATEGORY_ICONS[catName] || "🍽️"} {catName}
                    </h3>
                    <span className="rounded-full bg-white/80 border border-stone-200 px-3 py-0.5 text-xs font-bold text-stone-600">
                      {items.length} items
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => {
                      const isBar = item.station === "BOT";
                      return (
                        <div
                          key={item.id}
                          className="glass-panel rounded-2xl p-4 flex items-center justify-between gap-3 hover:shadow-md transition-shadow"
                        >
                          <div className="min-w-0">
                            <p className="text-sm sm:text-base font-extrabold text-[#23150E] truncate">{item.name}</p>
                            <span
                              className={`inline-block mt-1 rounded-full px-2.5 py-0.5 text-[10px] font-black ${
                                isBar
                                  ? "bg-sky-50 text-sky-900 border border-sky-200"
                                  : "bg-amber-50 text-amber-900 border border-amber-200"
                              }`}
                            >
                              {isBar ? "☕ Bar & Coffee" : "🍳 Fresh Kitchen"}
                            </span>
                          </div>
                          <span className="shrink-0 rounded-xl bg-amber-50 border border-amber-200/90 px-3 py-1.5 text-sm font-black text-[#4A2A12] tabular-nums">
                            NPR {item.priceNpr}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* TABLE RESERVATION + LEKALI JAVA CLUB */}
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 grid gap-6 lg:grid-cols-2">
          <div id="reserve" className="glass-panel rounded-[2rem] p-6 sm:p-8 space-y-5">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A602E]">Instant POS Sync</p>
              <h2 className="font-serif-brand text-2xl sm:text-3xl font-bold text-[#2A170A] mt-1">
                Reserve a Table
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                Your booking goes directly to our counter team in Samakhusi.
              </p>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-3.5 text-sm">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Full Name *</label>
                  <input required value={bookName} onChange={(e) => setBookName(e.target.value)} placeholder="Your name" className="gloss-input w-full rounded-2xl px-4 py-3 font-semibold" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Phone Number *</label>
                  <input required value={bookPhone} onChange={(e) => setBookPhone(e.target.value)} placeholder="98XXXXXXXX" className="gloss-input w-full rounded-2xl px-4 py-3 font-semibold" />
                </div>
              </div>

              <div className="grid gap-2.5 grid-cols-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Guests</label>
                  <input type="number" min="1" max="30" value={bookGuests} onChange={(e) => setBookGuests(e.target.value)} className="gloss-input w-full rounded-2xl px-3 py-3 font-bold" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Date</label>
                  <input type="date" value={bookDate} onChange={(e) => setBookDate(e.target.value)} className="gloss-input w-full rounded-2xl px-2.5 py-3 text-xs sm:text-sm font-semibold" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Time</label>
                  <input type="time" value={bookTime} onChange={(e) => setBookTime(e.target.value)} className="gloss-input w-full rounded-2xl px-2.5 py-3 text-xs sm:text-sm font-semibold" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">Preferred Seating</label>
                <div className="grid grid-cols-3 gap-2">
                  {["Inside Floor", "Outside Floor", "Rooftop"].map((z) => (
                    <button
                      key={z}
                      type="button"
                      onClick={() => setBookZone(z)}
                      className={`ios-tap rounded-xl py-2.5 text-xs font-extrabold border ${
                        bookZone === z ? "espresso-btn border-transparent" : "bg-white text-stone-700 border-stone-300"
                      }`}
                    >
                      {z === "Outside Floor" ? "Courtyard" : z}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Special Request (Optional)</label>
                <input value={bookNotes} onChange={(e) => setBookNotes(e.target.value)} placeholder="Birthday table, quiet work corner..." className="gloss-input w-full rounded-2xl px-4 py-3" />
              </div>

              {bookStatus && (
                <p className={`rounded-2xl px-4 py-3 text-xs font-bold ${bookStatus.ok ? "bg-emerald-50 text-emerald-900 border border-emerald-200" : "bg-rose-50 text-rose-900 border border-rose-200"}`}>
                  {bookStatus.text}
                </p>
              )}

              <button type="submit" disabled={bookSubmitting} className="espresso-btn w-full rounded-2xl py-3.5 text-sm font-extrabold disabled:opacity-60">
                {bookSubmitting ? "Confirming..." : "Confirm Table Reservation"}
              </button>
            </form>
          </div>

          <div id="club" className="glass-panel rounded-[2rem] p-6 sm:p-8 space-y-5 flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A602E]">Regulars &amp; Rewards</p>
                <h2 className="font-serif-brand text-2xl sm:text-3xl font-bold text-[#2A170A] mt-1">
                  Join Lekali Java Club
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 mt-1">
                  Get seasonal drink drops, member-only coffee perks, and a birthday treat on us.
                </p>
              </div>

              <form onSubmit={handleClubSubmit} className="space-y-3.5 text-sm">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Full Name *</label>
                  <input required value={clubName} onChange={(e) => setClubName(e.target.value)} placeholder="Your full name" className="gloss-input w-full rounded-2xl px-4 py-3 font-semibold" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Phone Number *</label>
                  <input required value={clubPhone} onChange={(e) => setClubPhone(e.target.value)} placeholder="98XXXXXXXX" className="gloss-input w-full rounded-2xl px-4 py-3 font-semibold" />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Email (Optional)</label>
                    <input type="email" value={clubEmail} onChange={(e) => setClubEmail(e.target.value)} placeholder="you@email.com" className="gloss-input w-full rounded-2xl px-4 py-3" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Birthday Month</label>
                    <select value={clubBirthday} onChange={(e) => setClubBirthday(e.target.value)} className="gloss-input w-full rounded-2xl px-4 py-3 font-semibold">
                      <option value="">Select month...</option>
                      {MONTHS.map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {clubStatus && (
                  <p className={`rounded-2xl px-4 py-3 text-xs font-bold ${clubStatus.ok ? "bg-emerald-50 text-emerald-900 border border-emerald-200" : "bg-rose-50 text-rose-900 border border-rose-200"}`}>
                    {clubStatus.text}
                  </p>
                )}

                <button type="submit" disabled={clubSubmitting} className="espresso-btn w-full rounded-2xl py-3.5 text-sm font-extrabold disabled:opacity-60">
                  {clubSubmitting ? "Joining..." : "Join Lekali Java Club"}
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* VISIT US */}
        <section id="visit" className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
          <div className="glass-panel rounded-[2rem] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-1.5">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A602E]">Visit the Café</p>
              <h2 className="font-serif-brand text-2xl sm:text-3xl font-bold text-[#2A170A]">
                Samakhusi Townplanning, Kathmandu
              </h2>
              <p className="text-sm font-semibold text-stone-600">
                Open Daily: 05:30 AM – 10:00 PM • Phone: +977 9761727987 • Email: Kenish.shrestha01@gmail.com
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a href="tel:+9779761727987" className="espresso-btn rounded-2xl px-5 py-3 text-xs sm:text-sm font-extrabold">
                📞 Call Café
              </a>
              <a
                href="https://maps.google.com/?q=Lekali+Java+Samakhusi+Kathmandu"
                target="_blank"
                rel="noreferrer"
                className="ios-tap gloss-surface rounded-2xl px-5 py-3 text-xs sm:text-sm font-extrabold text-[#3A1F0D]"
              >
                🗺️ Open in Google Maps
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-300/60 bg-white/70 py-6 text-center text-xs font-semibold text-stone-500">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <BrandWordmark heightClass="h-7" />
            <span>• Samakhusi, Kathmandu</span>
          </div>
          <p>Powered by Kenish Shrestha • www.lekalijava.com</p>
        </div>
      </footer>

      {/* Mobile One-Thumb Quick Dock */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/80 bg-[#FAF5EC]/95 backdrop-blur-xl px-2 pt-2 pb-safe">
        <div className="grid grid-cols-4 gap-1.5 text-[11px] font-black">
          <a href="#menu" className="ios-tap gloss-surface rounded-2xl py-2.5 text-center text-[#3A1F0D]">
            ☕ Menu
          </a>
          <a href="#reserve" className="ios-tap espresso-btn rounded-2xl py-2.5 text-center">
            📅 Book
          </a>
          <a href="#club" className="ios-tap gloss-surface rounded-2xl py-2.5 text-center text-[#3A1F0D]">
            ⭐ Club
          </a>
          <a href="tel:+9779761727987" className="ios-tap gloss-surface rounded-2xl py-2.5 text-center text-emerald-900">
            📞 Call
          </a>
        </div>
      </nav>
    </div>
  );
}