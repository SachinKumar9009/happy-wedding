// import { motion } from "motion/react";
// import {
//   Heart,
//   Sparkles,
//   CalendarDays,
//   Clock,
//   ChevronDown,
//   Crown,
// } from "lucide-react";
// import { weddingData } from "../config/weddingData";

// const GoldDivider = ({ className = "" }) => (
//   <div className={`flex items-center justify-center gap-3 ${className}`}>
//     <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />

//     <svg viewBox="0 0 40 28" className="w-9 h-7 shrink-0" aria-hidden="true">
//       <path
//         d="M2 14 Q8 7 14 14 T26 14 T38 14"
//         fill="none"
//         stroke="#C6973F"
//         strokeWidth="1.2"
//       />
//       <circle
//         cx="20"
//         cy="14"
//         r="6.5"
//         fill="#F2E6D0"
//         stroke="#7D1D2C"
//         strokeWidth="1.2"
//       />
//       <circle cx="20" cy="14" r="2.3" fill="#B8332A" />
//     </svg>

//     <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#DFC89B] to-[#C6973F]" />
//   </div>
// );

// const FloralArchFrame = () => (
//   <svg
//     viewBox="0 0 500 650"
//     className="absolute inset-0 w-full h-full"
//     preserveAspectRatio="none"
//     fill="none"
//     aria-hidden="true"
//   >
//     {/* Outer crimson & gold temple arch */}
//     <path
//       d="M14 650 V260 C14 105 106 14 250 14 C394 14 486 105 486 260 V650"
//       stroke="#7D1D2C"
//       strokeWidth="1.35"
//       opacity="0.48"
//     />

//     {/* Inner temple gold arch */}
//     <path
//       d="M26 650 V265 C26 122 114 30 250 30 C386 30 474 122 474 265 V650"
//       stroke="#C6973F"
//       strokeWidth="1.2"
//       opacity="0.78"
//     />

//     {/* Top floral crest */}
//     <circle cx="250" cy="30" r="12" fill="#F2E6D0" stroke="#7D1D2C" strokeWidth="1.2" />
//     <circle cx="236" cy="34" r="7" fill="#B8332A" fillOpacity="0.65" />
//     <circle cx="264" cy="34" r="7" fill="#1D4E4E" fillOpacity="0.45" />
//     <circle cx="250" cy="30" r="3" fill="#C6973F" />

//     {/* Left & right shoulder botanical clusters */}
//     <circle cx="88" cy="88" r="9.5" fill="#B8332A" fillOpacity="0.42" />
//     <circle cx="102" cy="78" r="6.5" fill="#C6973F" fillOpacity="0.65" />
//     <path d="M72 104 Q92 86 116 74" stroke="#1D4E4E" strokeWidth="1.2" opacity="0.65" />

//     <circle cx="412" cy="88" r="9.5" fill="#B8332A" fillOpacity="0.42" />
//     <circle cx="398" cy="78" r="6.5" fill="#C6973F" fillOpacity="0.65" />
//     <path d="M428 104 Q408 86 384 74" stroke="#1D4E4E" strokeWidth="1.2" opacity="0.65" />

//     {/* Side sindoor & gold accents */}
//     <circle cx="14" cy="275" r="5" fill="#B8332A" stroke="#C6973F" strokeWidth="1" />
//     <circle cx="486" cy="275" r="5" fill="#1D4E4E" stroke="#C6973F" strokeWidth="1" />
//   </svg>
// );

// const CornerFloralSprigs = () => (
//   <>
//     <svg
//       viewBox="0 0 180 180"
//       className="pointer-events-none absolute -top-2 -left-2 w-28 h-28 sm:w-40 sm:h-40 opacity-90"
//       aria-hidden="true"
//     >
//       <circle cx="36" cy="36" r="42" fill="#C6973F" fillOpacity="0.16" />
//       <path
//         d="M16 16 C52 32 82 58 106 94"
//         fill="none"
//         stroke="#7D1D2C"
//         strokeWidth="1.3"
//         strokeLinecap="round"
//       />
//       <ellipse
//         cx="62"
//         cy="38"
//         rx="12"
//         ry="5.5"
//         transform="rotate(24 62 38)"
//         fill="#1D4E4E"
//         fillOpacity="0.32"
//       />
//       <circle cx="44" cy="42" r="9.5" fill="#B8332A" fillOpacity="0.82" />
//       <circle cx="44" cy="42" r="2.6" fill="#C6973F" />
//       <circle cx="72" cy="58" r="6" fill="#C6973F" fillOpacity="0.82" />
//     </svg>

