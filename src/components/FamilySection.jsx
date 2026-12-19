// import { motion } from "motion/react";
// import {
//   Heart,
//   Users,
//   Sparkles,
//   Crown,
//   Flower2,
// } from "lucide-react";
// import { weddingData } from "../config/weddingData";

// const GoldDivider = () => (
//   <div className="flex items-center justify-center gap-3">
//     <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />
//     <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C6973F] bg-[#F2E6D0]">
//       <Users size={15} className="text-[#7D1D2C]" />
//     </span>
//     <span className="h-px w-12 bg-gradient-to-l from-transparent via-[#DFC89B] to-[#C6973F]" />
//   </div>
// );

// const CornerFloralSprigs = () => (
//   <>
//     <svg
//       viewBox="0 0 170 170"
//       className="pointer-events-none absolute -top-2 -left-2 h-28 w-28 opacity-80 sm:h-36 sm:w-36"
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
//       className="pointer-events-none absolute -bottom-2 -right-2 h-28 w-28 -scale-x-100 -scale-y-100 opacity-80 sm:h-36 sm:w-36"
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

// const FamilySection = () => {
//   const {
//     groomParents,
//     brideParents,
//     message,
//     messageOdia,
//     children,
//   } = weddingData.family;

//   const families = [
//     {
//       title: "Groom's Family",
//       subtitle: "Paternal Blessings",
//       parents: groomParents,
//     },
//     {
//       title: "Bride's Family",
//       subtitle: "Maternal Blessings",
//       parents: brideParents,
//     },
//   ];

//   return (
//     <section
//       id="family"
//       className="relative overflow-hidden bg-gradient-to-b from-[#FAF4E8] via-[#FFFDF8] to-[#F2E6D0] px-4 py-14 sm:px-6 sm:py-20"
//     >
//       {/* Patachitra Ivory & Parchment Backdrop */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div className="absolute -left-28 top-16 h-80 w-80 rounded-full bg-[#C6973F]/14 blur-[110px]" />
//         <div className="absolute -right-28 bottom-16 h-80 w-80 rounded-full bg-[#B8332A]/10 blur-[110px]" />

//         <div
//           className="absolute inset-0 opacity-[0.13]"
//           style={{
//             backgroundImage:
//               "radial-gradient(circle, #C6973F 1.25px, transparent 1.25px)",
//             backgroundSize: "30px 30px",
//           }}
//         />

//         <div className="absolute inset-3 rounded-3xl border border-[#DFC89B] sm:inset-7" />
//         <div className="absolute inset-5 rounded-2xl border border-[#7D1D2C]/25 sm:inset-10" />

//         <CornerFloralSprigs />
//       </div>

//       <div className="relative z-10 mx-auto max-w-5xl">
//         {/* Section Heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="mb-12 text-center"
//         >
//           <GoldDivider />

//           <p className="mb-3 mt-6 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#1D4E4E]">
//             With Love &amp; Blessings
//           </p>

//           <h2 className="font-serif text-3xl font-semibold tracking-wide text-[#7D1D2C] sm:text-5xl">
//             Our Families
//           </h2>

//           <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#C6973F] to-transparent" />

//           <p className="mx-auto mt-5 max-w-xl text-xs font-normal leading-relaxed text-[#2A1D1B] sm:text-base">
//             Grateful to our parents and elders for their love,
//             guidance, and blessings as we begin this new chapter.
//           </p>

//           <p
//             lang="or"
//             className="mt-5 font-odia text-xl tracking-[0.2em] text-[#B8332A]"
//           >
//             ଆମ ପରିବାର
//           </p>
//         </motion.div>

//         {/* Parents Cards */}
//         <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-8">
//           {families.map((family, index) => (
//             <motion.div
//               key={family.title}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.7, delay: index * 0.15 }}
//               className="relative overflow-hidden rounded-3xl border border-[#DFC89B] bg-gradient-to-b from-[#FFFDF8] via-[#FAF4E8] to-[#F2E6D0] p-6 text-center shadow-[0_18px_40px_-18px_rgba(42,29,27,0.22)] sm:p-9"
//             >
//               <div className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#C6973F]/40" />

//               <div className="relative z-10 mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8] shadow-sm">
//                 <Crown size={20} className="text-[#7D1D2C]" />
//               </div>

//               <p className="relative z-10 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B8332A]">
//                 {family.subtitle}
//               </p>

