// import { motion } from "motion/react";
// import {
//   CalendarDays,
//   Clock,
//   MapPin,
//   ArrowUpRight,
//   Flower2,
//   Heart,
//   Sparkles,
//   Crown,
//   Sun,
//   Leaf,
//   Music,
//   Gem,
//   Wine,
// } from "lucide-react";
// import { weddingData } from "../config/weddingData";

// const eventIconMap = {
//   haldi: Sun,
//   mehendi: Leaf,
//   sangeet: Music,
//   wedding: Gem,
//   reception: Wine,
// };

// const GoldDivider = () => (
//   <div className="flex items-center justify-center gap-3">
//     <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />
//     <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C6973F] bg-[#F2E6D0]">
//       <Flower2 size={15} className="text-[#7D1D2C]" />
//     </span>
//     <span className="h-px w-12 bg-gradient-to-l from-transparent via-[#DFC89B] to-[#C6973F]" />
//   </div>
// );

// const CornerFloralAccent = () => (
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

// const EventsSection = () => {
//   const events = weddingData.events || [];

//   return (
//     <section
//       id="events"
//       className="relative overflow-hidden border-y border-[#DFC89B] bg-gradient-to-b from-[#F2E6D0] via-[#FAF4E8] to-[#FFFDF8] px-4 py-14 sm:px-6 sm:py-20"
//     >
//       {/* Patachitra Ivory & Parchment Backdrop */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#C6973F]/14 blur-[110px]" />
//         <div className="absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-[#B8332A]/10 blur-[110px]" />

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

//         <CornerFloralAccent />
//       </div>

//       <div className="relative z-10 mx-auto max-w-4xl">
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
//             Save the Dates
//           </p>

//           <h2 className="font-serif text-3xl font-semibold tracking-wide text-[#7D1D2C] sm:text-5xl">
//             Wedding Celebrations
//           </h2>

//           <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#C6973F] to-transparent" />

//           <p className="mx-auto mt-5 max-w-md sm:max-w-xl text-xs font-normal leading-relaxed text-[#2A1D1B] sm:text-base">
//             From joyful celebrations to the sacred wedding rituals,
//             we would love to have you with us at every special moment.
//           </p>

//           <p
//             lang="or"
//             className="mt-5 font-odia text-xl tracking-[0.2em] text-[#B8332A]"
//           >
//             ଶୁଭ ମୁହୂର୍ତ୍ତ
//           </p>
//         </motion.div>

//         {/* Events Timeline */}
//         <div className="relative">
//           {/* Temple Gold & Crimson Vertical Timeline Spine */}
//           <div className="absolute bottom-8 left-[19px] top-8 w-px bg-gradient-to-b from-[#C6973F] via-[#7D1D2C]/65 to-transparent sm:left-6" />

//           <div className="space-y-9">
//             {events.map((event, index) => {
//               const EventIcon = eventIconMap[event.id] || Sparkles;

//               return (
//                 <motion.div
//                   key={event.id}
//                   initial={{ opacity: 0, y: 30 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{
//                     duration: 0.7,
//                     delay: index * 0.1,
//                   }}
//                   className="relative flex gap-4 sm:gap-7"
//                 >
//                   {/* Timeline Marker */}
//                   <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8] text-[#7D1D2C] shadow-[0_8px_20px_-6px_rgba(42,29,27,0.22),inset_0_0_0_3px_#F2E6D0] sm:h-12 sm:w-12">
//                     <EventIcon size={19} strokeWidth={1.6} />
//                   </div>

//                   {/* Invitation Event Card */}
//                   <div className="relative min-w-0 flex-1 overflow-hidden rounded-2xl border border-[#DFC89B] bg-gradient-to-br from-[#FFFDF8] via-[#FAF4E8] to-[#F2E6D0] p-5 shadow-[0_16px_38px_-16px_rgba(42,29,27,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#7D1D2C] hover:shadow-[0_20px_44px_-16px_rgba(42,29,27,0.26)] sm:p-7">
//                     <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#C6973F]/35" />

