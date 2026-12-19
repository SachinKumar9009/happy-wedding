// import { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "motion/react";
// import { Heart, Sparkles, Crown } from "lucide-react";
// import { weddingData } from "../config/weddingData";

// // Convert wedding date and time into IST timestamp
// const getWeddingTimestamp = () => {
//   const { date, time } = weddingData.wedding;

//   const [hoursMinutes, period] = time.trim().split(/\s+/);
//   let [hours, minutes] = hoursMinutes.split(":").map(Number);

//   if (period?.toUpperCase() === "PM" && hours !== 12) {
//     hours += 12;
//   }

//   if (period?.toUpperCase() === "AM" && hours === 12) {
//     hours = 0;
//   }

//   const dateTime = `${date}T${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:00+05:30`;

//   return new Date(dateTime).getTime();
// };

// // Calculate remaining time
// const calculateCountdown = () => {
//   const difference = getWeddingTimestamp() - Date.now();

//   if (difference <= 0) {
//     return {
//       days: 0,
//       hours: 0,
//       minutes: 0,
//       seconds: 0,
//       completed: true,
//     };
//   }

//   return {
//     days: Math.floor(difference / (1000 * 60 * 60 * 24)),
//     hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
//     minutes: Math.floor((difference / (1000 * 60)) % 60),
//     seconds: Math.floor((difference / 1000) % 60),
//     completed: false,
//   };
// };

// // Decorative Patachitra gold & vermilion divider
// const GoldDivider = ({ className = "" }) => (
//   <div className={`flex items-center justify-center gap-3 ${className}`}>
//     <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />

//     <span className="w-2.5 h-2.5 rounded-full border border-[#7D1D2C] bg-[#B8332A]/75" />

//     <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#DFC89B] to-[#C6973F]" />
//   </div>
// );

// // Subtle Patachitra corner botanical accent
// const CornerFloralAccent = () => (
//   <>
//     <svg
//       viewBox="0 0 150 150"
//       className="pointer-events-none absolute -top-2 -left-2 w-24 h-24 sm:w-32 sm:h-32 opacity-85"
//       aria-hidden="true"
//     >
//       <circle cx="28" cy="28" r="34" fill="#C6973F" fillOpacity="0.16" />
//       <path
//         d="M14 14 C38 26 60 44 78 70"
//         fill="none"
//         stroke="#7D1D2C"
//         strokeWidth="1.25"
//         strokeLinecap="round"
//       />
//       <circle cx="34" cy="34" r="8.5" fill="#B8332A" fillOpacity="0.78" />
//       <circle cx="44" cy="28" r="6" fill="#C6973F" fillOpacity="0.78" />
//       <circle cx="34" cy="34" r="2" fill="#FFFDF8" />
//     </svg>

//     <svg
//       viewBox="0 0 150 150"
//       className="pointer-events-none absolute -bottom-2 -right-2 w-24 h-24 sm:w-32 sm:h-32 opacity-85 -scale-x-100 -scale-y-100"
//       aria-hidden="true"
//     >
//       <circle cx="28" cy="28" r="34" fill="#1D4E4E" fillOpacity="0.14" />
//       <path
//         d="M14 14 C38 26 60 44 78 70"
//         fill="none"
//         stroke="#7D1D2C"
//         strokeWidth="1.25"
//         strokeLinecap="round"
//       />
//       <circle cx="34" cy="34" r="8.5" fill="#C6973F" fillOpacity="0.82" />
//       <circle cx="44" cy="28" r="6" fill="#B8332A" fillOpacity="0.75" />
//       <circle cx="34" cy="34" r="2" fill="#FFFDF8" />
//     </svg>
//   </>
// );

// // Single countdown unit
// const TimeUnit = ({ value, label, index }) => (
//   <motion.div
//     initial={{ opacity: 0, y: 28 }}
//     whileInView={{ opacity: 1, y: 0 }}
//     viewport={{ once: true }}
//     transition={{
//       delay: index * 0.12,
//       duration: 0.7,
//       ease: "easeOut",
//     }}
//     className="relative group"
//   >
//     {/* Temple gold & crimson frame */}
//     <div className="relative p-[1.5px] rounded-xl bg-gradient-to-b from-[#C6973F] via-[#7D1D2C]/75 to-[#DFC89B] shadow-[0_14px_30px_-14px_rgba(42,29,27,0.25)]">
//       <div className="relative rounded-xl bg-gradient-to-b from-[#FFFDF8] via-[#FAF4E8] to-[#F2E6D0] px-1.5 py-4 sm:px-4 sm:py-8 border border-[#DFC89B]/80">
//         {/* Corner temple-gold accents */}
//         <span className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-[#7D1D2C]" />
//         <span className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-[#7D1D2C]" />
//         <span className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-[#7D1D2C]" />
//         <span className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-[#7D1D2C]" />

