import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Sparkles, X } from "lucide-react";
import { weddingData } from "../config/weddingData";

function indiaDate() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

export default function WeddingDayCelebration() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (indiaDate() === weddingData.wedding.date) setVisible(true);
  }, []);
  return <AnimatePresence>{visible && <motion.div className="fixed inset-0 z-[110] flex items-center justify-center overflow-hidden bg-[#4F0F1A]/90 px-5 text-center backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><button onClick={() => setVisible(false)} aria-label="Close wedding day celebration" className="absolute right-5 top-5 rounded-full border border-[#C6973F]/70 p-2 text-white"><X size={20}/></button><div aria-hidden="true" className="pointer-events-none absolute inset-0">{Array.from({ length: 24 }, (_, i) => <motion.span key={i} className="absolute text-[#E7C477]" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 23) % 100}%` }} animate={{ y: [0, -35, 0], rotate: [0, 180, 360], opacity: [0.3, 1, 0.3] }} transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: i * 0.08 }}><Sparkles size={15 + (i % 3) * 5}/></motion.span>)}</div><motion.div initial={{ y: 25, scale: 0.9 }} animate={{ y: 0, scale: 1 }} className="relative max-w-xl rounded-3xl border border-[#C6973F] bg-gradient-to-b from-[#FFFDF8] to-[#F2E6D0] p-8 shadow-2xl sm:p-12"><Heart className="mx-auto mb-4 fill-[#B8332A]/20 text-[#7D1D2C]" size={34}/><p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#A67B28]">Today is the day</p><h1 className="mt-3 font-serif text-4xl font-semibold text-[#7D1D2C] sm:text-6xl">We are getting married!</h1><p className="mt-4 font-serif text-xl text-[#6C5A55]">{weddingData.couple.groom.name} & {weddingData.couple.bride.name}</p><p className="mt-3 text-sm text-[#6C5A55]">With grateful hearts, we celebrate the beginning of forever. Thank you for your love and blessings.</p><button onClick={() => setVisible(false)} className="mt-7 rounded-full bg-[#7D1D2C] px-6 py-3 text-xs font-semibold tracking-wider text-white">Continue to Invitation</button></motion.div></motion.div>}</AnimatePresence>;
}