//                     <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#C6973F]/15 blur-2xl" />

//                     {/* Event Header */}
//                     <div className="relative z-10 mb-5 flex items-start justify-between gap-3">
//                       <div className="min-w-0">
//                         <p className="mb-2 text-[10px] font-semibold tracking-[0.25em] text-[#B8332A]">
//                           Celebration {String(index + 1).padStart(2, "0")}
//                         </p>

//                         <h3 className="font-serif text-xl font-semibold leading-snug tracking-wide text-[#7D1D2C] sm:text-2xl">
//                           {event.name}
//                         </h3>

//                         {event.nameOdia && (
//                           <p
//                             lang="or"
//                             className="mt-1.5 font-odia text-sm text-[#1D4E4E] font-medium"
//                           >
//                             {event.nameOdia}
//                           </p>
//                         )}
//                       </div>

//                       <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C6973F] bg-[#F2E6D0]">
//                         <Sparkles size={16} className="text-[#7D1D2C]" />
//                       </div>
//                     </div>

//                     <div className="relative z-10 mb-5">
//                       <GoldDivider />
//                     </div>

//                     {/* Date and Time */}
//                     <div className="relative z-10 mb-5 grid grid-cols-1 gap-3 rounded-xl border border-[#DFC89B] bg-[#FFFDF8]/90 p-4 sm:grid-cols-2">
//                       <div className="flex items-center gap-3">
//                         <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#C6973F] bg-[#F2E6D0]">
//                           <CalendarDays size={14} className="text-[#7D1D2C]" />
//                         </div>

//                         <div className="min-w-0">
//                           <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B8332A]">
//                             Date
//                           </p>
//                           <p className="mt-0.5 text-xs font-medium text-[#2A1D1B]">
//                             {event.date}
//                           </p>
//                         </div>
//                       </div>

//                       <div className="flex items-center gap-3">
//                         <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#C6973F] bg-[#F2E6D0]">
//                           <Clock size={14} className="text-[#7D1D2C]" />
//                         </div>

//                         <div className="min-w-0">
//                           <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B8332A]">
//                             Time
//                           </p>
//                           <p className="mt-0.5 text-xs font-medium text-[#2A1D1B]">
//                             {event.time}
//                           </p>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Description */}
//                     <p className="relative z-10 mb-5 text-xs font-normal leading-relaxed text-[#2A1D1B]">
//                       {event.description}
//                     </p>

//                     {/* Venue */}
//                     <div className="relative z-10 mb-5 flex items-start gap-3">
//                       <MapPin
//                         size={18}
//                         className="mt-0.5 shrink-0 text-[#B8332A]"
//                       />

//                       <div className="min-w-0">
//                         <p className="text-sm font-semibold tracking-wide text-[#7D1D2C]">
//                           {event.venue}
//                         </p>

//                         <p className="mt-1 break-words text-xs font-normal leading-relaxed text-[#6C5A55]">
//                           {event.address}
//                         </p>
//                       </div>
//                     </div>

//                     {/* Google Maps Button */}
//                     {event.mapLink && (
//                       <a
//                         href={event.mapLink}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="group relative z-10 inline-flex min-h-9 items-center gap-2 rounded-full border border-[#C6973F] bg-gradient-to-b from-[#8E2233] to-[#7D1D2C] px-5 py-2 text-[10px] font-semibold tracking-[0.15em] text-[#FAF4E8] shadow-[0_8px_20px_-8px_rgba(125,29,44,0.38)] transition-all duration-300 hover:scale-[1.03] active:scale-95"
//                       >
//                         <MapPin size={13} className="text-[#F2E6D0]" />
//                         Get Directions
//                         <ArrowUpRight
//                           size={13}
//                           className="text-[#F2E6D0] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
//                         />
//                       </a>
//                     )}
//                   </div>
//                 </motion.div>
//               );
//             })}

//             {events.length === 0 && (
//               <p className="py-8 text-center text-sm text-[#6C5A55]">
//                 Wedding celebrations will be announced soon.
//               </p>
//             )}
//           </div>
//         </div>

