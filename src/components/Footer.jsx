// import { motion } from "motion/react";
// import {
//   Heart,
//   Sparkles,
//   Calendar,
//   MapPin,
//   ArrowUp,
//   Crown,
//   Flower2,
// } from "lucide-react";
// import { weddingData } from "../config/weddingData";

// const GoldDivider = () => (
//   <div className="flex items-center justify-center gap-3">
//     <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#C6973F]/60 to-[#C6973F]" />
//     <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C6973F] bg-[#5E1320]">
//       <Flower2 size={15} className="text-[#F2E6D0]" />
//     </span>
//     <span className="h-px w-12 bg-gradient-to-l from-transparent via-[#C6973F]/60 to-[#C6973F]" />
//   </div>
// );

// const CornerFloralSprigs = () => (
//   <>
//     <svg
//       viewBox="0 0 170 170"
//       className="pointer-events-none absolute -top-2 -left-2 h-28 w-28 opacity-45 sm:h-36 sm:w-36"
//       aria-hidden="true"
//     >
//       <circle cx="34" cy="34" r="38" fill="#C6973F" fillOpacity="0.22" />
//       <path
//         d="M16 16 C46 30 72 52 94 84"
//         fill="none"
//         stroke="#F2E6D0"
//         strokeWidth="1.25"
//         strokeLinecap="round"
//       />
//       <circle cx="40" cy="40" r="9.5" fill="#B8332A" fillOpacity="0.85" />
//       <circle cx="50" cy="34" r="6.8" fill="#C6973F" fillOpacity="0.85" />
//       <circle cx="34" cy="50" r="6.8" fill="#FAF4E8" fillOpacity="0.35" />
//     </svg>

//     <svg
//       viewBox="0 0 170 170"
//       className="pointer-events-none absolute -bottom-2 -right-2 h-28 w-28 -scale-x-100 -scale-y-100 opacity-45 sm:h-36 sm:w-36"
//       aria-hidden="true"
//     >
//       <circle cx="34" cy="34" r="38" fill="#C6973F" fillOpacity="0.22" />
//       <path
//         d="M16 16 C46 30 72 52 94 84"
//         fill="none"
//         stroke="#F2E6D0"
//         strokeWidth="1.25"
//         strokeLinecap="round"
//       />
//       <circle cx="40" cy="40" r="9.5" fill="#C6973F" fillOpacity="0.85" />
//       <circle cx="50" cy="34" r="6.8" fill="#B8332A" fillOpacity="0.85" />
//       <circle cx="34" cy="50" r="6.8" fill="#FAF4E8" fillOpacity="0.35" />
//     </svg>
//   </>
// );

// const Footer = () => {
//   const { groom, bride } = weddingData.couple;
//   const { displayDate, time } = weddingData.wedding;
//   const { venue } = weddingData;

//   const scrollToTop = () => {
//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   };

//   return (
//     <footer className="relative overflow-hidden border-t border-[#C6973F] bg-gradient-to-b from-[#7D1D2C] via-[#6B1725] to-[#4F0F1A] px-4 py-16 text-[#FAF4E8] sm:px-6 sm:py-24">
//       {/* Patachitra Crimson & Gold Backdrop */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div className="absolute -left-28 top-16 h-80 w-80 rounded-full bg-[#C6973F]/14 blur-[115px]" />
//         <div className="absolute -right-28 bottom-16 h-80 w-80 rounded-full bg-[#B8332A]/20 blur-[115px]" />

//         <div
//           className="absolute inset-0 opacity-[0.14]"
//           style={{
//             backgroundImage:
//               "radial-gradient(circle, #C6973F 1.1px, transparent 1.1px)",
//             backgroundSize: "32px 32px",
//           }}
//         />

//         <div className="absolute inset-3 rounded-3xl border border-[#C6973F]/55 sm:inset-7" />
//         <div className="absolute inset-5 rounded-2xl border border-[#F2E6D0]/25 sm:inset-10" />

//         <CornerFloralSprigs />
//       </div>

//       <div className="relative z-10 mx-auto max-w-4xl text-center">

//         <GoldDivider />

//         {/* Couple Names */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="mt-8"
//         >
//           <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#F2E6D0]/85">
//             Forever Begins
//           </p>