//     <svg
//       viewBox="0 0 180 180"
//       className="pointer-events-none absolute -top-2 -right-2 w-28 h-28 sm:w-40 sm:h-40 opacity-90 -scale-x-100"
//       aria-hidden="true"
//     >
//       <circle cx="36" cy="36" r="42" fill="#C6973F" fillOpacity="0.16" />
//       <path
//         d="M16 16 C52 32 82 58 106 94"
//         fill="none"
//         stroke="#7D1D2C"
//         strokeWidth="1.3"
//         strokeLinecap="round"
//       />
//       <ellipse
//         cx="62"
//         cy="38"
//         rx="12"
//         ry="5.5"
//         transform="rotate(24 62 38)"
//         fill="#1D4E4E"
//         fillOpacity="0.32"
//       />
//       <circle cx="44" cy="42" r="9.5" fill="#B8332A" fillOpacity="0.82" />
//       <circle cx="44" cy="42" r="2.6" fill="#C6973F" />
//       <circle cx="72" cy="58" r="6" fill="#C6973F" fillOpacity="0.82" />
//     </svg>

//     <svg
//       viewBox="0 0 160 160"
//       className="pointer-events-none absolute -bottom-2 -left-2 w-24 h-24 sm:w-36 sm:h-36 opacity-85 -scale-y-100"
//       aria-hidden="true"
//     >
//       <path
//         d="M16 16 C44 28 68 50 88 78"
//         fill="none"
//         stroke="#7D1D2C"
//         strokeWidth="1.25"
//         strokeLinecap="round"
//       />
//       <circle cx="38" cy="38" r="8.5" fill="#C6973F" fillOpacity="0.82" />
//       <circle cx="38" cy="38" r="2.2" fill="#7D1D2C" />
//     </svg>

//     <svg
//       viewBox="0 0 160 160"
//       className="pointer-events-none absolute -bottom-2 -right-2 w-24 h-24 sm:w-36 sm:h-36 opacity-85 -scale-x-100 -scale-y-100"
//       aria-hidden="true"
//     >
//       <path
//         d="M16 16 C44 28 68 50 88 78"
//         fill="none"
//         stroke="#7D1D2C"
//         strokeWidth="1.25"
//         strokeLinecap="round"
//       />
//       <circle cx="38" cy="38" r="8.5" fill="#C6973F" fillOpacity="0.82" />
//       <circle cx="38" cy="38" r="2.2" fill="#7D1D2C" />
//     </svg>
//   </>
// );

// const Hero = () => {
//   const scrollToEvents = () => {
//     document.getElementById("events")?.scrollIntoView({
//       behavior: "smooth",
//     });
//   };

//   const { groom, bride } = weddingData.couple;
//   const { day, displayDate, time } = weddingData.wedding;

//   return (
//     <section
//       id="home"
//       className="relative min-h-[90svh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#FAF4E8] via-[#FFFDF8] to-[#F2E6D0] px-4 sm:px-6 py-24 sm:py-28"
//     >
//       {/* Patachitra Ivory, Parchment & Gold Backdrop */}
//       <div className="absolute inset-0 pointer-events-none overflow-hidden">
//         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#F2E6D0_0%,#FAF4E8_58%,#FFFDF8_100%)] opacity-90" />

//         <div
//           className="absolute inset-0 opacity-[0.14]"
//           style={{
//             backgroundImage:
//               "radial-gradient(circle at center, transparent 0 15px, #C6973F 16px, transparent 17px)",
//             backgroundSize: "68px 68px",
//           }}
//         />

//         <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[32rem] h-[22rem] rounded-full bg-[#C6973F]/14 blur-[120px]" />
//         <div className="absolute bottom-4 left-4 w-72 h-72 rounded-full bg-[#B8332A]/10 blur-[105px]" />
//         <div className="absolute bottom-4 right-4 w-72 h-72 rounded-full bg-[#1D4E4E]/10 blur-[105px]" />