//         {/* Bottom Message */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="mt-16 text-center"
//         >
//           <div className="mb-5 flex items-center justify-center gap-3">
//             <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C6973F]" />
//             <Crown size={20} className="text-[#7D1D2C]" />
//             <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C6973F]" />
//           </div>

//           <Heart
//             size={22}
//             className="mx-auto mb-4 fill-[#B8332A]/65 text-[#7D1D2C]"
//           />

//           <p className="font-serif text-md tracking-wide text-[#7D1D2C] sm:text-xl">
//             Your presence will make our celebrations more special.
//           </p>

//           <p className="mt-2.5 text-xs font-normal text-[#6C5A55]">
//             We look forward to celebrating with you!
//           </p>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default EventsSection;








import { motion } from "motion/react";
import {
  CalendarDays,
  Clock,
  MapPin,
  ArrowUpRight,
  Flower2,
  Heart,
  Sparkles,
  Crown,
  Sun,
  Leaf,
  Music,
  Gem,
  Wine,
} from "lucide-react";
import { weddingData } from "../config/weddingData";

const eventIconMap = {
  haldi: Sun,
  mehendi: Leaf,
  sangeet: Music,
  wedding: Gem,
  reception: Wine,
};

const GoldDivider = () => (
  <div className="flex items-center justify-center gap-3">
    <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />
    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C6973F] bg-[#F2E6D0]">
      <Flower2 size={15} className="text-[#7D1D2C]" />
    </span>
    <span className="h-px w-12 bg-gradient-to-l from-transparent via-[#DFC89B] to-[#C6973F]" />
  </div>
);