//         {/* Small top sindoor dot */}
//         <div className="flex justify-center mb-3">
//           <div className="w-2 h-2 rounded-full bg-[#B8332A] border border-[#C6973F]" />
//         </div>

//         {/* Countdown Number */}
//         <AnimatePresence mode="popLayout">
//           <motion.p
//             key={value}
//             initial={{ opacity: 0, y: 8 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -8 }}
//             transition={{ duration: 0.25 }}
//             className="font-serif font-semibold text-3xl sm:text-5xl md:text-6xl text-[#7D1D2C] tabular-nums leading-none"
//           >
//             {String(value).padStart(2, "0")}
//           </motion.p>
//         </AnimatePresence>

//         {/* Temple gold divider */}
//         <div className="w-8 h-px mx-auto my-4 bg-gradient-to-r from-transparent via-[#C6973F] to-transparent" />

//         {/* Unit label */}
//         <p className="text-[9px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#6C5A55]">
//           {label}
//         </p>
//       </div>
//     </div>
//   </motion.div>
// );

// const Countdown = () => {
//   const [countdown, setCountdown] = useState(calculateCountdown);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCountdown(calculateCountdown());
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   const timeUnits = [
//     { label: "Days", value: countdown.days },
//     { label: "Hours", value: countdown.hours },
//     { label: "Minutes", value: countdown.minutes },
//     { label: "Seconds", value: countdown.seconds },
//   ];

//   const { groom, bride } = weddingData.couple;

//   return (
//     <section
//       id="countdown"
//       className="relative overflow-hidden bg-gradient-to-b from-[#F2E6D0] via-[#FAF4E8] to-[#FFFDF8] px-4 sm:px-6 py-14 sm:py-20 border-y border-[#DFC89B]"
//     >
//       {/* Patachitra Ivory & Parchment Backdrop */}
//       <div className="absolute inset-0 pointer-events-none overflow-hidden">
//         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#F2E6D0_0%,#FAF4E8_62%,#FFFDF8_100%)] opacity-90" />

//         <div
//           className="absolute inset-0 opacity-[0.13]"
//           style={{
//             backgroundImage:
//               "radial-gradient(circle at center, transparent 0 15px, #C6973F 16px, transparent 17px)",
//             backgroundSize: "65px 65px",
//           }}
//         />

//         <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#C6973F]/14 blur-[120px]" />

//         <div className="absolute -bottom-28 -left-20 w-80 h-80 rounded-full bg-[#B8332A]/10 blur-[105px]" />
//         <div className="absolute -bottom-28 -right-20 w-80 h-80 rounded-full bg-[#1D4E4E]/10 blur-[105px]" />

//         {/* Delicate outer borders */}
//         <div className="absolute inset-3 sm:inset-7 rounded-3xl border border-[#DFC89B]" />
//         <div className="absolute inset-5 sm:inset-10 rounded-2xl border border-[#7D1D2C]/25" />

//         <CornerFloralAccent />
//       </div>

//       {/* Main Content */}
//       <div className="relative z-10 max-w-5xl mx-auto text-center">
//         {/* Emblem Badge */}
//         <motion.div
//           initial={{ opacity: 0, y: -15 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="flex flex-col items-center mb-7"
//         >
//           <div className="flex items-center justify-center w-14 h-14 rounded-full border border-[#C6973F] bg-[#FFFDF8] shadow-[0_10px_24px_-8px_rgba(42,29,27,0.22),inset_0_0_0_3px_#F2E6D0]">
//             <Crown size={24} strokeWidth={1.35} className="text-[#7D1D2C]" />
//           </div>

//           <GoldDivider className="w-40 mt-5" />
//         </motion.div>

//         {/* Section Heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//         >
//           <p className="mb-4 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.35em] text-[#1D4E4E]">
//             A Beautiful Beginning
//           </p>

//           <h2 className="font-serif font-semibold text-3xl sm:text-5xl md:text-6xl text-[#7D1D2C] tracking-wide leading-tight">
//             Counting Every Moment
//           </h2>

//           <p className="mt-5 text-sm sm:text-base text-[#2A1D1B] font-normal tracking-wide">
//             Until the celebration of
//           </p>

//           <p className="mt-2 font-serif font-semibold text-lg sm:text-xl text-[#7D1D2C]">
//             {groom.name} &amp; {bride.name}
//           </p>
//         </motion.div>

//         {/* Countdown Display */}
//         {countdown.completed ? (
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.8 }}
//             className="relative mt-12 max-w-2xl mx-auto p-[1.5px] rounded-2xl bg-gradient-to-r from-transparent via-[#C6973F] to-transparent"
//           >
//             <div className="rounded-2xl bg-[#FFFDF8]/95 px-5 py-12 sm:py-16 border border-[#DFC89B] shadow-[0_16px_36px_-14px_rgba(42,29,27,0.22)]">
//               <motion.div
//                 animate={{ rotate: [0, 10, -10, 0] }}
//                 transition={{ duration: 4, repeat: Infinity }}
//               >
//                 <Sparkles size={38} className="mx-auto mb-6 text-[#B8332A]" />
//               </motion.div>