//         <div className="absolute inset-3 sm:inset-7 rounded-3xl border border-[#DFC89B]" />
//         <div className="absolute inset-5 sm:inset-10 rounded-2xl border border-[#7D1D2C]/25" />

//         <div className="absolute inset-x-[3%] top-[3%] bottom-[3%] opacity-65">
//           <FloralArchFrame />
//         </div>

//         <CornerFloralSprigs />
//       </div>

//       {/* Subtle floating gold & sindoor particles */}
//       {[...Array(10)].map((_, i) => (
//         <motion.div
//           key={i}
//           className={`absolute pointer-events-none w-1.5 h-1.5 rounded-full ${
//             i % 2 === 0 ? "bg-[#C6973F]/75" : "bg-[#B8332A]/65"
//           }`}
//           style={{
//             left: `${(i * 19 + 8) % 100}%`,
//             top: `${(i * 23 + 12) % 90}%`,
//           }}
//           animate={{
//             y: [0, -24, 0],
//             opacity: [0.25, 0.75, 0.25],
//             scale: [0.8, 1.15, 0.8],
//           }}
//           transition={{
//             duration: 4.5 + (i % 3),
//             repeat: Infinity,
//             delay: i * 0.35,
//             ease: "easeInOut",
//           }}
//         />
//       ))}

//       {/* Main Content */}
//       <div className="relative z-10 w-full max-w-4xl mx-auto text-center">
//         {/* Emblem Badge */}
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="flex flex-col items-center mb-7"
//         >
//           <div className="relative flex items-center justify-center w-14 h-14 rounded-full border border-[#C6973F] bg-[#FFFDF8] shadow-[0_10px_25px_-8px_rgba(42,29,27,0.22),inset_0_0_0_3px_#F2E6D0]">
//             <Crown size={24} strokeWidth={1.35} className="text-[#7D1D2C]" />
//           </div>

//           <GoldDivider className="w-44 mt-5" />
//         </motion.div>

//         {/* Announcement */}
//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.3, duration: 1 }}
//           className="text-[#1D4E4E] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.35em] mb-5"
//         >
//           Together with their families
//         </motion.p>

//         {/* Groom Name */}
//         <motion.h1
//           initial={{ opacity: 0, y: 25 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.4, duration: 0.9 }}
//           className="font-serif font-semibold text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight text-[#7D1D2C] tracking-wide break-words"
//         >
//           {groom.name}
//         </motion.h1>

//         {/* Floral Love Divider */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.7 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ delay: 0.7, duration: 0.7 }}
//           className="flex items-center justify-center gap-5 my-3 sm:my-5"
//         >
//           <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />

//           <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#F2E6D0] border border-[#C6973F]">
//             <Heart
//               size={20}
//               strokeWidth={1.5}
//               className="text-[#7D1D2C] fill-[#B8332A]/65"
//             />
//           </span>

//           <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent via-[#DFC89B] to-[#C6973F]" />
//         </motion.div>

//         {/* Bride Name */}
//         <motion.h2
//           initial={{ opacity: 0, y: 25 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.6, duration: 0.9 }}
//           className="font-serif font-semibold text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight text-[#7D1D2C] tracking-wide break-words"
//         >
//           {bride.name}
//         </motion.h2>

//         {/* Wedding Message */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 1, duration: 1 }}
//           className="mt-7"
//         >
//           <GoldDivider className="max-w-[250px] mx-auto mb-5" />

//           <p className="text-[#2A1D1B] text-sm sm:text-base tracking-wide font-normal">
//             Joyfully invite you to celebrate their wedding
//           </p>

//           <p
//             lang="or"
//             className="mt-3 text-xl sm:text-2xl text-[#B8332A] font-odia tracking-widest"
//           >
//             ଶୁଭ ବିବାହ
//           </p>
//         </motion.div>

