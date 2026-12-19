// import { useState, useEffect, useRef } from "react";
// import { motion, AnimatePresence } from "motion/react";
// import { weddingData } from "../config/weddingData";

// /* ----------------------------------
//    Responsive compact mobile styling
// ----------------------------------- */

// const ResponsiveStyles = () => (
//   <style>{`
//     @media (max-width: 600px) and (max-height: 700px) {
//       .invitation-layout {
//         min-height: 100svh !important;
//         padding: 8px 12px !important;
//       }

//       .invitation-card {
//         max-width: 380px !important;
//       }

//       .invitation-content {
//         padding: 28px 20px 14px !important;
//       }

//       .invitation-ornament {
//         width: 82px !important;
//       }

//       .invitation-greeting {
//         margin-top: 0 !important;
//         margin-bottom: 0 !important;
//         font-size: 18px !important;
//       }

//       .invitation-odia {
//         margin-bottom: 8px !important;
//         font-size: 11px !important;
//       }

//       .invitation-title {
//         margin-top: 10px !important;
//         margin-bottom: 8px !important;
//       }

//       .invitation-name {
//         font-size: clamp(32px, 8.5vw, 40px) !important;
//         line-height: 1.08 !important;
//       }

//       .invitation-ampersand {
//         margin-top: 1px !important;
//         margin-bottom: 1px !important;
//         font-size: 26px !important;
//       }

//       .invitation-date-section {
//         margin-top: 8px !important;
//         margin-bottom: 6px !important;
//       }

//       .invitation-day {
//         margin-bottom: 2px !important;
//         font-size: 11px !important;
//       }

//       .invitation-date {
//         margin-bottom: 8px !important;
//         font-size: 19px !important;
//       }

//       .invitation-open {
//         margin-top: 10px !important;
//         padding-top: 10px !important;
//         padding-bottom: 10px !important;
//       }

//       .invitation-blessing {
//         margin-top: 8px !important;
//         font-size: 15px !important;
//       }

//       .invitation-divider {
//         gap: 8px !important;
//       }
//     }

//     @media (max-width: 380px) and (max-height: 750px) {
//       .invitation-content {
//         padding-left: 16px !important;
//         padding-right: 16px !important;
//       }

//       .invitation-name {
//         font-size: 32px !important;
//       }

//       .invitation-card {
//         max-width: 344px !important;
//       }
//     }

//     @media (max-height: 560px) and (max-width: 600px) {
//       .invitation-content {
//         padding-top: 18px !important;
//         padding-bottom: 10px !important;
//       }

//       .invitation-ornament {
//         width: 64px !important;
//       }

//       .invitation-title {
//         margin-top: 8px !important;
//         margin-bottom: 6px !important;
//       }

//       .invitation-date-section {
//         margin-top: 6px !important;
//         margin-bottom: 5px !important;
//       }

//       .invitation-open {
//         margin-top: 8px !important;
//       }

//       .invitation-blessing {
//         margin-top: 5px !important;
//       }
//     }
//   `}</style>
// );

// /* ----------------------------------
//    Patachitra gold & vermilion divider
// ----------------------------------- */

// const GoldDivider = () => (
//   <div className="invitation-divider flex items-center justify-center gap-3 w-full">
//     <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />

//     <svg viewBox="0 0 40 24" className="w-9 h-6 shrink-0" aria-hidden="true">
//       <path
//         d="M2 12 Q8 5 14 12 T26 12 T38 12"
//         fill="none"
//         stroke="#C6973F"
//         strokeWidth="1.2"
//       />
//       <circle
//         cx="20"
//         cy="12"
//         r="6.5"
//         fill="#F2E6D0"
//         stroke="#7D1D2C"
//         strokeWidth="1.2"
//       />
//       <circle cx="20" cy="12" r="2.3" fill="#B8332A" />
//     </svg>

//     <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#DFC89B] to-[#C6973F]" />
//   </div>
// );

// /* ----------------------------------
//    Patachitra medallion emblem
// ----------------------------------- */

// const FloralMedallionOrnament = () => (
//   <svg
//     viewBox="0 0 180 112"
//     className="invitation-ornament w-28 sm:w-36 mx-auto"
//     aria-hidden="true"
//   >
//     <defs>
//       <radialGradient id="pataHaloWash" cx="50%" cy="50%" r="55%">
//         <stop offset="0%" stopColor="#C6973F" stopOpacity="0.28" />
//         <stop offset="65%" stopColor="#B8332A" stopOpacity="0.14" />
//         <stop offset="100%" stopColor="#FAF4E8" stopOpacity="0" />
//       </radialGradient>
//     </defs>