//               <h3 className="font-serif font-semibold text-3xl sm:text-5xl text-[#7D1D2C]">
//                 The Celebration Has Begun!
//               </h3>

//               <p className="mt-5 text-sm sm:text-base text-[#2A1D1B] font-normal leading-relaxed">
//                 {groom.name} &amp; {bride.name}&apos;s special day is here.
//               </p>

//               <p
//                 lang="or"
//                 className="mt-4 text-xl sm:text-2xl text-[#B8332A] font-odia tracking-widest"
//               >
//                 ଶୁଭ ବିବାହ
//               </p>
//             </div>
//           </motion.div>
//         ) : (
//           <div className="mt-8 sm:mt-14 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-5 md:gap-7 max-w-3xl mx-auto">
//             {timeUnits.map((unit, index) => (
//               <TimeUnit
//                 key={unit.label}
//                 value={unit.value}
//                 label={unit.label}
//                 index={index}
//               />
//             ))}
//           </div>
//         )}

//         {/* Wedding Date Details */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ delay: 0.4, duration: 0.8 }}
//           className="mt-8 sm:mt-14"
//         >
//           <GoldDivider className="max-w-[220px] mx-auto mb-6" />

//           <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B8332A] mb-3">
//             Save The Date
//           </p>

//           <p className="font-serif font-semibold text-xl sm:text-2xl text-[#7D1D2C]">
//             {weddingData.wedding.displayDate}
//           </p>

//           <p className="mt-2 text-sm text-[#6C5A55] font-normal tracking-widest">
//             {weddingData.wedding.time} IST
//           </p>

//           <p
//             lang="or"
//             className="mt-6 text-xl sm:text-2xl text-[#B8332A] font-odia tracking-[0.2em]"
//           >
//             ଶୁଭ ବିବାହ
//           </p>
//         </motion.div>

//         {/* Bottom Ornament */}
//         <motion.div
//           animate={{
//             opacity: [0.55, 1, 0.55],
//             y: [0, 5, 0],
//           }}
//           transition={{
//             duration: 3,
//             repeat: Infinity,
//           }}
//           className="mt-9 flex justify-center items-center gap-3 text-[#C6973F]"
//         >
//           <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C6973F]" />
//           <Heart size={16} className="text-[#7D1D2C] fill-[#B8332A]/65" />
//           <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C6973F]" />
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Countdown;











import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Sparkles, Crown } from "lucide-react";
import { weddingData } from "../config/weddingData";

// Convert wedding date and time into IST timestamp
const getWeddingTimestamp = () => {
  const { date, time } = weddingData.wedding;

  const [hoursMinutes, period] = time.trim().split(/\s+/);
  let [hours, minutes] = hoursMinutes.split(":").map(Number);

  if (period?.toUpperCase() === "PM" && hours !== 12) {
    hours += 12;
  }

  if (period?.toUpperCase() === "AM" && hours === 12) {
    hours = 0;
  }

  const dateTime = `${date}T${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:00+05:30`;

  return new Date(dateTime).getTime();
};

// Calculate remaining time
const calculateCountdown = () => {
  const difference = getWeddingTimestamp() - Date.now();

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      completed: true,
    };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    completed: false,
  };
};

