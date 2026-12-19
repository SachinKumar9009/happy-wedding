// import { motion } from "motion/react";
// import {
//   MapPin,
//   ArrowUpRight,
//   Compass,
//   Car,
//   Sparkles,
//   Shirt,
//   Crown,
// } from "lucide-react";
// import { weddingData } from "../config/weddingData";

// const GoldDivider = () => (
//   <div className="flex items-center justify-center gap-3">
//     <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />
//     <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C6973F] bg-[#F2E6D0]">
//       <Compass size={15} className="text-[#7D1D2C]" />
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

// const VenueSection = () => {
//   const { venue } = weddingData;

//   return (
//     <section
//       id="venue"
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
//             Location
//           </p>

//           <h2 className="font-serif text-3xl font-semibold tracking-wide text-[#7D1D2C] sm:text-5xl">
//             Wedding Venue
//           </h2>

//           <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#C6973F] to-transparent" />

//           <p className="mx-auto mt-5 max-w-xl text-xs font-normal leading-relaxed text-[#2A1D1B] sm:text-base">
//             Join us at this special location to celebrate
//             love, joy, and togetherness.
//           </p>

//           <p
//             lang="or"
//             className="mt-5 font-odia text-xl tracking-[0.2em] text-[#B8332A]"
//           >
//             ଉତ୍ସବ ସ୍ଥଳ
//           </p>
//         </motion.div>

//         {/* Venue Showcase Card */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="relative overflow-hidden rounded-3xl border border-[#DFC89B] bg-gradient-to-b from-[#FFFDF8] via-[#FAF4E8] to-[#F2E6D0] p-4 shadow-[0_22px_50px_-20px_rgba(42,29,27,0.24)] sm:p-8"
//         >
//           <div className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#C6973F]/45" />

//           {/* Venue Image */}
//           <div className="relative z-10 overflow-hidden rounded-2xl border border-[#C6973F] bg-[#F2E6D0]">
//             <img
//               src={venue.image || "/images/venue.jpg"}
//               alt={venue.name}
//               loading="lazy"
//               className="h-64 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-80 md:h-96"
//             />

//             <div className="absolute inset-0 bg-gradient-to-t from-[#2A1D1B]/65 via-[#2A1D1B]/15 to-transparent" />

//             <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
//               <div className="inline-flex items-center gap-2 rounded-full border border-[#C6973F] bg-[#FFFDF8]/95 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#7D1D2C] shadow-sm backdrop-blur-sm">
//                 <Crown size={14} className="text-[#B8332A]" />
//                 <span>Celebration Venue</span>
//               </div>
//             </div>
//           </div>

//           {/* Venue Details */}
//           <div className="relative z-10 mt-8 text-center sm:px-6">
//             <h3 className="font-serif text-2xl font-semibold tracking-wide text-[#7D1D2C] sm:text-4xl">
//               {venue.name}
//             </h3>

//             <div className="mt-5 flex items-start justify-center gap-2.5 text-[#2A1D1B]">
//               <MapPin size={19} className="mt-1 shrink-0 text-[#B8332A]" />
//               <p className="max-w-xl break-words text-sm font-normal leading-relaxed sm:text-base">
//                 {venue.address}
//               </p>
//             </div>

//             {/* Guest Notes */}
//             <div className="mx-auto mt-8 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
//               <div className="rounded-2xl border border-[#DFC89B] bg-[#FFFDF8]/90 p-5 text-left shadow-sm">
//                 <div className="mb-2 flex items-center gap-2 text-[#7D1D2C]">
//                   <Car size={17} className="text-[#1D4E4E]" />
//                   <h4 className="text-xs font-semibold uppercase tracking-[0.2em]">
//                     Arrival &amp; Parking
//                   </h4>
//                 </div>
//                 <p className="text-xs font-normal leading-relaxed text-[#6C5A55]">
//                   {venue.parking || "Parking available at the venue."}
//                 </p>
//               </div>

//               <div className="rounded-2xl border border-[#DFC89B] bg-[#FFFDF8]/90 p-5 text-left shadow-sm">
//                 <div className="mb-2 flex items-center gap-2 text-[#7D1D2C]">
//                   <Shirt size={17} className="text-[#B8332A]" />
//                   <h4 className="text-xs font-semibold uppercase tracking-[0.2em]">
//                     Dress Code
//                   </h4>
//                 </div>
//                 <p className="text-xs font-normal leading-relaxed text-[#6C5A55]">
//                   {venue.dressCode || "Traditional / formal attire preferred."}
//                 </p>
//               </div>
//             </div>

//             {/* Notes Fallback */}
//             {venue.notes && (
//               <p className="mx-auto mt-6 max-w-xl text-xs font-normal italic text-[#6C5A55]">
//                 {venue.notes}
//               </p>
//             )}

//             {/* Google Maps Button */}
//             {venue.mapLink && (
//               <div className="mt-8">
//                 <a
//                   href={venue.mapLink}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="group inline-flex min-h-9 items-center gap-2.5 rounded-full border border-[#C6973F] bg-gradient-to-b from-[#8E2233] to-[#7D1D2C] px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF4E8] shadow-[0_10px_24px_-8px_rgba(125,29,44,0.42)] transition-all duration-300 hover:scale-[1.03] active:scale-95"
//                 >
//                   <MapPin size={14} className="text-[#F2E6D0]" />
//                   Get Directions
//                   <ArrowUpRight
//                     size={14}
//                     className="text-[#F2E6D0] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
//                   />
//                 </a>
//               </div>
//             )}

