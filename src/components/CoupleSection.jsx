// import { motion } from "motion/react";
// import {
//   Heart,
//   Flower2,
//   UserRound,
//   Crown,
// } from "lucide-react";
// import { weddingData } from "../config/weddingData";

// // Patachitra gold & vermilion divider
// const GoldDivider = ({ className = "" }) => (
//   <div className={`flex items-center justify-center gap-3 ${className}`}>
//     <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />
//     <span className="w-2 h-2 rounded-full border border-[#7D1D2C] bg-[#B8332A]/80" />
//     <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#DFC89B] to-[#C6973F]" />
//   </div>
// );

// // Subtle Patachitra corner floral decoration
// const CornerFloralSprigs = () => (
//   <>
//     <svg
//       viewBox="0 0 170 170"
//       className="pointer-events-none absolute -top-2 -left-2 w-28 h-28 sm:w-36 sm:h-36 opacity-85"
//       aria-hidden="true"
//     >
//       <circle cx="34" cy="34" r="38" fill="#C6973F" fillOpacity="0.16" />
//       <path
//         d="M16 16 C46 30 72 52 94 84"
//         fill="none"
//         stroke="#7D1D2C"
//         strokeWidth="1.25"
//         strokeLinecap="round"
//       />
//       <circle cx="40" cy="40" r="9.5" fill="#B8332A" fillOpacity="0.78" />
//       <circle cx="50" cy="34" r="6.8" fill="#C6973F" fillOpacity="0.78" />
//       <circle cx="34" cy="50" r="6.8" fill="#1D4E4E" fillOpacity="0.35" />
//       <circle cx="40" cy="40" r="2.2" fill="#FFFDF8" />
//     </svg>

//     <svg
//       viewBox="0 0 170 170"
//       className="pointer-events-none absolute -bottom-2 -right-2 w-28 h-28 sm:w-36 sm:h-36 opacity-85 -scale-x-100 -scale-y-100"
//       aria-hidden="true"
//     >
//       <circle cx="34" cy="34" r="38" fill="#1D4E4E" fillOpacity="0.14" />
//       <path
//         d="M16 16 C46 30 72 52 94 84"
//         fill="none"
//         stroke="#7D1D2C"
//         strokeWidth="1.25"
//         strokeLinecap="round"
//       />
//       <circle cx="40" cy="40" r="9.5" fill="#C6973F" fillOpacity="0.82" />
//       <circle cx="50" cy="34" r="6.8" fill="#B8332A" fillOpacity="0.75" />
//       <circle cx="34" cy="50" r="6.8" fill="#1D4E4E" fillOpacity="0.35" />
//       <circle cx="40" cy="40" r="2.2" fill="#FFFDF8" />
//     </svg>
//   </>
// );

// // Editorial portrait frame with temple-gold & crimson accents
// const PortraitFrame = ({ person }) => (
//   <div className="relative mx-auto mb-8 w-full max-w-[300px]">
//     {/* Soft gold & parchment aura */}
//     <div className="absolute inset-2 rounded-t-[160px] rounded-b-3xl bg-gradient-to-b from-[#C6973F]/28 via-[#B8332A]/12 to-[#F2E6D0]/45 blur-xl" />

//     {/* Temple gold & crimson frame */}
//     <div className="relative p-[2.5px] rounded-t-[160px] rounded-b-3xl bg-gradient-to-b from-[#C6973F] via-[#7D1D2C] to-[#DFC89B] shadow-[0_18px_40px_-16px_rgba(42,29,27,0.28)]">
//       <div className="rounded-t-[157px] rounded-b-[22px] bg-[#FAF4E8] border border-[#DFC89B] p-2">
//         <div className="relative aspect-[4/5] overflow-hidden rounded-t-[149px] rounded-b-[16px] bg-[#F2E6D0]">
//           {person.photo ? (
//             <img
//               src={person.photo}
//               alt={person.name}
//               loading="lazy"
//               className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
//             />
//           ) : (
//             <div className="flex h-full flex-col items-center justify-center gap-4 bg-gradient-to-b from-[#F2E6D0] via-[#FAF4E8] to-[#FFFDF8]">
//               <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8] shadow-sm">
//                 <UserRound
//                   size={46}
//                   strokeWidth={1.15}
//                   className="text-[#7D1D2C]"
//                 />
//               </div>