// Decorative Patachitra gold & vermilion divider
const GoldDivider = ({ className = "" }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`}>
    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />

    <span className="w-2.5 h-2.5 rounded-full border border-[#7D1D2C] bg-[#B8332A]/75" />

    <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#DFC89B] to-[#C6973F]" />
  </div>
);

// Subtle Patachitra corner botanical accent
const CornerFloralAccent = () => (
  <>
    <svg
      viewBox="0 0 150 150"
      className="pointer-events-none absolute -top-2 -left-2 w-24 h-24 sm:w-32 sm:h-32 opacity-85"
      aria-hidden="true"
    >
      <circle cx="28" cy="28" r="34" fill="#C6973F" fillOpacity="0.16" />
      <path
        d="M14 14 C38 26 60 44 78 70"
        fill="none"
        stroke="#7D1D2C"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="34" cy="34" r="8.5" fill="#B8332A" fillOpacity="0.78" />
      <circle cx="44" cy="28" r="6" fill="#C6973F" fillOpacity="0.78" />
      <circle cx="34" cy="34" r="2" fill="#FFFDF8" />
    </svg>

    <svg
      viewBox="0 0 150 150"
      className="pointer-events-none absolute -bottom-2 -right-2 w-24 h-24 sm:w-32 sm:h-32 opacity-85 -scale-x-100 -scale-y-100"
      aria-hidden="true"
    >
      <circle cx="28" cy="28" r="34" fill="#1D4E4E" fillOpacity="0.14" />
      <path
        d="M14 14 C38 26 60 44 78 70"
        fill="none"
        stroke="#7D1D2C"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="34" cy="34" r="8.5" fill="#C6973F" fillOpacity="0.82" />
      <circle cx="44" cy="28" r="6" fill="#B8332A" fillOpacity="0.75" />
      <circle cx="34" cy="34" r="2" fill="#FFFDF8" />
    </svg>
  </>
);

// Single countdown unit
const TimeUnit = ({ value, label, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{
      delay: index * 0.12,
      duration: 0.7,
      ease: "easeOut",
    }}
    className="relative group"
  >
    {/* Temple gold & crimson frame */}
    <div className="relative p-[1.5px] rounded-xl bg-gradient-to-b from-[#C6973F] via-[#7D1D2C]/75 to-[#DFC89B] shadow-[0_14px_30px_-14px_rgba(42,29,27,0.25)]">
      <div className="relative rounded-xl bg-gradient-to-b from-[#FFFDF8] via-[#FAF4E8] to-[#F2E6D0] px-1.5 py-4 sm:px-4 sm:py-8 border border-[#DFC89B]/80">
        {/* Corner temple-gold accents */}
        <span className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-[#7D1D2C]" />
        <span className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-[#7D1D2C]" />
        <span className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-[#7D1D2C]" />
        <span className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-[#7D1D2C]" />

        {/* Small top sindoor dot */}
        <div className="flex justify-center mb-3">
          <div className="w-2 h-2 rounded-full bg-[#B8332A] border border-[#C6973F]" />
        </div>

        {/* Countdown Number */}
        <AnimatePresence mode="popLayout">
          <motion.p
            key={value}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="font-serif font-semibold text-3xl sm:text-5xl md:text-6xl text-[#7D1D2C] tabular-nums leading-none"
          >
            {String(value).padStart(2, "0")}
          </motion.p>
        </AnimatePresence>

        {/* Temple gold divider */}
        <div className="w-8 h-px mx-auto my-4 bg-gradient-to-r from-transparent via-[#C6973F] to-transparent" />

        {/* Unit label */}
        <p className="text-[9px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#6C5A55]">
          {label}
        </p>
      </div>
    </div>
  </motion.div>
);

const Countdown = () => {
  const [countdown, setCountdown] = useState(calculateCountdown);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(calculateCountdown());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: "Days", value: countdown.days },
    { label: "Hours", value: countdown.hours },
    { label: "Minutes", value: countdown.minutes },
    { label: "Seconds", value: countdown.seconds },
  ];

  const { groom, bride } = weddingData.couple;

  return (
    <section
      id="countdown"
      className="relative overflow-hidden bg-gradient-to-b from-[#F2E6D0] via-[#FAF4E8] to-[#FFFDF8] px-4 sm:px-6 py-14 sm:py-20 border-y border-[#DFC89B]"
    >
      {/* Patachitra Ivory & Parchment Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#F2E6D0_0%,#FAF4E8_62%,#FFFDF8_100%)] opacity-90" />

        <div
          className="absolute inset-0 opacity-[0.13]"
          style={{
            backgroundImage:
              "radial-gradient(circle at center, transparent 0 15px, #C6973F 16px, transparent 17px)",
            backgroundSize: "65px 65px",
          }}
        />

        <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#C6973F]/14 blur-[120px]" />

        <div className="absolute -bottom-28 -left-20 w-80 h-80 rounded-full bg-[#B8332A]/10 blur-[105px]" />
        <div className="absolute -bottom-28 -right-20 w-80 h-80 rounded-full bg-[#1D4E4E]/10 blur-[105px]" />

        {/* Delicate outer borders */}
        <div className="absolute inset-3 sm:inset-7 rounded-3xl border border-[#DFC89B]" />
        <div className="absolute inset-5 sm:inset-10 rounded-2xl border border-[#7D1D2C]/25" />

        <CornerFloralAccent />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Emblem Badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-7"
        >
          <div className="flex items-center justify-center w-14 h-14 rounded-full border border-[#C6973F] bg-[#FFFDF8] shadow-[0_10px_24px_-8px_rgba(42,29,27,0.22),inset_0_0_0_3px_#F2E6D0]">
            <Crown size={24} strokeWidth={1.35} className="text-[#7D1D2C]" />
          </div>

          <GoldDivider className="w-40 mt-5" />
        </motion.div>

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-4 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.35em] text-[#1D4E4E]">
            A Beautiful Beginning
          </p>

          <h2 className="font-serif font-semibold text-3xl sm:text-5xl md:text-6xl text-[#7D1D2C] tracking-wide leading-tight">
            Counting Every Moment
          </h2>

          <p className="mt-5 text-sm sm:text-base text-[#2A1D1B] font-normal tracking-wide">
            Until the celebration of
          </p>

          <p className="mt-2 font-serif font-semibold text-lg sm:text-xl text-[#7D1D2C]">
            {groom.name} &amp; {bride.name}
          </p>
        </motion.div>

        {/* Countdown Display */}
        {countdown.completed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative mt-12 max-w-2xl mx-auto p-[1.5px] rounded-2xl bg-gradient-to-r from-transparent via-[#C6973F] to-transparent"
          >
            <div className="rounded-2xl bg-[#FFFDF8]/95 px-5 py-12 sm:py-16 border border-[#DFC89B] shadow-[0_16px_36px_-14px_rgba(42,29,27,0.22)]">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Sparkles size={38} className="mx-auto mb-6 text-[#B8332A]" />
              </motion.div>

              <h3 className="font-serif font-semibold text-3xl sm:text-5xl text-[#7D1D2C]">
                The Celebration Has Begun!
              </h3>

              <p className="mt-5 text-sm sm:text-base text-[#2A1D1B] font-normal leading-relaxed">
                {groom.name} &amp; {bride.name}&apos;s special day is here.
              </p>

              <p
                lang="or"
                className="mt-4 text-xl sm:text-2xl text-[#B8332A] font-odia tracking-widest"
              >
                ଶୁଭ ବିବାହ
              </p>
            </div>
          </motion.div>
        ) : (
          <div className="mt-8 sm:mt-14 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-5 md:gap-7 max-w-3xl mx-auto">
            {timeUnits.map((unit, index) => (
              <TimeUnit
                key={unit.label}
                value={unit.value}
                label={unit.label}
                index={index}
              />
            ))}
          </div>
        )}

        {/* Wedding Date Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-8 sm:mt-14"
        >
          <GoldDivider className="max-w-[220px] mx-auto mb-6" />

          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B8332A] mb-3">
            Save The Date
          </p>

          <p className="font-serif font-semibold text-xl sm:text-2xl text-[#7D1D2C]">
            {weddingData.wedding.displayDate}
          </p>

          <p className="mt-2 text-sm text-[#6C5A55] font-normal tracking-widest">
            {weddingData.wedding.time} IST
          </p>

          <p
            lang="or"
            className="mt-6 text-xl sm:text-2xl text-[#B8332A] font-odia tracking-[0.2em]"
          >
            ଶୁଭ ବିବାହ
          </p>
        </motion.div>

        {/* Bottom Ornament */}
        <motion.div
          animate={{
            opacity: [0.55, 1, 0.55],
            y: [0, 5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
          className="mt-9 flex justify-center items-center gap-3 text-[#C6973F]"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C6973F]" />
          <Heart size={16} className="text-[#7D1D2C] fill-[#B8332A]/65" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C6973F]" />
        </motion.div>
      </div>
    </section>
  );
};

export default Countdown;