//               <h3 className="relative z-10 mt-2 font-serif text-2xl font-semibold tracking-wide text-[#7D1D2C] sm:text-3xl">
//                 {family.title}
//               </h3>

//               <div className="relative z-10 mx-auto my-5 h-px w-24 bg-gradient-to-r from-transparent via-[#C6973F] to-transparent" />

//               <p className="relative z-10 font-serif text-lg font-medium leading-relaxed text-[#2A1D1B] sm:text-xl">
//                 {family.parents}
//               </p>
//             </motion.div>
//           ))}
//         </div>

//         {/* Invitation Message Card */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="relative mx-auto mt-10 max-w-4xl overflow-hidden rounded-3xl border border-[#DFC89B] bg-gradient-to-b from-[#FFFDF8] via-[#FAF4E8] to-[#F2E6D0] p-7 text-center shadow-[0_20px_46px_-18px_rgba(42,29,27,0.22)] sm:p-12"
//         >
//           <div className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#C6973F]/45" />

//           <div className="relative z-10 mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#C6973F] bg-[#F2E6D0]">
//             <Flower2 size={21} className="text-[#7D1D2C]" />
//           </div>

//           <p className="relative z-10 mx-auto max-w-2xl font-serif text-lg leading-relaxed tracking-wide text-[#2A1D1B] sm:text-2xl">
//             {message}
//           </p>

//           {messageOdia && (
//             <p
//               lang="or"
//               className="relative z-10 mx-auto mt-6 max-w-2xl font-odia text-base leading-loose text-[#7D1D2C] sm:text-xl"
//             >
//               {messageOdia}
//             </p>
//           )}

//           <p className="mx-auto max-w-2xl text-md font-normal leading-relaxed text-[#51465B] sm:text-base">
//               {children}
//             </p>


//           <div className="relative z-10 mt-8 flex items-center justify-center gap-3 text-[#C6973F]">
//             <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C6973F]" />
//             <Heart size={17} className="fill-[#B8332A]/70 text-[#7D1D2C]" />
//             <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C6973F]" />
//           </div>
//         </motion.div>

//         {/* Commented-out children card preserved untouched */}
//         {/* {children && (
//           <motion.div
//             initial={{ opacity: 0, y: 25 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//             className="mx-auto mt-10 max-w-2xl rounded-3xl border border-[#E6D9EA] bg-white/80 px-6 py-8 text-center shadow-sm"
//           >
//             <Sparkles size={20} className="mx-auto mb-3 text-[#70558F]" />
//             <p className="text-sm text-[#51465B]">{children}</p>
//           </motion.div>
//         )} */}
//       </div>
//     </section>
//   );
// };

// export default FamilySection;












import { motion } from "motion/react";
import {
  Heart,
  Users,
  Sparkles,
  Crown,
  Flower2,
} from "lucide-react";
import { weddingData } from "../config/weddingData";

const GoldDivider = () => (
  <div className="flex items-center justify-center gap-3">
    <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />
    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C6973F] bg-[#F2E6D0]">
      <Users size={15} className="text-[#7D1D2C]" />
    </span>
    <span className="h-px w-12 bg-gradient-to-l from-transparent via-[#DFC89B] to-[#C6973F]" />
  </div>
);