//             <div className="mt-8 flex justify-center text-[#1D4E4E]">
//               <Sparkles size={18} />
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default VenueSection;









import { motion } from "motion/react";
import {
  MapPin,
  ArrowUpRight,
  Compass,
  Car,
  Sparkles,
  Shirt,
  Crown,
} from "lucide-react";
import { weddingData } from "../config/weddingData";

const GoldDivider = () => (
  <div className="flex items-center justify-center gap-3">
    <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />
    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C6973F] bg-[#F2E6D0]">
      <Compass size={15} className="text-[#7D1D2C]" />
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

const VenueSection = () => {
  const { venue } = weddingData;

  return (
    <section
      id="venue"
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
            Location
          </p>

          <h2 className="font-serif text-3xl font-semibold tracking-wide text-[#7D1D2C] sm:text-5xl">
            Wedding Venue
          </h2>

          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#C6973F] to-transparent" />

          <p className="mx-auto mt-5 max-w-xl text-xs font-normal leading-relaxed text-[#2A1D1B] sm:text-base">
            Join us at this special location to celebrate
            love, joy, and togetherness.
          </p>

          <p
            lang="or"
            className="mt-5 font-odia text-xl tracking-[0.2em] text-[#B8332A]"
          >
            ଉତ୍ସବ ସ୍ଥଳ
          </p>
        </motion.div>

        {/* Venue Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-3xl border border-[#DFC89B] bg-gradient-to-b from-[#FFFDF8] via-[#FAF4E8] to-[#F2E6D0] p-4 shadow-[0_22px_50px_-20px_rgba(42,29,27,0.24)] sm:p-8"
        >
          <div className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#C6973F]/45" />

          {/* Venue Image */}
          <div className="relative z-10 overflow-hidden rounded-2xl border border-[#C6973F] bg-[#F2E6D0]">
            <img
              src={venue.image || "/images/venue.jpg"}
              alt={venue.name}
              loading="lazy"
              className="h-64 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-80 md:h-96"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#2A1D1B]/65 via-[#2A1D1B]/15 to-transparent" />

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C6973F] bg-[#FFFDF8]/95 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#7D1D2C] shadow-sm backdrop-blur-sm">
                <Crown size={14} className="text-[#B8332A]" />
                <span>Celebration Venue</span>
              </div>
            </div>
          </div>

          {/* Venue Details */}
          <div className="relative z-10 mt-8 text-center sm:px-6">
            <h3 className="font-serif text-2xl font-semibold tracking-wide text-[#7D1D2C] sm:text-4xl">
              {venue.name}
            </h3>

            <div className="mt-5 flex items-start justify-center gap-2.5 text-[#2A1D1B]">
              <MapPin size={19} className="mt-1 shrink-0 text-[#B8332A]" />
              <p className="max-w-xl break-words text-sm font-normal leading-relaxed sm:text-base">
                {venue.address}
              </p>
            </div>

            {/* Guest Notes */}
            <div className="mx-auto mt-8 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#DFC89B] bg-[#FFFDF8]/90 p-5 text-left shadow-sm">
                <div className="mb-2 flex items-center gap-2 text-[#7D1D2C]">
                  <Car size={17} className="text-[#1D4E4E]" />
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em]">
                    Arrival &amp; Parking
                  </h4>
                </div>
                <p className="text-xs font-normal leading-relaxed text-[#6C5A55]">
                  {venue.parking || "Parking available at the venue."}
                </p>
              </div>

              <div className="rounded-2xl border border-[#DFC89B] bg-[#FFFDF8]/90 p-5 text-left shadow-sm">
                <div className="mb-2 flex items-center gap-2 text-[#7D1D2C]">
                  <Shirt size={17} className="text-[#B8332A]" />
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em]">
                    Dress Code
                  </h4>
                </div>
                <p className="text-xs font-normal leading-relaxed text-[#6C5A55]">
                  {venue.dressCode || "Traditional / formal attire preferred."}
                </p>
              </div>
            </div>

            {/* Notes Fallback */}
            {venue.notes && (
              <p className="mx-auto mt-6 max-w-xl text-xs font-normal italic text-[#6C5A55]">
                {venue.notes}
              </p>
            )}

            {/* Google Maps Button */}
            {venue.mapLink && (
              <div className="mt-8">
                <a
                  href={venue.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-9 items-center gap-2.5 rounded-full border border-[#C6973F] bg-gradient-to-b from-[#8E2233] to-[#7D1D2C] px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF4E8] shadow-[0_10px_24px_-8px_rgba(125,29,44,0.42)] transition-all duration-300 hover:scale-[1.03] active:scale-95"
                >
                  <MapPin size={14} className="text-[#F2E6D0]" />
                  Get Directions
                  <ArrowUpRight
                    size={14}
                    className="text-[#F2E6D0] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            )}

            <div className="mt-8 flex justify-center text-[#1D4E4E]">
              <Sparkles size={18} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VenueSection;