//     <ellipse cx="90" cy="56" rx="74" ry="44" fill="url(#pataHaloWash)" />

//     <circle
//       cx="90"
//       cy="54"
//       r="33"
//       fill="#FFFDF8"
//       stroke="#7D1D2C"
//       strokeWidth="1.4"
//     />
//     <circle
//       cx="90"
//       cy="54"
//       r="28.5"
//       fill="none"
//       stroke="#C6973F"
//       strokeWidth="1.1"
//       strokeDasharray="3 2"
//     />

//     {/* Left botanical sprig & temple accents */}
//     <path
//       d="M58 64 C41 56 26 42 15 26"
//       fill="none"
//       stroke="#1D4E4E"
//       strokeWidth="1.35"
//       strokeLinecap="round"
//     />
//     <ellipse
//       cx="38"
//       cy="48"
//       rx="9"
//       ry="4.2"
//       transform="rotate(-28 38 48)"
//       fill="#1D4E4E"
//       fillOpacity="0.25"
//     />
//     <circle cx="48" cy="34" r="5.5" fill="#B8332A" fillOpacity="0.82" />
//     <circle cx="48" cy="34" r="2" fill="#C6973F" />
//     <circle cx="33" cy="27" r="4.5" fill="#C6973F" fillOpacity="0.85" />

//     {/* Right botanical sprig & temple accents */}
//     <path
//       d="M122 64 C139 56 154 42 165 26"
//       fill="none"
//       stroke="#1D4E4E"
//       strokeWidth="1.35"
//       strokeLinecap="round"
//     />
//     <ellipse
//       cx="142"
//       cy="48"
//       rx="9"
//       ry="4.2"
//       transform="rotate(28 142 48)"
//       fill="#1D4E4E"
//       fillOpacity="0.25"
//     />
//     <circle cx="132" cy="34" r="5.5" fill="#B8332A" fillOpacity="0.82" />
//     <circle cx="132" cy="34" r="2" fill="#C6973F" />
//     <circle cx="147" cy="27" r="4.5" fill="#C6973F" fillOpacity="0.85" />

//     {/* Center top & bottom arch accents */}
//     <circle cx="90" cy="21" r="6" fill="#7D1D2C" />
//     <circle cx="90" cy="21" r="2.2" fill="#C6973F" />

//     <path
//       d="M74 91 Q90 101 106 91"
//       fill="none"
//       stroke="#C6973F"
//       strokeWidth="1.3"
//       strokeLinecap="round"
//     />
//     <circle cx="90" cy="87" r="4" fill="#B8332A" />
//   </svg>
// );

// /* ----------------------------------
//    Patachitra corner floral accents
// ----------------------------------- */

// const CornerFloralAccents = () => (
//   <>
//     <svg
//       viewBox="0 0 180 180"
//       className="pointer-events-none absolute -top-2 -left-2 w-28 h-28 sm:w-36 sm:h-36 z-20"
//       aria-hidden="true"
//     >
//       <circle cx="28" cy="28" r="34" fill="#C6973F" fillOpacity="0.18" />
//       <path
//         d="M14 14 C46 28 74 52 96 84"
//         fill="none"
//         stroke="#7D1D2C"
//         strokeWidth="1.35"
//         strokeLinecap="round"
//       />
//       <ellipse
//         cx="56"
//         cy="34"
//         rx="11"
//         ry="5.5"
//         transform="rotate(24 56 34)"
//         fill="#1D4E4E"
//         fillOpacity="0.35"
//       />
//       <circle cx="38" cy="36" r="9" fill="#B8332A" fillOpacity="0.82" />
//       <circle cx="38" cy="36" r="2.6" fill="#C6973F" />
//       <circle cx="72" cy="54" r="6" fill="#C6973F" fillOpacity="0.82" />
//     </svg>

//     <svg
//       viewBox="0 0 180 180"
//       className="pointer-events-none absolute -top-2 -right-2 w-28 h-28 sm:w-36 sm:h-36 z-20 -scale-x-100"
//       aria-hidden="true"
//     >
//       <circle cx="28" cy="28" r="34" fill="#C6973F" fillOpacity="0.18" />
//       <path
//         d="M14 14 C46 28 74 52 96 84"
//         fill="none"
//         stroke="#7D1D2C"
//         strokeWidth="1.35"
//         strokeLinecap="round"
//       />
//       <ellipse
//         cx="56"
//         cy="34"
//         rx="11"
//         ry="5.5"
//         transform="rotate(24 56 34)"
//         fill="#1D4E4E"
//         fillOpacity="0.35"
//       />
//       <circle cx="38" cy="36" r="9" fill="#B8332A" fillOpacity="0.82" />
//       <circle cx="38" cy="36" r="2.6" fill="#C6973F" />
//       <circle cx="72" cy="54" r="6" fill="#C6973F" fillOpacity="0.82" />
//     </svg>