//               <span className="font-serif text-5xl text-[#7D1D2C]">
//                 {person.initial}
//               </span>

//               <span className="text-xs uppercase tracking-widest text-[#6C5A55]">
//                 Photo coming soon
//               </span>
//             </div>
//           )}

//           <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FAF4E8]/70 to-transparent pointer-events-none" />
//         </div>
//       </div>
//     </div>

//     {/* Top emblem badge */}
//     <div className="absolute -top-5 left-1/2 -translate-x-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8] shadow-[0_8px_20px_-6px_rgba(42,29,27,0.25)]">
//       <Crown size={20} className="text-[#7D1D2C]" />
//     </div>

//     {/* Bottom heart ornament */}
//     <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#C6973F] bg-[#F2E6D0] shadow-[0_8px_20px_-6px_rgba(42,29,27,0.22)]">
//       <Heart
//         size={18}
//         className="text-[#7D1D2C] fill-[#B8332A]/70"
//       />
//     </div>
//   </div>
// );

// const CoupleSection = () => {
//   const { groom, bride } = weddingData.couple;
//   const { groomParents, brideParents } = weddingData.family;

//   const profiles = [
//     {
//       role: "The Groom",
//       name: groom.fullName,
//       initial: groom.name.charAt(0),
//       parents: groomParents,
//       photo: groom.photo,
//     },
//     {
//       role: "The Bride",
//       name: bride.fullName,
//       initial: bride.name.charAt(0),
//       parents: brideParents,
//       photo: bride.photo,
//     },
//   ];

//   return (
//     <section
//       id="couple"
//       className="relative overflow-hidden bg-gradient-to-b from-[#FAF4E8] via-[#FFFDF8] to-[#F2E6D0] px-4 sm:px-6 py-14 sm:py-20"
//     >
//       {/* Patachitra Ivory & Parchment Backdrop */}
//       <div className="absolute inset-0 pointer-events-none overflow-hidden">
//         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#F2E6D0_0%,#FAF4E8_60%,#FFFDF8_100%)] opacity-85" />

//         <div
//           className="absolute inset-0 opacity-[0.13]"
//           style={{
//             backgroundImage:
//               "radial-gradient(circle at center, transparent 0 15px, #C6973F 16px, transparent 17px)",
//             backgroundSize: "65px 65px",
//           }}
//         />

//         <div className="absolute -top-28 -left-28 w-96 h-96 rounded-full bg-[#C6973F]/14 blur-[120px]" />
//         <div className="absolute -bottom-28 -right-28 w-96 h-96 rounded-full bg-[#B8332A]/10 blur-[120px]" />

//         <div className="absolute inset-3 sm:inset-7 rounded-3xl border border-[#DFC89B]" />
//         <div className="absolute inset-5 sm:inset-10 rounded-2xl border border-[#7D1D2C]/25" />

//         <CornerFloralSprigs />
//       </div>

//       <div className="relative z-10 mx-auto max-w-6xl">
//         {/* Section Heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="mb-12 text-center"
//         >
//           <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8] shadow-[0_10px_24px_-8px_rgba(42,29,27,0.22),inset_0_0_0_3px_#F2E6D0]">
//             <Flower2 size={24} className="text-[#7D1D2C]" />
//           </div>

//           <GoldDivider className="mx-auto mb-6 max-w-[180px]" />

//           <p className="mb-4 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.35em] text-[#1D4E4E]">
//             Made for each other
//           </p>

//           <h2 className="font-serif font-semibold text-3xl sm:text-5xl md:text-6xl text-[#7D1D2C] tracking-wide">
//             The Beautiful Couple
//           </h2>

//           <p className="mx-auto mt-5 max-w-xl text-xs sm:text-base leading-relaxed text-[#2A1D1B] font-normal">
//             Two hearts, two families, and one beautiful journey
//             that begins with love and togetherness.
//           </p>
//         </motion.div>