const CornerFloralAccent = () => (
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

const EventsSection = () => {
  const events = weddingData.events || [];

  return (
    <section
      id="events"
      className="relative overflow-hidden border-y border-[#DFC89B] bg-gradient-to-b from-[#F2E6D0] via-[#FAF4E8] to-[#FFFDF8] px-4 py-14 sm:px-6 sm:py-20"
    >
      {/* Patachitra Ivory & Parchment Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#C6973F]/14 blur-[110px]" />
        <div className="absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-[#B8332A]/10 blur-[110px]" />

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

        <CornerFloralAccent />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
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
            Save the Dates
          </p>

          <h2 className="font-serif text-3xl font-semibold tracking-wide text-[#7D1D2C] sm:text-5xl">
            Wedding Celebrations
          </h2>

          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#C6973F] to-transparent" />

          <p className="mx-auto mt-5 max-w-md sm:max-w-xl text-xs font-normal leading-relaxed text-[#2A1D1B] sm:text-base">
            From joyful celebrations to the sacred wedding rituals,
            we would love to have you with us at every special moment.
          </p>

          <p
            lang="or"
            className="mt-5 font-odia text-xl tracking-[0.2em] text-[#B8332A]"
          >
            ଶୁଭ ମୁହୂର୍ତ୍ତ
          </p>
        </motion.div>

        {/* Events Timeline */}
        <div className="relative">
          {/* Temple Gold & Crimson Vertical Timeline Spine */}
          <div className="absolute bottom-8 left-[19px] top-8 w-px bg-gradient-to-b from-[#C6973F] via-[#7D1D2C]/65 to-transparent sm:left-6" />

          <div className="space-y-9">
            {events.map((event, index) => {
              const EventIcon = eventIconMap[event.id] || Sparkles;

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.1,
                  }}
                  className="relative flex gap-4 sm:gap-7"
                >
                  {/* Timeline Marker */}
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8] text-[#7D1D2C] shadow-[0_8px_20px_-6px_rgba(42,29,27,0.22),inset_0_0_0_3px_#F2E6D0] sm:h-12 sm:w-12">
                    <EventIcon size={19} strokeWidth={1.6} />
                  </div>

                  {/* Invitation Event Card */}
                  <div className="relative min-w-0 flex-1 overflow-hidden rounded-2xl border border-[#DFC89B] bg-gradient-to-br from-[#FFFDF8] via-[#FAF4E8] to-[#F2E6D0] p-5 shadow-[0_16px_38px_-16px_rgba(42,29,27,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#7D1D2C] hover:shadow-[0_20px_44px_-16px_rgba(42,29,27,0.26)] sm:p-7">
                    <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#C6973F]/35" />

                    <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#C6973F]/15 blur-2xl" />

                    {/* Event Header */}
                    <div className="relative z-10 mb-5 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="mb-2 text-[10px] font-semibold tracking-[0.25em] text-[#B8332A]">
                          Celebration {String(index + 1).padStart(2, "0")}
                        </p>

                        <h3 className="font-serif text-xl font-semibold leading-snug tracking-wide text-[#7D1D2C] sm:text-2xl">
                          {event.name}
                        </h3>

                        {event.nameOdia && (
                          <p
                            lang="or"
                            className="mt-1.5 font-odia text-sm text-[#1D4E4E] font-medium"
                          >
                            {event.nameOdia}
                          </p>
                        )}
                      </div>

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C6973F] bg-[#F2E6D0]">
                        <Sparkles size={16} className="text-[#7D1D2C]" />
                      </div>
                    </div>

                    <div className="relative z-10 mb-5">
                      <GoldDivider />
                    </div>

                    {/* Date and Time */}
                    <div className="relative z-10 mb-5 grid grid-cols-1 gap-3 rounded-xl border border-[#DFC89B] bg-[#FFFDF8]/90 p-4 sm:grid-cols-2">
                      <div className="flex items-center gap-3">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#C6973F] bg-[#F2E6D0]">
                          <CalendarDays size={14} className="text-[#7D1D2C]" />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B8332A]">
                            Date
                          </p>
                          <p className="mt-0.5 text-xs font-medium text-[#2A1D1B]">
                            {event.date}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#C6973F] bg-[#F2E6D0]">
                          <Clock size={14} className="text-[#7D1D2C]" />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B8332A]">
                            Time
                          </p>
                          <p className="mt-0.5 text-xs font-medium text-[#2A1D1B]">
                            {event.time}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="relative z-10 mb-5 text-xs font-normal leading-relaxed text-[#2A1D1B]">
                      {event.description}
                    </p>

                    {/* Venue */}
                    <div className="relative z-10 mb-5 flex items-start gap-3">
                      <MapPin
                        size={18}
                        className="mt-0.5 shrink-0 text-[#B8332A]"
                      />

                      <div className="min-w-0">
                        <p className="text-sm font-semibold tracking-wide text-[#7D1D2C]">
                          {event.venue}
                        </p>

                        <p className="mt-1 break-words text-xs font-normal leading-relaxed text-[#6C5A55]">
                          {event.address}
                        </p>
                      </div>
                    </div>

                    {/* Google Maps Button */}
                    {event.mapLink && (
                      <a
                        href={event.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative z-10 inline-flex min-h-9 items-center gap-2 rounded-full border border-[#C6973F] bg-gradient-to-b from-[#8E2233] to-[#7D1D2C] px-5 py-2 text-[10px] font-semibold tracking-[0.15em] text-[#FAF4E8] shadow-[0_8px_20px_-8px_rgba(125,29,44,0.38)] transition-all duration-300 hover:scale-[1.03] active:scale-95"
                      >
                        <MapPin size={13} className="text-[#F2E6D0]" />
                        Get Directions
                        <ArrowUpRight
                          size={13}
                          className="text-[#F2E6D0] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}

            {events.length === 0 && (
              <p className="py-8 text-center text-sm text-[#6C5A55]">
                Wedding celebrations will be announced soon.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C6973F]" />
            <Crown size={20} className="text-[#7D1D2C]" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C6973F]" />
          </div>

          <Heart
            size={22}
            className="mx-auto mb-4 fill-[#B8332A]/65 text-[#7D1D2C]"
          />

          <p className="font-serif text-md tracking-wide text-[#7D1D2C] sm:text-xl">
            Your presence will make our celebrations more special.
          </p>

          <p className="mt-2.5 text-xs font-normal text-[#6C5A55]">
            We look forward to celebrating with you!
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default EventsSection;