//     <svg
//       viewBox="0 0 160 160"
//       className="pointer-events-none absolute -bottom-2 -left-2 w-24 h-24 sm:w-32 sm:h-32 z-20 -scale-y-100"
//       aria-hidden="true"
//     >
//       <path
//         d="M14 14 C40 26 64 46 82 72"
//         fill="none"
//         stroke="#7D1D2C"
//         strokeWidth="1.25"
//         strokeLinecap="round"
//       />
//       <circle cx="34" cy="34" r="8" fill="#C6973F" fillOpacity="0.82" />
//       <circle cx="34" cy="34" r="2.2" fill="#7D1D2C" />
//     </svg>

//     <svg
//       viewBox="0 0 160 160"
//       className="pointer-events-none absolute -bottom-2 -right-2 w-24 h-24 sm:w-32 sm:h-32 z-20 -scale-x-100 -scale-y-100"
//       aria-hidden="true"
//     >
//       <path
//         d="M14 14 C40 26 64 46 82 72"
//         fill="none"
//         stroke="#7D1D2C"
//         strokeWidth="1.25"
//         strokeLinecap="round"
//       />
//       <circle cx="34" cy="34" r="8" fill="#C6973F" fillOpacity="0.82" />
//       <circle cx="34" cy="34" r="2.2" fill="#7D1D2C" />
//     </svg>
//   </>
// );

// /* ----------------------------------
//    Invitation intro
// ----------------------------------- */

// const InvitationIntro = ({ onOpen }) => {
//   const [isOpen, setIsOpen] = useState(false);

//   const timeoutRef = useRef(null);
//   const openingRef = useRef(false);

//   const { groom, bride } = weddingData.couple;
//   const { day, displayDate } = weddingData.wedding;

//   useEffect(() => {
//     return () => {
//       if (timeoutRef.current) {
//         clearTimeout(timeoutRef.current);
//       }
//     };
//   }, []);

//   const handleOpen = () => {
//     if (openingRef.current) return;

//     openingRef.current = true;
//     setIsOpen(true);

//     timeoutRef.current = setTimeout(() => {
//       onOpen?.();
//     }, 900);
//   };

//   return (
//     <>
//       <ResponsiveStyles />

//       <AnimatePresence>
//         {!isOpen && (
//           <motion.main
//             className="fixed inset-0 z-50 overflow-x-hidden overflow-y-auto bg-[#FAF4E8] text-[#2A1D1B]"
//             initial={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             {/* Temple Ivory & Parchment Backdrop */}
//             <div className="fixed inset-0 pointer-events-none">
//               <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#F2E6D0_0%,#FAF4E8_58%,#FFFDF8_100%)]" />
//               <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-[28rem] h-[28rem] rounded-full bg-[#C6973F]/14 blur-[110px]" />
//             </div>

//             {/* Patachitra side borders */}
//             <div className="fixed inset-y-0 left-0 w-2 sm:w-5 pointer-events-none bg-gradient-to-r from-[#7D1D2C]/20 via-[#C6973F]/18 to-transparent" />
//             <div className="fixed inset-y-0 right-0 w-2 sm:w-5 pointer-events-none bg-gradient-to-l from-[#7D1D2C]/20 via-[#C6973F]/18 to-transparent" />

//             {/* Main responsive layout */}
//             <div className="invitation-layout relative z-10 min-h-[100svh] flex items-center justify-center px-4 py-5 sm:py-8">
//               <motion.section
//                 className="invitation-card relative w-full max-w-[440px] mx-auto"
//                 initial={{
//                   opacity: 0,
//                   y: 25,
//                   scale: 0.97,
//                 }}
//                 animate={{
//                   opacity: 1,
//                   y: 0,
//                   scale: 1,
//                 }}
//                 exit={{
//                   opacity: 0,
//                   y: -25,
//                   scale: 1.03,
//                 }}
//                 transition={{
//                   duration: 0.8,
//                   ease: "easeOut",
//                 }}
//               >
//                 <CornerFloralAccents />