//           <h2 className="font-serif text-4xl font-semibold tracking-wide text-[#FAF4E8] sm:text-6xl">
//             {groom.name} &amp; {bride.name}
//           </h2>

//           <p className="mx-auto mt-5 max-w-lg text-sm font-normal leading-relaxed text-[#F2E6D0] sm:text-base">
//             Thank you for being part of our love story and sharing in our joy.
//           </p>

//           <p
//             lang="or"
//             className="mt-5 font-odia text-lg leading-loose text-[#FAF4E8]/95 sm:text-xl"
//           >
//             ଆପଣଙ୍କ ଉପସ୍ଥିତି ଓ ଆଶୀର୍ବାଦ ଆମ ପାଇଁ ଅମୂଲ୍ୟ।
//             <br />
//             ଆମର ନୂତନ ଜୀବନ ପାଇଁ ଆପଣଙ୍କ ଶୁଭେଚ୍ଛା କାମନା କରୁଛୁ।
//           </p>
//         </motion.div>

//         <div className="mt-8 flex justify-center">
//             <motion.button
//               type="button"
//               onClick={scrollToTop}
//               whileHover={{ scale: 1.05, y: -2 }}
//               whileTap={{ scale: 0.95 }}
//               aria-label="Back to top"
//               className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[#C6973F] bg-[#FFFDF8] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7D1D2C] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.35)] transition hover:bg-[#F2E6D0]"
//             >
//               <ArrowUp size={14} />
//               <span>Back to Top</span>
//             </motion.button>
//           </div>

//         {/* Odia Blessing */}
//         <div className="mt-12">
//           <p
//             lang="or"
//             className="font-odia text-xl tracking-[0.22em] text-[#F2E6D0] sm:text-3xl"
//           >
//             ଶୁଭ ବିବାହ
//           </p>

//           <div className="mt-5 flex items-center justify-center gap-3 text-[#C6973F]">
//             <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C6973F]" />
//             <Heart size={18} className="fill-[#B8332A] text-[#FAF4E8]" />
//             <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C6973F]" />
//           </div>
//         </div>

//         {/* Copyright */}
//         <div className="mt-12 border-t border-[#C6973F]/35 pt-7">
//           <p className="text-xs tracking-wider text-[#F2E6D0]/80">
//             Made with love for {groom.name} &amp; {bride.name}
//           </p>

//           <p className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-[#F2E6D0]/65">
//             <Sparkles size={12} className="text-[#C6973F]" />
//             <span>Wedding Invitation • {weddingData.wedding.year}</span>
//           </p>
//           <p className="mt-4 text-[10px] font-normal text-[#F2E6D0]/65">
//             © {new Date().getFullYear()} Pradhan&apos;s. All rights reserved.
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;









import { motion } from "motion/react";
import {
  Heart,
  Sparkles,
  Calendar,
  MapPin,
  ArrowUp,
  Crown,
  Flower2,
} from "lucide-react";
import { weddingData } from "../config/weddingData";

const GoldDivider = () => (
  <div className="flex items-center justify-center gap-3">
    <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#C6973F]/60 to-[#C6973F]" />
    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C6973F] bg-[#5E1320]">
      <Flower2 size={15} className="text-[#F2E6D0]" />
    </span>
    <span className="h-px w-12 bg-gradient-to-l from-transparent via-[#C6973F]/60 to-[#C6973F]" />
  </div>
);

