import { useState } from "react";
import { Heart, Send, Sparkles } from "lucide-react";
import { weddingData } from "../config/weddingData";

const defaultWishes = [
  { name: "With love", message: "Wishing you both a lifetime of laughter, understanding and togetherness." },
  { name: "Family blessings", message: "May your new journey be filled with happiness, prosperity and endless love." },
  { name: " शुभେଚ୍ଛା ", message: "May every day bring you closer and every year make your bond stronger." },
];

export default function WishesWall() {
  const [guestName, setGuestName] = useState("");
  const [wish, setWish] = useState("");
  const [copied, setCopied] = useState(false);
  const shareWish = async (event) => {
    event.preventDefault();
    if (!guestName.trim() || !wish.trim()) return;
    const message = `A wedding wish for ${weddingData.couple.groom.name} & ${weddingData.couple.bride.name}\nFrom: ${guestName.trim()}\n\n${wish.trim()}`;
    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setCopied(true);
  };

  return (
    <section id="wishes" className="relative overflow-hidden border-y border-[#DFC89B] bg-[#FFFDF8] px-4 py-16 sm:px-6 sm:py-20">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#B8332A]/[0.07] blur-3xl" />
      <div className="relative mx-auto max-w-5xl">
        <div className="text-center"><Heart className="mx-auto fill-[#B8332A]/15 text-[#7D1D2C]" size={26}/><p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A67B28]">Your words mean the world</p><h2 className="mt-2 font-serif text-3xl font-semibold text-[#7D1D2C] sm:text-4xl">Blessings & Wishes</h2><p className="mx-auto mt-3 max-w-xl text-xs text-[#6C5A55]">Send your love and blessings to the couple as they begin their new journey.</p></div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {defaultWishes.map((item) => <article key={item.name} className="rounded-2xl border border-[#DFC89B] bg-gradient-to-br from-[#FAF4E8] to-white p-5 shadow-sm"><Sparkles size={17} className="mb-3 text-[#C6973F]"/><p className="font-serif text-lg italic leading-relaxed text-[#6C5A55]">“{item.message}”</p><p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7D1D2C]">{item.name}</p></article>)}
        </div>
        <form onSubmit={shareWish} className="mx-auto mt-9 max-w-2xl rounded-2xl border border-[#C6973F]/70 bg-[#FAF4E8] p-5 shadow-[0_14px_35px_-24px_rgba(42,29,27,0.45)] sm:p-7">
          <h3 className="font-serif text-2xl font-semibold text-[#7D1D2C]">Leave a blessing</h3>
          <label className="mt-4 block text-xs font-semibold text-[#6C5A55]">Your name</label><input required maxLength={70} value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="Enter your name" className="mt-1.5 min-h-11 w-full rounded-lg border border-[#DFC89B] bg-white px-3 text-sm outline-none focus:border-[#7D1D2C]"/>
          <label className="mt-4 block text-xs font-semibold text-[#6C5A55]">Your message</label><textarea required maxLength={500} rows={4} value={wish} onChange={(e) => setWish(e.target.value)} placeholder="Write your heartfelt wishes..." className="mt-1.5 w-full rounded-lg border border-[#DFC89B] bg-white px-3 py-2 text-sm outline-none focus:border-[#7D1D2C]"/>
          <button type="submit" className="mt-4 inline-flex min-h-9 items-center justify-center gap-2 rounded-full bg-[#7D1D2C] px-6 py-2.5 text-xs font-semibold tracking-wider text-white transition hover:bg-[#5E1320]"><Send size={14}/> Share on WhatsApp</button>
          {copied && <p className="mt-3 text-xs text-[#1D4E4E]">WhatsApp share window opened. Send the message to share your blessing.</p>}
          {/* <p className="mt-3 text-[10px] leading-relaxed text-[#806F66]">This static invitation does not store submitted wishes or display guest submissions publicly. Your message is shared through WhatsApp.</p> */}
        </form>
      </div>
    </section>
  );
}