//                 {/* Temple gold & crimson outer frame */}
//                 <div className="relative p-[2.5px] rounded-t-[46%] rounded-b-2xl bg-gradient-to-b from-[#C6973F] via-[#7D1D2C] to-[#DFC89B] shadow-[0_22px_52px_-18px_rgba(42,29,27,0.3)]">
//                   <div className="relative overflow-hidden rounded-t-[46%] rounded-b-xl border border-[#C6973F] bg-gradient-to-b from-[#FFFDF8] via-[#FAF4E8] to-[#F2E6D0]">
//                     <div className="absolute inset-0 pointer-events-none">
//                       <div className="absolute inset-3 border border-[#7D1D2C]/30 rounded-t-[46%] rounded-b-lg" />
//                       <div className="absolute inset-5 border border-[#C6973F]/45 rounded-t-[46%] rounded-b-lg" />
//                     </div>

//                     {/* Decorative arch top */}
//                     <div className="absolute inset-x-0 top-0 h-36 sm:h-44 pointer-events-none">
//                       <svg
//                         viewBox="0 0 440 190"
//                         className="w-full h-full"
//                         preserveAspectRatio="none"
//                         aria-hidden="true"
//                       >
//                         <path
//                           d="M12 190 Q12 8 220 5 Q428 8 428 190"
//                           fill="none"
//                           stroke="#C6973F"
//                           strokeWidth="1.35"
//                           strokeOpacity="0.85"
//                         />
//                         <path
//                           d="M23 190 Q23 20 220 17 Q417 20 417 190"
//                           fill="none"
//                           stroke="#7D1D2C"
//                           strokeOpacity="0.45"
//                           strokeWidth="1"
//                         />
//                       </svg>
//                     </div>

//                     {/* Invitation content */}
//                     <div className="invitation-content relative z-10 flex flex-col items-center text-center px-6 sm:px-12 pt-14 sm:pt-18 pb-7 sm:pb-9">
//                       <motion.div
//                         animate={{ y: [0, -3, 0] }}
//                         transition={{
//                           duration: 4,
//                           repeat: Infinity,
//                           ease: "easeInOut",
//                         }}
//                       >
//                         <FloralMedallionOrnament />
//                       </motion.div>

//                       <p
//                         lang="or"
//                         className="invitation-greeting font-odia text-xl sm:text-2xl text-[#7D1D2C] mt-1 mb-0.5"
//                       >
//                         ଜୟ ଜଗନ୍ନାଥ
//                       </p>

//                       <p
//                         lang="or"
//                         className="invitation-odia font-odia text-[#B8332A] text-xs sm:text-sm tracking-wider mb-5"
//                       >
//                         ଓଁ ଶ୍ରୀ ଶ୍ରୀ ଗଣେଶାୟ ନମଃ
//                       </p>

//                       <GoldDivider />

//                       <p className="invitation-title text-[#1D4E4E] text-[11px] sm:text-xs font-semibold tracking-[0.32em] uppercase mt-5 mb-4">
//                         You Are Invited
//                       </p>

//                       <motion.h1
//                         className="invitation-name font-serif font-semibold text-[clamp(2.35rem,9vw,3.75rem)] text-[#7D1D2C] leading-tight tracking-wide break-words max-w-full"
//                         initial={{ opacity: 0, y: 12 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.3 }}
//                       >
//                         {groom.name}
//                       </motion.h1>

//                       <div className="flex items-center justify-center gap-3 w-full max-w-[230px] my-2">
//                         <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C6973F]" />
//                         <span className="invitation-ampersand font-serif italic text-3xl text-[#C6973F]">
//                           &amp;
//                         </span>
//                         <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C6973F]" />
//                       </div>

//                       <motion.h1
//                         className="invitation-name font-serif font-semibold text-[clamp(2.35rem,9vw,3.75rem)] text-[#7D1D2C] leading-tight tracking-wide break-words max-w-full"
//                         initial={{ opacity: 0, y: 12 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.5 }}
//                       >
//                         {bride.name}
//                       </motion.h1>

//                       <div className="invitation-date-section w-full mt-5 mb-4">
//                         <GoldDivider />
//                       </div>

//                       <p className="invitation-day text-[#6C5A55] text-xs sm:text-sm font-semibold tracking-[0.28em] uppercase mb-1.5">
//                         {day}
//                       </p>

//                       <p className="invitation-date font-serif font-semibold text-lg sm:text-2xl text-[#7D1D2C] tracking-wider mb-5">
//                         {displayDate}
//                       </p>

//                       <GoldDivider />

//                       <motion.button
//                         type="button"
//                         onClick={handleOpen}
//                         whileHover={{ scale: 1.03 }}
//                         whileTap={{ scale: 0.96 }}
//                         className="invitation-open relative overflow-hidden mt-6 w-full max-w-[290px] rounded-full border border-[#C6973F] bg-gradient-to-b from-[#8E2233] to-[#7D1D2C] px-5 py-2.5 text-[#FAF4E8] shadow-[0_10px_24px_-8px_rgba(125,29,44,0.45)]"
//                       >
//                         <motion.span
//                           className="absolute inset-y-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-[#F2E6D0]/30 to-transparent"
//                           animate={{
//                             x: ["-150%", "500%"],
//                           }}
//                           transition={{
//                             duration: 3,
//                             repeat: Infinity,
//                             repeatDelay: 2,
//                           }}
//                         />