const CornerFloralSprigs = () => (
  <>
    <svg
      viewBox="0 0 170 170"
      className="pointer-events-none absolute -top-2 -left-2 h-28 w-28 opacity-45 sm:h-36 sm:w-36"
      aria-hidden="true"
    >
      <circle cx="34" cy="34" r="38" fill="#C6973F" fillOpacity="0.22" />
      <path
        d="M16 16 C46 30 72 52 94 84"
        fill="none"
        stroke="#F2E6D0"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="40" cy="40" r="9.5" fill="#B8332A" fillOpacity="0.85" />
      <circle cx="50" cy="34" r="6.8" fill="#C6973F" fillOpacity="0.85" />
      <circle cx="34" cy="50" r="6.8" fill="#FAF4E8" fillOpacity="0.35" />
    </svg>

    <svg
      viewBox="0 0 170 170"
      className="pointer-events-none absolute -bottom-2 -right-2 h-28 w-28 -scale-x-100 -scale-y-100 opacity-45 sm:h-36 sm:w-36"
      aria-hidden="true"
    >
      <circle cx="34" cy="34" r="38" fill="#C6973F" fillOpacity="0.22" />
      <path
        d="M16 16 C46 30 72 52 94 84"
        fill="none"
        stroke="#F2E6D0"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="40" cy="40" r="9.5" fill="#C6973F" fillOpacity="0.85" />
      <circle cx="50" cy="34" r="6.8" fill="#B8332A" fillOpacity="0.85" />
      <circle cx="34" cy="50" r="6.8" fill="#FAF4E8" fillOpacity="0.35" />
    </svg>
  </>
);

const Footer = () => {
  const { groom, bride } = weddingData.couple;
  const { displayDate, time } = weddingData.wedding;
  const { venue } = weddingData;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#C6973F] bg-gradient-to-b from-[#7D1D2C] via-[#6B1725] to-[#4F0F1A] px-4 py-16 text-[#FAF4E8] sm:px-6 sm:py-24">
      {/* Patachitra Crimson & Gold Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-28 top-16 h-80 w-80 rounded-full bg-[#C6973F]/14 blur-[115px]" />
        <div className="absolute -right-28 bottom-16 h-80 w-80 rounded-full bg-[#B8332A]/20 blur-[115px]" />

        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #C6973F 1.1px, transparent 1.1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="absolute inset-3 rounded-3xl border border-[#C6973F]/55 sm:inset-7" />
        <div className="absolute inset-5 rounded-2xl border border-[#F2E6D0]/25 sm:inset-10" />

        <CornerFloralSprigs />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">

        <GoldDivider />

        {/* Couple Names */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-8"
        >
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#F2E6D0]/85">
            Forever Begins
          </p>

          <h2 className="font-serif text-4xl font-semibold tracking-wide text-[#FAF4E8] sm:text-6xl">
            {groom.name} &amp; {bride.name}
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm font-normal leading-relaxed text-[#F2E6D0] sm:text-base">
            Thank you for being part of our love story and sharing in our joy.
          </p>

          <p
            lang="or"
            className="mt-5 font-odia text-lg leading-loose text-[#FAF4E8]/95 sm:text-xl"
          >
            ଆପଣଙ୍କ ଉପସ୍ଥିତି ଓ ଆଶୀର୍ବାଦ ଆମ ପାଇଁ ଅମୂଲ୍ୟ।
            <br />
            ଆମର ନୂତନ ଜୀବନ ପାଇଁ ଆପଣଙ୍କ ଶୁଭେଚ୍ଛା କାମନା କରୁଛୁ।
          </p>
        </motion.div>

        <div className="mt-8 flex justify-center">
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Back to top"
              className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[#C6973F] bg-[#FFFDF8] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7D1D2C] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.35)] transition hover:bg-[#F2E6D0]"
            >
              <ArrowUp size={14} />
              <span>Back to Top</span>
            </motion.button>
          </div>

        {/* Odia Blessing */}
        <div className="mt-12">
          <p
            lang="or"
            className="font-odia text-xl tracking-[0.22em] text-[#F2E6D0] sm:text-3xl"
          >
            ଶୁଭ ବିବାହ
          </p>

          <div className="mt-5 flex items-center justify-center gap-3 text-[#C6973F]">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C6973F]" />
            <Heart size={18} className="fill-[#B8332A] text-[#FAF4E8]" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C6973F]" />
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-[#C6973F]/35 pt-7">
          <p className="text-xs tracking-wider text-[#F2E6D0]/80">
            Made with love for {groom.name} &amp; {bride.name}
          </p>

          <p className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-[#F2E6D0]/65">
            <Sparkles size={12} className="text-[#C6973F]" />
            <span>Wedding Invitation • {weddingData.wedding.year}</span>
          </p>
          <p className="mt-4 text-[10px] font-normal text-[#F2E6D0]/65">
            © {new Date().getFullYear()} Pradhan&apos;s. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;