//         {/* Couple Profiles */}
//         <div className="relative grid grid-cols-1 md:grid-cols-2 items-start gap-8 md:gap-16 lg:gap-24">
//           {profiles.map((person, index) => (
//             <motion.div
//               key={person.role}
//               initial={{ opacity: 0, y: 35 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{
//                 duration: 0.8,
//                 delay: index * 0.2,
//               }}
//               className="mx-auto w-full max-w-sm rounded-2xl border border-[#DFC89B] bg-gradient-to-b from-[#FFFDF8]/95 via-[#FAF4E8]/95 to-[#F2E6D0]/85 px-5 pt-8 pb-9 text-center shadow-[0_16px_38px_-18px_rgba(42,29,27,0.22)]"
//             >
//               <PortraitFrame person={person} />

//               <p className="mb-2.5 mt-9 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-[#B8332A]">
//                 {person.role}
//               </p>

//               <h3 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-4xl text-[#7D1D2C] tracking-wide leading-relaxed">
//                 {person.name}
//               </h3>

//               <GoldDivider className="mx-auto my-5 max-w-[130px]" />

//               <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#6C5A55]">
//                 Beloved Parents
//               </p>

//               <p className="mx-auto max-w-xs text-sm leading-relaxed text-[#2A1D1B] font-normal">
//                 {person.parents}
//               </p>
//             </motion.div>
//           ))}

//           {/* Center Heart - Desktop */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.5 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//             className="absolute left-1/2 top-[35%] z-20 hidden -translate-x-1/2 -translate-y-1/2 md:flex"
//           >
//             <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8] shadow-[0_12px_28px_-8px_rgba(42,29,27,0.28),inset_0_0_0_4px_#F2E6D0]">
//               <Heart
//                 size={26}
//                 className="text-[#7D1D2C] fill-[#B8332A]/70"
//               />
//             </div>
//           </motion.div>
//         </div>

//         {/* Family Blessing Panel */}
//         {/* <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="relative mx-auto mt-24 max-w-3xl p-[1.5px] rounded-3xl bg-gradient-to-r from-transparent via-[#D5B66F] to-transparent shadow-[0_18px_40px_-18px_rgba(112,85,143,0.2)]"
//         >
//           <div className="relative rounded-3xl border border-[#E6D9EA] bg-gradient-to-b from-[#FFFFFF]/95 via-[#FFFCFA]/95 to-[#F4EFF8]/90 backdrop-blur-md px-6 py-12 sm:px-12 sm:py-14 text-center">
//             <Crown
//               size={26}
//               strokeWidth={1.3}
//               className="mx-auto mb-6 text-[#70558F]"
//             />

//             <GoldDivider className="mx-auto mb-7 max-w-[160px]" />

//             <p className="font-serif text-lg sm:text-2xl leading-relaxed text-[#51465B] tracking-wide">
//               {message}
//             </p>

//             <p className="mt-7 text-xl sm:text-2xl text-[#B69A54] font-serif tracking-[0.2em]">
//               ଶୁଭ ବିବାହ
//             </p>

//             <div className="mt-6 flex justify-center text-[#A58AC5]">
//               <Sparkles size={18} />
//             </div>
//           </div>
//         </motion.div> */}
//       </div>
//     </section>
//   );
// };

// export default CoupleSection;








import { motion } from "motion/react";
import {
  Heart,
  Flower2,
  UserRound,
  Crown,
} from "lucide-react";
import { weddingData } from "../config/weddingData";