//                         <span className="relative z-10 font-serif font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase text-[#FAF4E8]">
//                           Open Invitation
//                         </span>
//                       </motion.button>

//                       <p
//                         lang="or"
//                         className="invitation-blessing mt-5 text-[#B8332A] text-base sm:text-lg font-odia tracking-widest"
//                       >
//                         ଶୁଭ ବିବାହ
//                       </p>

//                       <div className="mt-2 w-16 h-px bg-gradient-to-r from-transparent via-[#C6973F] to-transparent" />
//                     </div>
//                   </div>
//                 </div>

//                 <div className="h-[2px] mx-6 bg-gradient-to-r from-transparent via-[#C6973F] to-transparent" />
//               </motion.section>
//             </div>
//           </motion.main>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// export default InvitationIntro;












import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { weddingData } from "../config/weddingData";

/* ----------------------------------
   Responsive compact mobile styling
----------------------------------- */

const ResponsiveStyles = () => (
  <style>{`
    @media (max-width: 600px) and (max-height: 700px) {
      .invitation-layout {
        min-height: 100svh !important;
        padding: 8px 12px !important;
      }

      .invitation-card {
        max-width: 380px !important;
      }

      .invitation-content {
        padding: 28px 20px 14px !important;
      }

      .invitation-ornament {
        width: 82px !important;
      }

      .invitation-greeting {
        margin-top: 0 !important;
        margin-bottom: 0 !important;
        font-size: 18px !important;
      }

      .invitation-odia {
        margin-bottom: 8px !important;
        font-size: 11px !important;
      }

      .invitation-title {
        margin-top: 10px !important;
        margin-bottom: 8px !important;
      }

      .invitation-name {
        font-size: clamp(32px, 8.5vw, 40px) !important;
        line-height: 1.08 !important;
      }

      .invitation-ampersand {
        margin-top: 1px !important;
        margin-bottom: 1px !important;
        font-size: 26px !important;
      }

      .invitation-date-section {
        margin-top: 8px !important;
        margin-bottom: 6px !important;
      }

      .invitation-day {
        margin-bottom: 2px !important;
        font-size: 11px !important;
      }

      .invitation-date {
        margin-bottom: 8px !important;
        font-size: 19px !important;
      }

      .invitation-open {
        margin-top: 10px !important;
        padding-top: 10px !important;
        padding-bottom: 10px !important;
      }

      .invitation-blessing {
        margin-top: 8px !important;
        font-size: 15px !important;
      }

      .invitation-divider {
        gap: 8px !important;
      }
    }

    @media (max-width: 380px) and (max-height: 750px) {
      .invitation-content {
        padding-left: 16px !important;
        padding-right: 16px !important;
      }

      .invitation-name {
        font-size: 32px !important;
      }

      .invitation-card {
        max-width: 344px !important;
      }
    }

    @media (max-height: 560px) and (max-width: 600px) {
      .invitation-content {
        padding-top: 18px !important;
        padding-bottom: 10px !important;
      }

      .invitation-ornament {
        width: 64px !important;
      }

      .invitation-title {
        margin-top: 8px !important;
        margin-bottom: 6px !important;
      }

      .invitation-date-section {
        margin-top: 6px !important;
        margin-bottom: 5px !important;
      }

      .invitation-open {
        margin-top: 8px !important;
      }

      .invitation-blessing {
        margin-top: 5px !important;
      }
    }
  `}</style>
);

/* ----------------------------------
   Patachitra gold & vermilion divider
----------------------------------- */

const GoldDivider = () => (
  <div className="invitation-divider flex items-center justify-center gap-3 w-full">
    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />

    <svg viewBox="0 0 40 24" className="w-9 h-6 shrink-0" aria-hidden="true">
      <path
        d="M2 12 Q8 5 14 12 T26 12 T38 12"
        fill="none"
        stroke="#C6973F"
        strokeWidth="1.2"
      />
      <circle
        cx="20"
        cy="12"
        r="6.5"
        fill="#F2E6D0"
        stroke="#7D1D2C"
        strokeWidth="1.2"
      />
      <circle cx="20" cy="12" r="2.3" fill="#B8332A" />
    </svg>

    <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#DFC89B] to-[#C6973F]" />
  </div>
);

/* ----------------------------------
   Patachitra medallion emblem
----------------------------------- */