const CornerFloralSprigs = () => (
  <>
    <svg
      viewBox="0 0 170 170"
      className="pointer-events-none absolute -top-2 -left-2 h-28 w-28 opacity-80 sm:h-36 sm:w-36"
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
      className="pointer-events-none absolute -bottom-2 -right-2 h-28 w-28 -scale-x-100 -scale-y-100 opacity-80 sm:h-36 sm:w-36"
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

const FamilySection = () => {
  const {
    groomParents,
    brideParents,
    message,
    messageOdia,
    children,
  } = weddingData.family;

  const families = [
    {
      title: "Groom's Family",
      subtitle: "Paternal Blessings",
      parents: groomParents,
    },
    {
      title: "Bride's Family",
      subtitle: "Maternal Blessings",
      parents: brideParents,
    },
  ];

  return (
    <section
      id="family"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF4E8] via-[#FFFDF8] to-[#F2E6D0] px-4 py-14 sm:px-6 sm:py-20"
    >
      {/* Patachitra Ivory & Parchment Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-28 top-16 h-80 w-80 rounded-full bg-[#C6973F]/14 blur-[110px]" />
        <div className="absolute -right-28 bottom-16 h-80 w-80 rounded-full bg-[#B8332A]/10 blur-[110px]" />

        <div
          className="absolute inset-0 opacity-[0.13]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #C6973F 1.25px, transparent 1.25px)",
            backgroundSize: "30px 30px",
          }}
        />

        <div className="absolute inset-3 rounded-3xl border border-[#DFC89B] sm:inset-7" />
        <div className="absolute inset-5 rounded-2xl border border-[#7D1D2C]/25 sm:inset-10" />

        <CornerFloralSprigs />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <GoldDivider />

          <p className="mb-3 mt-6 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#1D4E4E]">
            With Love &amp; Blessings
          </p>

          <h2 className="font-serif text-3xl font-semibold tracking-wide text-[#7D1D2C] sm:text-5xl">
            Our Families
          </h2>

          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#C6973F] to-transparent" />

          <p className="mx-auto mt-5 max-w-xl text-xs font-normal leading-relaxed text-[#2A1D1B] sm:text-base">
            Grateful to our parents and elders for their love,
            guidance, and blessings as we begin this new chapter.
          </p>

          <p
            lang="or"
            className="mt-5 font-odia text-xl tracking-[0.2em] text-[#B8332A]"
          >
            ଆମ ପରିବାର
          </p>
        </motion.div>

        {/* Parents Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-8">
          {families.map((family, index) => (
            <motion.div
              key={family.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="relative overflow-hidden rounded-3xl border border-[#DFC89B] bg-gradient-to-b from-[#FFFDF8] via-[#FAF4E8] to-[#F2E6D0] p-6 text-center shadow-[0_18px_40px_-18px_rgba(42,29,27,0.22)] sm:p-9"
            >
              <div className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#C6973F]/40" />

              <div className="relative z-10 mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8] shadow-sm">
                <Crown size={20} className="text-[#7D1D2C]" />
              </div>

              <p className="relative z-10 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B8332A]">
                {family.subtitle}
              </p>

              <h3 className="relative z-10 mt-2 font-serif text-2xl font-semibold tracking-wide text-[#7D1D2C] sm:text-3xl">
                {family.title}
              </h3>

              <div className="relative z-10 mx-auto my-5 h-px w-24 bg-gradient-to-r from-transparent via-[#C6973F] to-transparent" />

              <p className="relative z-10 font-serif text-lg font-medium leading-relaxed text-[#2A1D1B] sm:text-xl">
                {family.parents}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Invitation Message Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto mt-10 max-w-4xl overflow-hidden rounded-3xl border border-[#DFC89B] bg-gradient-to-b from-[#FFFDF8] via-[#FAF4E8] to-[#F2E6D0] p-7 text-center shadow-[0_20px_46px_-18px_rgba(42,29,27,0.22)] sm:p-12"
        >
          <div className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#C6973F]/45" />

          <div className="relative z-10 mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#C6973F] bg-[#F2E6D0]">
            <Flower2 size={21} className="text-[#7D1D2C]" />
          </div>

          <p className="relative z-10 mx-auto max-w-2xl font-serif text-lg leading-relaxed tracking-wide text-[#2A1D1B] sm:text-2xl">
            {message}
          </p>

          {messageOdia && (
            <p
              lang="or"
              className="relative z-10 mx-auto mt-6 max-w-2xl font-odia text-base leading-loose text-[#7D1D2C] sm:text-xl"
            >
              {messageOdia}
            </p>
          )}

          <p className="mx-auto max-w-2xl text-md font-normal leading-relaxed text-[#51465B] sm:text-base">
              {children}
            </p>


          <div className="relative z-10 mt-8 flex items-center justify-center gap-3 text-[#C6973F]">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C6973F]" />
            <Heart size={17} className="fill-[#B8332A]/70 text-[#7D1D2C]" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C6973F]" />
          </div>
        </motion.div>

        {/* Commented-out children card preserved untouched */}
        {/* {children && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mx-auto mt-10 max-w-2xl rounded-3xl border border-[#E6D9EA] bg-white/80 px-6 py-8 text-center shadow-sm"
          >
            <Sparkles size={20} className="mx-auto mb-3 text-[#70558F]" />
            <p className="text-sm text-[#51465B]">{children}</p>
          </motion.div>
        )} */}
      </div>
    </section>
  );
};

export default FamilySection;