//         {/* Wedding Date & Time Card */}
//         <motion.div
//           initial={{ opacity: 0, y: 25 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 1.2, duration: 0.8 }}
//           className="relative mt-9 max-w-[580px] mx-auto"
//         >
//           <div className="p-[1.5px] rounded-2xl bg-gradient-to-r from-transparent via-[#C6973F] to-transparent">
//             <div className="rounded-2xl bg-[#FFFDF8]/95 backdrop-blur-md border border-[#DFC89B] shadow-[0_14px_34px_-16px_rgba(42,29,27,0.22)] px-5 sm:px-8 py-5 sm:py-6">
//               <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-10">
//                 <div className="flex items-center gap-4 text-left min-w-0">
//                   <div className="flex items-center justify-center w-9 h-9 shrink-0 rounded-full border border-[#C6973F] bg-[#F2E6D0]">
//                     <CalendarDays size={18} className="text-[#7D1D2C]" />
//                   </div>

//                   <div>
//                     <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#B8332A] mb-1">
//                       Wedding Date
//                     </p>

//                     <p className="font-serif font-semibold text-base sm:text-lg text-[#7D1D2C]">
//                       {displayDate}
//                     </p>

//                     <p className="text-[11px] text-[#6C5A55] mt-0.5 tracking-wider">
//                       {day}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="hidden sm:block h-12 w-px bg-gradient-to-b from-transparent via-[#C6973F] to-transparent" />

//                 <div className="flex items-center gap-4 text-left min-w-0">
//                   <div className="flex items-center justify-center w-9 h-9 shrink-0 rounded-full border border-[#C6973F] bg-[#F2E6D0]">
//                     <Clock size={18} className="text-[#7D1D2C]" />
//                   </div>

//                   <div>
//                     <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#B8332A] mb-1">
//                       Wedding Time
//                     </p>

//                     <p className="font-serif font-semibold text-base sm:text-lg text-[#7D1D2C]">
//                       {time}
//                     </p>

//                     <p className="text-[11px] text-[#6C5A55] mt-0.5 tracking-wider">
//                       We await your presence
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </motion.div>

//         {/* Explore Invitation Button */}
//         <motion.button
//           type="button"
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 1.5, duration: 0.8 }}
//           onClick={scrollToEvents}
//           whileHover={{
//             scale: 1.035,
//             boxShadow: "0 12px 28px -8px rgba(125, 29, 44, 0.35)",
//           }}
//           whileTap={{ scale: 0.96 }}
//           className="group relative mt-9 inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-[#C6973F] bg-gradient-to-b from-[#8E2233] to-[#7D1D2C] px-8 sm:px-10 py-2.5 text-xs sm:text-sm font-semibold tracking-[0.18em] text-[#FAF4E8] uppercase shadow-[0_10px_24px_-10px_rgba(125,29,44,0.4)] transition-all duration-300"
//         >
//           <span className="relative z-10">Explore Invitation</span>

//           <ChevronDown
//             size={16}
//             className="relative z-10 text-[#F2E6D0] transition-transform duration-300 group-hover:translate-y-1"
//           />

//           <motion.span
//             className="absolute inset-y-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-[#F2E6D0]/30 to-transparent"
//             animate={{ x: ["-150%", "500%"] }}
//             transition={{
//               duration: 3,
//               repeat: Infinity,
//               repeatDelay: 2,
//             }}
//           />
//         </motion.button>

//         {/* Bottom floral sparkle divider */}
//         <motion.div
//           animate={{ y: [0, 6, 0], opacity: [0.55, 1, 0.55] }}
//           transition={{ duration: 2.5, repeat: Infinity }}
//           className="mt-9 flex justify-center items-center gap-3 text-[#C6973F]"
//         >
//           <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C6973F]" />
//           <Sparkles size={17} className="text-[#1D4E4E]" />
//           <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C6973F]" />
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Hero;








import { motion } from "motion/react";
import {
  Heart,
  Sparkles,
  CalendarDays,
  Clock,
  ChevronDown,
  Crown,
} from "lucide-react";
import { weddingData } from "../config/weddingData";