const FloralMedallionOrnament = () => (
  <svg
    viewBox="0 0 180 112"
    className="invitation-ornament w-28 sm:w-36 mx-auto"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="pataHaloWash" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stopColor="#C6973F" stopOpacity="0.28" />
        <stop offset="65%" stopColor="#B8332A" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#FAF4E8" stopOpacity="0" />
      </radialGradient>
    </defs>

    <ellipse cx="90" cy="56" rx="74" ry="44" fill="url(#pataHaloWash)" />

    <circle
      cx="90"
      cy="54"
      r="33"
      fill="#FFFDF8"
      stroke="#7D1D2C"
      strokeWidth="1.4"
    />
    <circle
      cx="90"
      cy="54"
      r="28.5"
      fill="none"
      stroke="#C6973F"
      strokeWidth="1.1"
      strokeDasharray="3 2"
    />

    {/* Left botanical sprig & temple accents */}
    <path
      d="M58 64 C41 56 26 42 15 26"
      fill="none"
      stroke="#1D4E4E"
      strokeWidth="1.35"
      strokeLinecap="round"
    />
    <ellipse
      cx="38"
      cy="48"
      rx="9"
      ry="4.2"
      transform="rotate(-28 38 48)"
      fill="#1D4E4E"
      fillOpacity="0.25"
    />
    <circle cx="48" cy="34" r="5.5" fill="#B8332A" fillOpacity="0.82" />
    <circle cx="48" cy="34" r="2" fill="#C6973F" />
    <circle cx="33" cy="27" r="4.5" fill="#C6973F" fillOpacity="0.85" />

    {/* Right botanical sprig & temple accents */}
    <path
      d="M122 64 C139 56 154 42 165 26"
      fill="none"
      stroke="#1D4E4E"
      strokeWidth="1.35"
      strokeLinecap="round"
    />
    <ellipse
      cx="142"
      cy="48"
      rx="9"
      ry="4.2"
      transform="rotate(28 142 48)"
      fill="#1D4E4E"
      fillOpacity="0.25"
    />
    <circle cx="132" cy="34" r="5.5" fill="#B8332A" fillOpacity="0.82" />
    <circle cx="132" cy="34" r="2" fill="#C6973F" />
    <circle cx="147" cy="27" r="4.5" fill="#C6973F" fillOpacity="0.85" />

    {/* Center top & bottom arch accents */}
    <circle cx="90" cy="21" r="6" fill="#7D1D2C" />
    <circle cx="90" cy="21" r="2.2" fill="#C6973F" />

    <path
      d="M74 91 Q90 101 106 91"
      fill="none"
      stroke="#C6973F"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <circle cx="90" cy="87" r="4" fill="#B8332A" />
  </svg>
);

/* ----------------------------------
   Patachitra corner floral accents
----------------------------------- */

const CornerFloralAccents = () => (
  <>
    <svg
      viewBox="0 0 180 180"
      className="pointer-events-none absolute -top-2 -left-2 w-28 h-28 sm:w-36 sm:h-36 z-20"
      aria-hidden="true"
    >
      <circle cx="28" cy="28" r="34" fill="#C6973F" fillOpacity="0.18" />
      <path
        d="M14 14 C46 28 74 52 96 84"
        fill="none"
        stroke="#7D1D2C"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <ellipse
        cx="56"
        cy="34"
        rx="11"
        ry="5.5"
        transform="rotate(24 56 34)"
        fill="#1D4E4E"
        fillOpacity="0.35"
      />
      <circle cx="38" cy="36" r="9" fill="#B8332A" fillOpacity="0.82" />
      <circle cx="38" cy="36" r="2.6" fill="#C6973F" />
      <circle cx="72" cy="54" r="6" fill="#C6973F" fillOpacity="0.82" />
    </svg>

    <svg
      viewBox="0 0 180 180"
      className="pointer-events-none absolute -top-2 -right-2 w-28 h-28 sm:w-36 sm:h-36 z-20 -scale-x-100"
      aria-hidden="true"
    >
      <circle cx="28" cy="28" r="34" fill="#C6973F" fillOpacity="0.18" />
      <path
        d="M14 14 C46 28 74 52 96 84"
        fill="none"
        stroke="#7D1D2C"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <ellipse
        cx="56"
        cy="34"
        rx="11"
        ry="5.5"
        transform="rotate(24 56 34)"
        fill="#1D4E4E"
        fillOpacity="0.35"
      />
      <circle cx="38" cy="36" r="9" fill="#B8332A" fillOpacity="0.82" />
      <circle cx="38" cy="36" r="2.6" fill="#C6973F" />
      <circle cx="72" cy="54" r="6" fill="#C6973F" fillOpacity="0.82" />
    </svg>

    <svg
      viewBox="0 0 160 160"
      className="pointer-events-none absolute -bottom-2 -left-2 w-24 h-24 sm:w-32 sm:h-32 z-20 -scale-y-100"
      aria-hidden="true"
    >
      <path
        d="M14 14 C40 26 64 46 82 72"
        fill="none"
        stroke="#7D1D2C"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="34" cy="34" r="8" fill="#C6973F" fillOpacity="0.82" />
      <circle cx="34" cy="34" r="2.2" fill="#7D1D2C" />
    </svg>

    <svg
      viewBox="0 0 160 160"
      className="pointer-events-none absolute -bottom-2 -right-2 w-24 h-24 sm:w-32 sm:h-32 z-20 -scale-x-100 -scale-y-100"
      aria-hidden="true"
    >
      <path
        d="M14 14 C40 26 64 46 82 72"
        fill="none"
        stroke="#7D1D2C"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="34" cy="34" r="8" fill="#C6973F" fillOpacity="0.82" />
      <circle cx="34" cy="34" r="2.2" fill="#7D1D2C" />
    </svg>
  </>
);

