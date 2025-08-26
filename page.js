
"use client";
import { useEffect, useState } from "react";
import OfferCard from "../components/OfferCard";

export default function Home() {
  const [offers, setOffers] = useState([]);
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => { fetch("/data/offers.json").then(r=>r.json()).then(setOffers); }, []);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(); end.setHours(23,59,59,999);
      const diff = Math.max(0, end - now);
      const h = String(Math.floor(diff / 3.6e6)).padStart(2,"0");
      const m = String(Math.floor((diff % 3.6e6)/6e4)).padStart(2,"0");
      const s = String(Math.floor((diff % 6e4)/1e3)).padStart(2,"0");
      setTimeLeft(`${h}:${m}:${s}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const today = offers.find(o=>o.tag==="today");
  const others = offers.filter(o=>o.tag!=="today");

  return (
    <main className="container py-8">
      <header className="flex flex-col md:flex-row items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="Crispy Chicken" className="h-10 w-10"/>
          <h1 className="text-2xl font-extrabold">Crispy Chicken UAE</h1>
        </div>
        <div className="text-sm text-gray-600">
          Hotline <a className="underline" href="tel:600527488">600527488</a> · WhatsApp <a className="underline" href="https://wa.me/971509021993" target="_blank" rel="noopener">0509021993</a>
        </div>
      </header>

      {/* Today's offer banner */}
      <section className="card mb-6 bg-gradient-to-r from-rose-600 to-amber-500 text-white">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">🔥 Today’s Deal ends in</h2>
            <p className="text-3xl font-mono">{timeLeft}</p>
            {today && <p className="opacity-90 mt-2">{today.title} — {today.price}</p>}
          </div>
          <a
            className="btn bg-white text-rose-700 hover:bg-gray-100"
            href={`https://wa.me/971509021993?text=${encodeURIComponent("Hello! I want to order the Today’s Deal.")}`}
            target="_blank" rel="noopener"
          >
            Order Today’s Deal
          </a>
        </div>
      </section>

      {/* Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {today && <OfferCard offer={today} />}
        {others.map((offer, i) => <OfferCard key={i} offer={offer} />)}
      </section>

      <footer className="text-center text-sm text-gray-500 mt-10 py-8">
        © 2025 Crispy Chicken UAE — All rights reserved.
      </footer>
    </main>
  );
}