const GoldDivider = ({ className = "" }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`}>
    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />

    <svg viewBox="0 0 40 28" className="w-9 h-7 shrink-0" aria-hidden="true">
      <path
        d="M2 14 Q8 7 14 14 T26 14 T38 14"
        fill="none"
        stroke="#C6973F"
        strokeWidth="1.2"
      />
      <circle
        cx="20"
        cy="14"
        r="6.5"
        fill="#F2E6D0"
        stroke="#7D1D2C"
        strokeWidth="1.2"
      />
      <circle cx="20" cy="14" r="2.3" fill="#B8332A" />
    </svg>

    <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#DFC89B] to-[#C6973F]" />
  </div>
);

const FloralArchFrame = () => (
  <svg
    viewBox="0 0 500 650"
    className="absolute inset-0 w-full h-full"
    preserveAspectRatio="none"
    fill="none"
    aria-hidden="true"
  >
    {/* Outer crimson & gold temple arch */}
    <path
      d="M14 650 V260 C14 105 106 14 250 14 C394 14 486 105 486 260 V650"
      stroke="#7D1D2C"
      strokeWidth="1.35"
      opacity="0.48"
    />

    {/* Inner temple gold arch */}
    <path
      d="M26 650 V265 C26 122 114 30 250 30 C386 30 474 122 474 265 V650"
      stroke="#C6973F"
      strokeWidth="1.2"
      opacity="0.78"
    />

    {/* Top floral crest */}
    <circle cx="250" cy="30" r="12" fill="#F2E6D0" stroke="#7D1D2C" strokeWidth="1.2" />
    <circle cx="236" cy="34" r="7" fill="#B8332A" fillOpacity="0.65" />
    <circle cx="264" cy="34" r="7" fill="#1D4E4E" fillOpacity="0.45" />
    <circle cx="250" cy="30" r="3" fill="#C6973F" />

    {/* Left & right shoulder botanical clusters */}
    <circle cx="88" cy="88" r="9.5" fill="#B8332A" fillOpacity="0.42" />
    <circle cx="102" cy="78" r="6.5" fill="#C6973F" fillOpacity="0.65" />
    <path d="M72 104 Q92 86 116 74" stroke="#1D4E4E" strokeWidth="1.2" opacity="0.65" />

    <circle cx="412" cy="88" r="9.5" fill="#B8332A" fillOpacity="0.42" />
    <circle cx="398" cy="78" r="6.5" fill="#C6973F" fillOpacity="0.65" />
    <path d="M428 104 Q408 86 384 74" stroke="#1D4E4E" strokeWidth="1.2" opacity="0.65" />

    {/* Side sindoor & gold accents */}
    <circle cx="14" cy="275" r="5" fill="#B8332A" stroke="#C6973F" strokeWidth="1" />
    <circle cx="486" cy="275" r="5" fill="#1D4E4E" stroke="#C6973F" strokeWidth="1" />
  </svg>
);

const CornerFloralSprigs = () => (
  <>
    <svg
      viewBox="0 0 180 180"
      className="pointer-events-none absolute -top-2 -left-2 w-28 h-28 sm:w-40 sm:h-40 opacity-90"
      aria-hidden="true"
    >
      <circle cx="36" cy="36" r="42" fill="#C6973F" fillOpacity="0.16" />
      <path
        d="M16 16 C52 32 82 58 106 94"
        fill="none"
        stroke="#7D1D2C"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <ellipse
        cx="62"
        cy="38"
        rx="12"
        ry="5.5"
        transform="rotate(24 62 38)"
        fill="#1D4E4E"
        fillOpacity="0.32"
      />
      <circle cx="44" cy="42" r="9.5" fill="#B8332A" fillOpacity="0.82" />
      <circle cx="44" cy="42" r="2.6" fill="#C6973F" />
      <circle cx="72" cy="58" r="6" fill="#C6973F" fillOpacity="0.82" />
    </svg>

    <svg
      viewBox="0 0 180 180"
      className="pointer-events-none absolute -top-2 -right-2 w-28 h-28 sm:w-40 sm:h-40 opacity-90 -scale-x-100"
      aria-hidden="true"
    >
      <circle cx="36" cy="36" r="42" fill="#C6973F" fillOpacity="0.16" />
      <path
        d="M16 16 C52 32 82 58 106 94"
        fill="none"
        stroke="#7D1D2C"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <ellipse
        cx="62"
        cy="38"
        rx="12"
        ry="5.5"
        transform="rotate(24 62 38)"
        fill="#1D4E4E"
        fillOpacity="0.32"
      />
      <circle cx="44" cy="42" r="9.5" fill="#B8332A" fillOpacity="0.82" />
      <circle cx="44" cy="42" r="2.6" fill="#C6973F" />
      <circle cx="72" cy="58" r="6" fill="#C6973F" fillOpacity="0.82" />
    </svg>

    <svg
      viewBox="0 0 160 160"
      className="pointer-events-none absolute -bottom-2 -left-2 w-24 h-24 sm:w-36 sm:h-36 opacity-85 -scale-y-100"
      aria-hidden="true"
    >
      <path
        d="M16 16 C44 28 68 50 88 78"
        fill="none"
        stroke="#7D1D2C"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="38" cy="38" r="8.5" fill="#C6973F" fillOpacity="0.82" />
      <circle cx="38" cy="38" r="2.2" fill="#7D1D2C" />
    </svg>

    <svg
      viewBox="0 0 160 160"
      className="pointer-events-none absolute -bottom-2 -right-2 w-24 h-24 sm:w-36 sm:h-36 opacity-85 -scale-x-100 -scale-y-100"
      aria-hidden="true"
    >
      <path
        d="M16 16 C44 28 68 50 88 78"
        fill="none"
        stroke="#7D1D2C"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="38" cy="38" r="8.5" fill="#C6973F" fillOpacity="0.82" />
      <circle cx="38" cy="38" r="2.2" fill="#7D1D2C" />
    </svg>
  </>
);

const Hero = () => {
  const scrollToEvents = () => {
    document.getElementById("events")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const { groom, bride } = weddingData.couple;
  const { day, displayDate, time } = weddingData.wedding;

  return (
    <section
      id="home"
      className="relative min-h-[90svh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#FAF4E8] via-[#FFFDF8] to-[#F2E6D0] px-4 sm:px-6 py-24 sm:py-28"
    >
      {/* Patachitra Ivory, Parchment & Gold Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#F2E6D0_0%,#FAF4E8_58%,#FFFDF8_100%)] opacity-90" />

        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "radial-gradient(circle at center, transparent 0 15px, #C6973F 16px, transparent 17px)",
            backgroundSize: "68px 68px",
          }}
        />

        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[32rem] h-[22rem] rounded-full bg-[#C6973F]/14 blur-[120px]" />
        <div className="absolute bottom-4 left-4 w-72 h-72 rounded-full bg-[#B8332A]/10 blur-[105px]" />
        <div className="absolute bottom-4 right-4 w-72 h-72 rounded-full bg-[#1D4E4E]/10 blur-[105px]" />

        <div className="absolute inset-3 sm:inset-7 rounded-3xl border border-[#DFC89B]" />
        <div className="absolute inset-5 sm:inset-10 rounded-2xl border border-[#7D1D2C]/25" />

        <div className="absolute inset-x-[3%] top-[3%] bottom-[3%] opacity-65">
          <FloralArchFrame />
        </div>

        <CornerFloralSprigs />
      </div>

      {/* Subtle floating gold & sindoor particles */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute pointer-events-none w-1.5 h-1.5 rounded-full ${
            i % 2 === 0 ? "bg-[#C6973F]/75" : "bg-[#B8332A]/65"
          }`}
          style={{
            left: `${(i * 19 + 8) % 100}%`,
            top: `${(i * 23 + 12) % 90}%`,
          }}
          animate={{
            y: [0, -24, 0],
            opacity: [0.25, 0.75, 0.25],
            scale: [0.8, 1.15, 0.8],
          }}
          transition={{
            duration: 4.5 + (i % 3),
            repeat: Infinity,
            delay: i * 0.35,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto text-center">
        {/* Emblem Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-7"
        >
          <div className="relative flex items-center justify-center w-14 h-14 rounded-full border border-[#C6973F] bg-[#FFFDF8] shadow-[0_10px_25px_-8px_rgba(42,29,27,0.22),inset_0_0_0_3px_#F2E6D0]">
            <Crown size={24} strokeWidth={1.35} className="text-[#7D1D2C]" />
          </div>

          <GoldDivider className="w-44 mt-5" />
        </motion.div>

        {/* Announcement */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-[#1D4E4E] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.35em] mb-5"
        >
          Together with their families
        </motion.p>

        {/* Groom Name */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9 }}
          className="font-serif font-semibold text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight text-[#7D1D2C] tracking-wide break-words"
        >
          {groom.name}
        </motion.h1>

        {/* Floral Love Divider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="flex items-center justify-center gap-5 my-3 sm:my-5"
        >
          <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />

          <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#F2E6D0] border border-[#C6973F]">
            <Heart
              size={20}
              strokeWidth={1.5}
              className="text-[#7D1D2C] fill-[#B8332A]/65"
            />
          </span>

          <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent via-[#DFC89B] to-[#C6973F]" />
        </motion.div>

        {/* Bride Name */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.9 }}
          className="font-serif font-semibold text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight text-[#7D1D2C] tracking-wide break-words"
        >
          {bride.name}
        </motion.h2>

        {/* Wedding Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-7"
        >
          <GoldDivider className="max-w-[250px] mx-auto mb-5" />

          <p className="text-[#2A1D1B] text-sm sm:text-base tracking-wide font-normal">
            Joyfully invite you to celebrate their wedding
          </p>

          <p
            lang="or"
            className="mt-3 text-xl sm:text-2xl text-[#B8332A] font-odia tracking-widest"
          >
            ଶୁଭ ବିବାହ
          </p>
        </motion.div>

        {/* Wedding Date & Time Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="relative mt-9 max-w-[580px] mx-auto"
        >
          <div className="p-[1.5px] rounded-2xl bg-gradient-to-r from-transparent via-[#C6973F] to-transparent">
            <div className="rounded-2xl bg-[#FFFDF8]/95 backdrop-blur-md border border-[#DFC89B] shadow-[0_14px_34px_-16px_rgba(42,29,27,0.22)] px-5 sm:px-8 py-5 sm:py-6">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-10">
                <div className="flex items-center gap-4 text-left min-w-0">
                  <div className="flex items-center justify-center w-9 h-9 shrink-0 rounded-full border border-[#C6973F] bg-[#F2E6D0]">
                    <CalendarDays size={18} className="text-[#7D1D2C]" />
                  </div>

                  <div>
                    <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#B8332A] mb-1">
                      Wedding Date
                    </p>

                    <p className="font-serif font-semibold text-base sm:text-lg text-[#7D1D2C]">
                      {displayDate}
                    </p>

                    <p className="text-[11px] text-[#6C5A55] mt-0.5 tracking-wider">
                      {day}
                    </p>
                  </div>
                </div>

                <div className="hidden sm:block h-12 w-px bg-gradient-to-b from-transparent via-[#C6973F] to-transparent" />

                <div className="flex items-center gap-4 text-left min-w-0">
                  <div className="flex items-center justify-center w-9 h-9 shrink-0 rounded-full border border-[#C6973F] bg-[#F2E6D0]">
                    <Clock size={18} className="text-[#7D1D2C]" />
                  </div>

                  <div>
                    <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#B8332A] mb-1">
                      Wedding Time
                    </p>

                    <p className="font-serif font-semibold text-base sm:text-lg text-[#7D1D2C]">
                      {time}
                    </p>

                    <p className="text-[11px] text-[#6C5A55] mt-0.5 tracking-wider">
                      We await your presence
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Explore Invitation Button */}
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          onClick={scrollToEvents}
          whileHover={{
            scale: 1.035,
            boxShadow: "0 12px 28px -8px rgba(125, 29, 44, 0.35)",
          }}
          whileTap={{ scale: 0.96 }}
          className="group relative mt-9 inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-[#C6973F] bg-gradient-to-b from-[#8E2233] to-[#7D1D2C] px-8 sm:px-10 py-2.5 text-xs sm:text-sm font-semibold tracking-[0.18em] text-[#FAF4E8] uppercase shadow-[0_10px_24px_-10px_rgba(125,29,44,0.4)] transition-all duration-300"
        >
          <span className="relative z-10">Explore Invitation</span>

          <ChevronDown
            size={16}
            className="relative z-10 text-[#F2E6D0] transition-transform duration-300 group-hover:translate-y-1"
          />

          <motion.span
            className="absolute inset-y-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-[#F2E6D0]/30 to-transparent"
            animate={{ x: ["-150%", "500%"] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatDelay: 2,
            }}
          />
        </motion.button>

        {/* Bottom floral sparkle divider */}
        <motion.div
          animate={{ y: [0, 6, 0], opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="mt-9 flex justify-center items-center gap-3 text-[#C6973F]"
        >
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C6973F]" />
          <Sparkles size={17} className="text-[#1D4E4E]" />
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C6973F]" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;