/* ----------------------------------
   Invitation intro
----------------------------------- */

const InvitationIntro = ({ onOpen }) => {
  const [isOpen, setIsOpen] = useState(false);

  const timeoutRef = useRef(null);
  const openingRef = useRef(false);

  const { groom, bride } = weddingData.couple;
  const { day, displayDate } = weddingData.wedding;

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleOpen = () => {
    if (openingRef.current) return;

    openingRef.current = true;
    setIsOpen(true);

    timeoutRef.current = setTimeout(() => {
      onOpen?.();
    }, 900);
  };

  return (
    <>
      <ResponsiveStyles />

      <AnimatePresence>
        {!isOpen && (
          <motion.main
            className="fixed inset-0 z-50 overflow-x-hidden overflow-y-auto bg-[#FAF4E8] text-[#2A1D1B]"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Temple Ivory & Parchment Backdrop */}
            <div className="fixed inset-0 pointer-events-none">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#F2E6D0_0%,#FAF4E8_58%,#FFFDF8_100%)]" />
              <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-[28rem] h-[28rem] rounded-full bg-[#C6973F]/14 blur-[110px]" />
            </div>

            {/* Gentle falling-petal layer for the invitation reveal */}
            <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
              {Array.from({ length: 13 }, (_, index) => (
                <motion.span
                  key={index}
                  className="absolute top-[-24px] block h-2.5 w-2 rounded-full bg-[#B8332A]/35 shadow-sm"
                  style={{ left: `${(index * 17 + 5) % 100}%` }}
                  animate={{ y: [0, 115, 250, 390], x: [0, index % 2 ? 18 : -16, index % 2 ? -12 : 15], rotate: [0, 120, 260] }}
                  transition={{ duration: 8 + (index % 5), repeat: Infinity, delay: index * 0.55, ease: "linear" }}
                />
              ))}
            </div>

            {/* Patachitra side borders */}
            <div className="fixed inset-y-0 left-0 w-2 sm:w-5 pointer-events-none bg-gradient-to-r from-[#7D1D2C]/20 via-[#C6973F]/18 to-transparent" />
            <div className="fixed inset-y-0 right-0 w-2 sm:w-5 pointer-events-none bg-gradient-to-l from-[#7D1D2C]/20 via-[#C6973F]/18 to-transparent" />

            {/* Main responsive layout */}
            <div className="invitation-layout relative z-10 min-h-[100svh] flex items-center justify-center px-4 py-5 sm:py-8">
              <motion.section
                className="invitation-card relative w-full max-w-[440px] mx-auto"
                initial={{
                  opacity: 0,
                  y: 25,
                  scale: 0.97,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: -25,
                  scale: 1.03,
                }}
                transition={{
                  duration: 0.8,
                  ease: "easeOut",
                }}
              >
                <CornerFloralAccents />

                {/* Temple gold & crimson outer frame */}
                <div className="relative p-[2.5px] rounded-t-[46%] rounded-b-2xl bg-gradient-to-b from-[#C6973F] via-[#7D1D2C] to-[#DFC89B] shadow-[0_22px_52px_-18px_rgba(42,29,27,0.3)]">
                  <div className="relative overflow-hidden rounded-t-[46%] rounded-b-xl border border-[#C6973F] bg-gradient-to-b from-[#FFFDF8] via-[#FAF4E8] to-[#F2E6D0]">
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute inset-3 border border-[#7D1D2C]/30 rounded-t-[46%] rounded-b-lg" />
                      <div className="absolute inset-5 border border-[#C6973F]/45 rounded-t-[46%] rounded-b-lg" />
                    </div>

                    {/* Decorative arch top */}
                    <div className="absolute inset-x-0 top-0 h-36 sm:h-44 pointer-events-none">
                      <svg
                        viewBox="0 0 440 190"
                        className="w-full h-full"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M12 190 Q12 8 220 5 Q428 8 428 190"
                          fill="none"
                          stroke="#C6973F"
                          strokeWidth="1.35"
                          strokeOpacity="0.85"
                        />
                        <path
                          d="M23 190 Q23 20 220 17 Q417 20 417 190"
                          fill="none"
                          stroke="#7D1D2C"
                          strokeOpacity="0.45"
                          strokeWidth="1"
                        />
                      </svg>
                    </div>

                    {/* Invitation content */}
                    <div className="invitation-content relative z-10 flex flex-col items-center text-center px-6 sm:px-12 pt-14 sm:pt-18 pb-7 sm:pb-9">
                      <motion.div
                        animate={{ y: [0, -3, 0] }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <FloralMedallionOrnament />
                      </motion.div>

                      <p
                        lang="or"
                        className="invitation-greeting font-odia text-xl sm:text-2xl text-[#7D1D2C] mt-1 mb-0.5"
                      >
                        ଜୟ ଜଗନ୍ନାଥ
                      </p>

                      <p
                        lang="or"
                        className="invitation-odia font-odia text-[#B8332A] text-xs sm:text-sm tracking-wider mb-5"
                      >
                        ଓଁ ଶ୍ରୀ ଶ୍ରୀ ଗଣେଶାୟ ନମଃ
                      </p>

                      <GoldDivider />

                      <p className="invitation-title text-[#1D4E4E] text-[11px] sm:text-xs font-semibold tracking-[0.32em] uppercase mt-5 mb-4">
                        You Are Invited
                      </p>

                      <motion.h1
                        className="invitation-name font-serif font-semibold text-[clamp(2.35rem,9vw,3.75rem)] text-[#7D1D2C] leading-tight tracking-wide break-words max-w-full"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        {groom.name}
                      </motion.h1>

                      <div className="flex items-center justify-center gap-3 w-full max-w-[230px] my-2">
                        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C6973F]" />
                        <span className="invitation-ampersand font-serif italic text-3xl text-[#C6973F]">
                          &amp;
                        </span>
                        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C6973F]" />
                      </div>

                      <motion.h1
                        className="invitation-name font-serif font-semibold text-[clamp(2.35rem,9vw,3.75rem)] text-[#7D1D2C] leading-tight tracking-wide break-words max-w-full"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        {bride.name}
                      </motion.h1>

                      <div className="invitation-date-section w-full mt-5 mb-4">
                        <GoldDivider />
                      </div>

                      <p className="invitation-day text-[#6C5A55] text-xs sm:text-sm font-semibold tracking-[0.28em] uppercase mb-1.5">
                        {day}
                      </p>

                      <p className="invitation-date font-serif font-semibold text-lg sm:text-2xl text-[#7D1D2C] tracking-wider mb-5">
                        {displayDate}
                      </p>

                      <GoldDivider />

                      <motion.button
                        type="button"
                        onClick={handleOpen}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        className="invitation-open relative overflow-hidden mt-6 w-full max-w-[290px] rounded-full border border-[#C6973F] bg-gradient-to-b from-[#8E2233] to-[#7D1D2C] px-5 py-2.5 text-[#FAF4E8] shadow-[0_10px_24px_-8px_rgba(125,29,44,0.45)]"
                      >
                        <motion.span
                          className="absolute inset-y-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-[#F2E6D0]/30 to-transparent"
                          animate={{
                            x: ["-150%", "500%"],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            repeatDelay: 2,
                          }}
                        />

                        <span className="relative z-10 font-serif font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase text-[#FAF4E8]">
                          Open Invitation
                        </span>
                      </motion.button>

                      <p
                        lang="or"
                        className="invitation-blessing mt-5 text-[#B8332A] text-base sm:text-lg font-odia tracking-widest"
                      >
                        ଶୁଭ ବିବାହ
                      </p>

                      <div className="mt-2 w-16 h-px bg-gradient-to-r from-transparent via-[#C6973F] to-transparent" />
                    </div>
                  </div>
                </div>

                <div className="h-[2px] mx-6 bg-gradient-to-r from-transparent via-[#C6973F] to-transparent" />
              </motion.section>
            </div>
          </motion.main>
        )}
      </AnimatePresence>
    </>
  );
};

export default InvitationIntro;