// Patachitra gold & vermilion divider
const GoldDivider = ({ className = "" }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`}>
    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />
    <span className="w-2 h-2 rounded-full border border-[#7D1D2C] bg-[#B8332A]/80" />
    <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#DFC89B] to-[#C6973F]" />
  </div>
);

// Subtle Patachitra corner floral decoration
const CornerFloralSprigs = () => (
  <>
    <svg
      viewBox="0 0 170 170"
      className="pointer-events-none absolute -top-2 -left-2 w-28 h-28 sm:w-36 sm:h-36 opacity-85"
      aria-hidden="true"
    >
      <circle cx="34" cy="34" r="38" fill="#C6973F" fillOpacity="0.16" />
      <path
        d="M16 16 C46 30 72 52 94 84"
        fill="none"
        stroke="#7D1D2C"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="40" cy="40" r="9.5" fill="#B8332A" fillOpacity="0.78" />
      <circle cx="50" cy="34" r="6.8" fill="#C6973F" fillOpacity="0.78" />
      <circle cx="34" cy="50" r="6.8" fill="#1D4E4E" fillOpacity="0.35" />
      <circle cx="40" cy="40" r="2.2" fill="#FFFDF8" />
    </svg>

    <svg
      viewBox="0 0 170 170"
      className="pointer-events-none absolute -bottom-2 -right-2 w-28 h-28 sm:w-36 sm:h-36 opacity-85 -scale-x-100 -scale-y-100"
      aria-hidden="true"
    >
      <circle cx="34" cy="34" r="38" fill="#1D4E4E" fillOpacity="0.14" />
      <path
        d="M16 16 C46 30 72 52 94 84"
        fill="none"
        stroke="#7D1D2C"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="40" cy="40" r="9.5" fill="#C6973F" fillOpacity="0.82" />
      <circle cx="50" cy="34" r="6.8" fill="#B8332A" fillOpacity="0.75" />
      <circle cx="34" cy="50" r="6.8" fill="#1D4E4E" fillOpacity="0.35" />
      <circle cx="40" cy="40" r="2.2" fill="#FFFDF8" />
    </svg>
  </>
);

// Editorial portrait frame with temple-gold & crimson accents
const PortraitFrame = ({ person }) => (
  <div className="relative mx-auto mb-8 w-full max-w-[300px]">
    {/* Soft gold & parchment aura */}
    <div className="absolute inset-2 rounded-t-[160px] rounded-b-3xl bg-gradient-to-b from-[#C6973F]/28 via-[#B8332A]/12 to-[#F2E6D0]/45 blur-xl" />

    {/* Temple gold & crimson frame */}
    <div className="relative p-[2.5px] rounded-t-[160px] rounded-b-3xl bg-gradient-to-b from-[#C6973F] via-[#7D1D2C] to-[#DFC89B] shadow-[0_18px_40px_-16px_rgba(42,29,27,0.28)]">
      <div className="rounded-t-[157px] rounded-b-[22px] bg-[#FAF4E8] border border-[#DFC89B] p-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-t-[149px] rounded-b-[16px] bg-[#F2E6D0]">
          {person.photo ? (
            <img
              src={person.photo}
              alt={person.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-4 bg-gradient-to-b from-[#F2E6D0] via-[#FAF4E8] to-[#FFFDF8]">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8] shadow-sm">
                <UserRound
                  size={46}
                  strokeWidth={1.15}
                  className="text-[#7D1D2C]"
                />
              </div>

              <span className="font-serif text-5xl text-[#7D1D2C]">
                {person.initial}
              </span>

              <span className="text-xs uppercase tracking-widest text-[#6C5A55]">
                Photo coming soon
              </span>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FAF4E8]/70 to-transparent pointer-events-none" />
        </div>
      </div>
    </div>

    {/* Top emblem badge */}
    <div className="absolute -top-5 left-1/2 -translate-x-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8] shadow-[0_8px_20px_-6px_rgba(42,29,27,0.25)]">
      <Crown size={20} className="text-[#7D1D2C]" />
    </div>

    {/* Bottom heart ornament */}
    <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#C6973F] bg-[#F2E6D0] shadow-[0_8px_20px_-6px_rgba(42,29,27,0.22)]">
      <Heart
        size={18}
        className="text-[#7D1D2C] fill-[#B8332A]/70"
      />
    </div>
  </div>
);

const CoupleSection = () => {
  const { groom, bride } = weddingData.couple;
  const { groomParents, brideParents } = weddingData.family;

  const profiles = [
    {
      role: "The Groom",
      name: groom.fullName,
      initial: groom.name.charAt(0),
      parents: groomParents,
      photo: groom.photo,
    },
    {
      role: "The Bride",
      name: bride.fullName,
      initial: bride.name.charAt(0),
      parents: brideParents,
      photo: bride.photo,
    },
  ];

  return (
    <section
      id="couple"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF4E8] via-[#FFFDF8] to-[#F2E6D0] px-4 sm:px-6 py-14 sm:py-20"
    >
      {/* Patachitra Ivory & Parchment Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#F2E6D0_0%,#FAF4E8_60%,#FFFDF8_100%)] opacity-85" />

        <div
          className="absolute inset-0 opacity-[0.13]"
          style={{
            backgroundImage:
              "radial-gradient(circle at center, transparent 0 15px, #C6973F 16px, transparent 17px)",
            backgroundSize: "65px 65px",
          }}
        />

        <div className="absolute -top-28 -left-28 w-96 h-96 rounded-full bg-[#C6973F]/14 blur-[120px]" />
        <div className="absolute -bottom-28 -right-28 w-96 h-96 rounded-full bg-[#B8332A]/10 blur-[120px]" />

        <div className="absolute inset-3 sm:inset-7 rounded-3xl border border-[#DFC89B]" />
        <div className="absolute inset-5 sm:inset-10 rounded-2xl border border-[#7D1D2C]/25" />

        <CornerFloralSprigs />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8] shadow-[0_10px_24px_-8px_rgba(42,29,27,0.22),inset_0_0_0_3px_#F2E6D0]">
            <Flower2 size={24} className="text-[#7D1D2C]" />
          </div>

          <GoldDivider className="mx-auto mb-6 max-w-[180px]" />

          <p className="mb-4 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.35em] text-[#1D4E4E]">
            Made for each other
          </p>

          <h2 className="font-serif font-semibold text-3xl sm:text-5xl md:text-6xl text-[#7D1D2C] tracking-wide">
            The Beautiful Couple
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-xs sm:text-base leading-relaxed text-[#2A1D1B] font-normal">
            Two hearts, two families, and one beautiful journey
            that begins with love and togetherness.
          </p>
        </motion.div>

        {/* Couple Profiles */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 items-start gap-8 md:gap-16 lg:gap-24">
          {profiles.map((person, index) => (
            <motion.div
              key={person.role}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
              }}
              className="mx-auto w-full max-w-sm rounded-2xl border border-[#DFC89B] bg-gradient-to-b from-[#FFFDF8]/95 via-[#FAF4E8]/95 to-[#F2E6D0]/85 px-5 pt-8 pb-9 text-center shadow-[0_16px_38px_-18px_rgba(42,29,27,0.22)]"
            >
              <PortraitFrame person={person} />

              <p className="mb-2.5 mt-9 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-[#B8332A]">
                {person.role}
              </p>

              <h3 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-4xl text-[#7D1D2C] tracking-wide leading-relaxed">
                {person.name}
              </h3>

              <GoldDivider className="mx-auto my-5 max-w-[130px]" />

              <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#6C5A55]">
                Beloved Parents
              </p>

              <p className="mx-auto max-w-xs text-sm leading-relaxed text-[#2A1D1B] font-normal">
                {person.parents}
              </p>
            </motion.div>
          ))}

          {/* Center Heart - Desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="absolute left-1/2 top-[35%] z-20 hidden -translate-x-1/2 -translate-y-1/2 md:flex"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8] shadow-[0_12px_28px_-8px_rgba(42,29,27,0.28),inset_0_0_0_4px_#F2E6D0]">
              <Heart
                size={26}
                className="text-[#7D1D2C] fill-[#B8332A]/70"
              />
            </div>
          </motion.div>
        </div>

        {/* Family Blessing Panel */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto mt-24 max-w-3xl p-[1.5px] rounded-3xl bg-gradient-to-r from-transparent via-[#D5B66F] to-transparent shadow-[0_18px_40px_-18px_rgba(112,85,143,0.2)]"
        >
          <div className="relative rounded-3xl border border-[#E6D9EA] bg-gradient-to-b from-[#FFFFFF]/95 via-[#FFFCFA]/95 to-[#F4EFF8]/90 backdrop-blur-md px-6 py-12 sm:px-12 sm:py-14 text-center">
            <Crown
              size={26}
              strokeWidth={1.3}
              className="mx-auto mb-6 text-[#70558F]"
            />

            <GoldDivider className="mx-auto mb-7 max-w-[160px]" />

            <p className="font-serif text-lg sm:text-2xl leading-relaxed text-[#51465B] tracking-wide">
              {message}
            </p>

            <p className="mt-7 text-xl sm:text-2xl text-[#B69A54] font-serif tracking-[0.2em]">
              ଶୁଭ ବିବାହ
            </p>

            <div className="mt-6 flex justify-center text-[#A58AC5]">
              <Sparkles size={18} />
            </div>
          </div>
        </motion.div> */}
      </div>
    </section>
  );
};

export default CoupleSection;