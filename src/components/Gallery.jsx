// import { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "motion/react";
// import {
//   Camera,
//   X,
//   ChevronLeft,
//   ChevronRight,
//   Sparkles,
//   Crown,
//   Flower2,
// } from "lucide-react";
// import { weddingData } from "../config/weddingData";

// const GoldDivider = () => (
//   <div className="flex items-center justify-center gap-3">
//     <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />
//     <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C6973F] bg-[#F2E6D0]">
//       <Flower2 size={15} className="text-[#7D1D2C]" />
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

// const Gallery = () => {
//   const photos = weddingData.gallery || [];

//   const [selectedIndex, setSelectedIndex] = useState(null);
//   const [touchStartX, setTouchStartX] = useState(null);

//   const selectedPhoto =
//     selectedIndex !== null ? photos[selectedIndex] : null;

//   const showPrev = () => {
//     setSelectedIndex((prev) =>
//       prev === null ? null : (prev - 1 + photos.length) % photos.length
//     );
//   };

//   const showNext = () => {
//     setSelectedIndex((prev) =>
//       prev === null ? null : (prev + 1) % photos.length
//     );
//   };

//   const closeLightbox = () => {
//     setSelectedIndex(null);
//   };

//   // Keyboard Navigation
//   useEffect(() => {
//     if (selectedIndex === null) return;

//     const handleKeyDown = (event) => {
//       if (event.key === "Escape") closeLightbox();
//       if (event.key === "ArrowLeft") showPrev();
//       if (event.key === "ArrowRight") showNext();
//     };

//     const previousOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";
//     window.addEventListener("keydown", handleKeyDown);

//     return () => {
//       document.body.style.overflow = previousOverflow;
//       window.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [selectedIndex, photos.length]);

//   // Mobile Swipe Navigation
//   const handleTouchStart = (event) => {
//     setTouchStartX(event.touches[0].clientX);
//   };

//   const handleTouchEnd = (event) => {
//     if (touchStartX === null) return;

//     const touchEndX = event.changedTouches[0].clientX;
//     const deltaX = touchStartX - touchEndX;

//     if (Math.abs(deltaX) > 50) {
//       if (deltaX > 0) {
//         showNext();
//       } else {
//         showPrev();
//       }
//     }

//     setTouchStartX(null);
//   };

//   return (
//     <section
//       id="gallery"
//       className="relative overflow-hidden border-y border-[#DFC89B] bg-gradient-to-b from-[#F2E6D0] via-[#FAF4E8] to-[#FFFDF8] px-4 py-14 sm:px-6 sm:py-20"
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

//       <div className="relative z-10 mx-auto max-w-6xl">
//         {/* Section Heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="mb-10 text-center"
//         >
//           <GoldDivider />

//           <p className="mb-3 mt-6 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#1D4E4E]">
//             Moments Together
//           </p>

//           <h2 className="font-serif text-3xl font-semibold tracking-wide text-[#7D1D2C] sm:text-5xl">
//             Photo Gallery
//           </h2>

//           <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#C6973F] to-transparent" />

//           <p className="mx-auto mt-5 max-w-xl text-xs font-normal leading-relaxed text-[#2A1D1B] sm:text-base">
//             A glimpse into our favorite memories, smiles,
//             and celebrations.
//           </p>

//           <p
//             lang="or"
//             className="mt-5 font-odia text-xl tracking-[0.2em] text-[#B8332A]"
//           >
//             ସ୍ମୃତିର କିଛି ମୁହୂର୍ତ୍ତ
//           </p>
//         </motion.div>

//         {/* Photo Count Pill */}
//         {/* {photos.length > 0 && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             viewport={{ once: true }}
//             className="mb-9 flex items-center justify-center gap-3"
//           >
//             <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C6973F]" />

//             <div className="flex items-center gap-2 rounded-full border border-[#C6973F]/70 bg-[#FFFDF8] px-5 py-2 shadow-[0_8px_20px_-10px_rgba(42,29,27,0.18)]">
//               <Camera size={16} className="text-[#7D1D2C]" />
//               <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#7D1D2C]">
//                 {photos.length} Beautiful Memories
//               </span>
//             </div>

//             <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C6973F]" />
//           </motion.div>
//         )} */}

//         {/* Patachitra Ivory & Gold Photo Gallery Grid */}
//         {photos.length > 0 ? (
//           <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
//             {photos.map((photo, index) => (
//               <motion.button
//                 key={photo.id || index}
//                 type="button"
//                 initial={{ opacity: 0, y: 25 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{
//                   duration: 0.6,
//                   delay: (index % 3) * 0.1,
//                 }}
//                 onClick={() => setSelectedIndex(index)}
//                 aria-label={`View photo ${index + 1}: ${
//                   photo.alt || photo.caption || "Wedding memory"
//                 }`}
//                 className={`group relative overflow-hidden rounded-2xl border border-[#DFC89B] bg-gradient-to-b from-[#FFFDF8] via-[#FAF4E8] to-[#F2E6D0] p-1.5 text-left shadow-[0_14px_32px_-14px_rgba(42,29,27,0.18)] transition-all duration-500 hover:-translate-y-1 hover:border-[#C6973F] hover:shadow-[0_20px_42px_-14px_rgba(42,29,27,0.24)] ${
//                   index === 0 || index === 5
//                     ? "row-span-2 aspect-[3/4]"
//                     : "aspect-square"
//                 }`}
//               >
//                 {/* Inner Photo Frame */}
//                 <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#C6973F]/50 bg-[#F2E6D0]">
//                   <img
//                     src={photo.image}
//                     alt={
//                       photo.alt ||
//                       photo.category ||
//                       `Wedding photo ${index + 1}`
//                     }
//                     loading="lazy"
//                     className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//                   />

//                   {/* Patachitra Gradient Overlay */}
//                   <div className="absolute inset-0 bg-gradient-to-t from-[#2A1D1B]/80 via-[#7D1D2C]/15 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

//                   {/* Top Ornament on Hover */}
//                   <div className="absolute left-3 right-3 top-3 flex items-center justify-between opacity-0 transition-opacity duration-300 group-hover:opacity-100">
//                     <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8]/90 shadow-sm">
//                       <Sparkles size={14} className="text-[#7D1D2C]" />
//                     </span>

//                     <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8]/90 shadow-sm">
//                       <Crown size={13} className="text-[#C6973F]" />
//                     </span>
//                   </div>

//                   {/* Bottom Details */}
//                   <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-2 p-3 sm:p-4">
//                     <div className="min-w-0">
//                       <p className="mb-1 text-[9px] font-medium uppercase tracking-[0.2em] text-[#E9D7A5]">
//                         Memory {String(index + 1).padStart(2, "0")}
//                       </p>

//                       {photo.caption && (
//                         <p className="truncate text-[10px] font-medium uppercase tracking-[0.12em] text-white sm:text-xs">
//                           {photo.caption}
//                         </p>
//                       )}
//                     </div>

//                     <span className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8]/95 text-[#7D1D2C] shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-[#F2E6D0]">
//                       <Camera size={15} />
//                     </span>
//                   </div>
//                 </div>
//               </motion.button>
//             ))}
//           </div>
//         ) : (
//           <div className="rounded-2xl border border-[#DFC89B] bg-[#FFFDF8]/90 px-6 py-14 text-center shadow-sm">
//             <Crown size={24} className="mx-auto mb-3 text-[#7D1D2C]" />
//             <p className="font-serif text-lg text-[#7D1D2C]">
//               Wedding photos will be added here soon.
//             </p>
//           </div>
//         )}

//         {/* Bottom Ornament */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="mt-14 text-center"
//         >
//           <div className="flex items-center justify-center gap-3 text-[#C6973F]">
//             <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C6973F]" />
//             <Sparkles size={17} className="text-[#1D4E4E]" />
//             <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C6973F]" />
//           </div>
//         </motion.div>
//       </div>

//       {/* Lightbox Modal */}
//       <AnimatePresence>
//         {selectedPhoto && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={closeLightbox}
//             onTouchStart={handleTouchStart}
//             onTouchEnd={handleTouchEnd}
//             className="fixed inset-0 z-[100] flex items-center justify-center bg-[#170E10]/90 p-4 backdrop-blur-xl sm:p-6"
//             role="dialog"
//             aria-modal="true"
//             aria-label="Wedding photo viewer"
//           >
//             {/* Close Button */}
//             <button
//               type="button"
//               onClick={closeLightbox}
//               aria-label="Close photo preview"
//               className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8] text-[#7D1D2C] shadow-lg transition-all duration-300 hover:rotate-90 hover:bg-[#F2E6D0] sm:right-7 sm:top-7"
//             >
//               <X size={22} />
//             </button>

//             {/* Previous Button */}
//             {photos.length > 1 && (
//               <button
//                 type="button"
//                 onClick={(event) => {
//                   event.stopPropagation();
//                   showPrev();
//                 }}
//                 aria-label="Previous photo"
//                 className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8] text-[#7D1D2C] shadow-lg transition-all duration-300 hover:bg-[#F2E6D0] sm:left-5 sm:h-12 sm:w-12"
//               >
//                 <ChevronLeft size={24} />
//               </button>
//             )}

//             {/* Selected Image */}
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={selectedIndex}
//                 initial={{ opacity: 0, scale: 0.96, y: 10 }}
//                 animate={{ opacity: 1, scale: 1, y: 0 }}
//                 exit={{ opacity: 0, scale: 0.96, y: -10 }}
//                 transition={{ duration: 0.25 }}
//                 onClick={(event) => event.stopPropagation()}
//                 className="flex max-h-[85vh] max-w-5xl flex-col items-center"
//               >
//                 {/* Ivory & Gold Lightbox Frame */}
//                 <div className="rounded-2xl border border-[#C6973F] bg-gradient-to-b from-[#FFFDF8] via-[#FAF4E8] to-[#F2E6D0] p-2.5 shadow-[0_24px_60px_-15px_rgba(42,29,27,0.45)] sm:p-3.5">
//                   <div className="overflow-hidden rounded-xl border border-[#DFC89B]">
//                     <img
//                       src={selectedPhoto.image}
//                       alt={
//                         selectedPhoto.alt ||
//                         selectedPhoto.category ||
//                         "Wedding memory"
//                       }
//                       className="max-h-[68vh] max-w-full object-contain"
//                     />
//                   </div>
//                 </div>

//                 {/* Image Caption */}
//                 <div className="mt-5 rounded-2xl border border-[#DFC89B] bg-[#FFFDF8]/95 px-6 py-3.5 text-center shadow-md">
//                   <div className="mb-2 flex items-center justify-center gap-2">
//                     <span className="h-px w-7 bg-gradient-to-r from-transparent to-[#C6973F]" />
//                     <Flower2 size={15} className="text-[#7D1D2C]" />
//                     <span className="h-px w-7 bg-gradient-to-l from-transparent to-[#C6973F]" />
//                   </div>

//                   <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7D1D2C]">
//                     {selectedPhoto.caption || "Wedding memory"}
//                   </p>

//                   <p className="mt-1.5 text-[11px] font-normal tracking-widest text-[#6C5A55]">
//                     {String(selectedIndex + 1).padStart(2, "0")} /{" "}
//                     {String(photos.length).padStart(2, "0")}
//                   </p>
//                 </div>
//               </motion.div>
//             </AnimatePresence>

//             {/* Next Button */}
//             {photos.length > 1 && (
//               <button
//                 type="button"
//                 onClick={(event) => {
//                   event.stopPropagation();
//                   showNext();
//                 }}
//                 aria-label="Next photo"
//                 className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8] text-[#7D1D2C] shadow-lg transition-all duration-300 hover:bg-[#F2E6D0] sm:right-5 sm:h-12 sm:w-12"
//               >
//                 <ChevronRight size={24} />
//               </button>
//             )}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// };

// export default Gallery;








import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Crown,
  Flower2,
} from "lucide-react";
import { weddingData } from "../config/weddingData";

const GoldDivider = () => (
  <div className="flex items-center justify-center gap-3">
    <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />
    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C6973F] bg-[#F2E6D0]">
      <Flower2 size={15} className="text-[#7D1D2C]" />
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

const Gallery = () => {
  const photos = weddingData.gallery || [];

  const [selectedIndex, setSelectedIndex] = useState(null);
  const [touchStartX, setTouchStartX] = useState(null);

  const selectedPhoto =
    selectedIndex !== null ? photos[selectedIndex] : null;

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  // Keyboard Navigation
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, photos.length]);

  // Mobile Swipe Navigation
  const handleTouchStart = (event) => {
    setTouchStartX(event.touches[0].clientX);
  };

  const handleTouchEnd = (event) => {
    if (touchStartX === null) return;

    const touchEndX = event.changedTouches[0].clientX;
    const deltaX = touchStartX - touchEndX;

    if (Math.abs(deltaX) > 50) {
      if (deltaX > 0) {
        showNext();
      } else {
        showPrev();
      }
    }

    setTouchStartX(null);
  };

  return (
    <section
      id="gallery"
      className="relative overflow-hidden border-y border-[#DFC89B] bg-gradient-to-b from-[#F2E6D0] via-[#FAF4E8] to-[#FFFDF8] px-4 py-14 sm:px-6 sm:py-20"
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

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-10 text-center"
        >
          <GoldDivider />

          <p className="mb-3 mt-6 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#1D4E4E]">
            Moments Together
          </p>

          <h2 className="font-serif text-3xl font-semibold tracking-wide text-[#7D1D2C] sm:text-5xl">
            Photo Gallery
          </h2>

          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#C6973F] to-transparent" />

          <p className="mx-auto mt-5 max-w-xl text-xs font-normal leading-relaxed text-[#2A1D1B] sm:text-base">
            A glimpse into our favorite memories, smiles,
            and celebrations.
          </p>

          <p
            lang="or"
            className="mt-5 font-odia text-xl tracking-[0.2em] text-[#B8332A]"
          >
            ସ୍ମୃତିର କିଛି ମୁହୂର୍ତ୍ତ
          </p>
        </motion.div>

        {/* Photo Count Pill */}
        {/* {photos.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-9 flex items-center justify-center gap-3"
          >
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C6973F]" />

            <div className="flex items-center gap-2 rounded-full border border-[#C6973F]/70 bg-[#FFFDF8] px-5 py-2 shadow-[0_8px_20px_-10px_rgba(42,29,27,0.18)]">
              <Camera size={16} className="text-[#7D1D2C]" />
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#7D1D2C]">
                {photos.length} Beautiful Memories
              </span>
            </div>

            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C6973F]" />
          </motion.div>
        )} */}

        {/* Patachitra Ivory & Gold Photo Gallery Grid */}
        {photos.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
            {photos.map((photo, index) => (
              <motion.button
                key={photo.id || index}
                type="button"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: (index % 3) * 0.1,
                }}
                onClick={() => setSelectedIndex(index)}
                aria-label={`View photo ${index + 1}: ${
                  photo.alt || photo.caption || "Wedding memory"
                }`}
                className={`group relative overflow-hidden rounded-2xl border border-[#DFC89B] bg-gradient-to-b from-[#FFFDF8] via-[#FAF4E8] to-[#F2E6D0] p-1.5 text-left shadow-[0_14px_32px_-14px_rgba(42,29,27,0.18)] transition-all duration-500 hover:-translate-y-1 hover:border-[#C6973F] hover:shadow-[0_20px_42px_-14px_rgba(42,29,27,0.24)] ${
                  index === 0 || index === 5
                    ? "row-span-2 aspect-[3/4]"
                    : "aspect-square"
                }`}
              >
                {/* Inner Photo Frame */}
                <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#C6973F]/50 bg-[#F2E6D0]">
                  <img
                    src={photo.image}
                    alt={
                      photo.alt ||
                      photo.category ||
                      `Wedding photo ${index + 1}`
                    }
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Patachitra Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2A1D1B]/80 via-[#7D1D2C]/15 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Top Ornament on Hover */}
                  <div className="absolute left-3 right-3 top-3 flex items-center justify-between opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8]/90 shadow-sm">
                      <Sparkles size={14} className="text-[#7D1D2C]" />
                    </span>

                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8]/90 shadow-sm">
                      <Crown size={13} className="text-[#C6973F]" />
                    </span>
                  </div>

                  {/* Bottom Details */}
                  <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-2 p-3 sm:p-4">
                    <div className="min-w-0">
                      <p className="mb-1 text-[9px] font-medium uppercase tracking-[0.2em] text-[#E9D7A5]">
                        Memory {String(index + 1).padStart(2, "0")}
                      </p>

                      {photo.caption && (
                        <p className="truncate text-[10px] font-medium uppercase tracking-[0.12em] text-white sm:text-xs">
                          {photo.caption}
                        </p>
                      )}
                    </div>

                    <span className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8]/95 text-[#7D1D2C] shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-[#F2E6D0]">
                      <Camera size={15} />
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#DFC89B] bg-[#FFFDF8]/90 px-6 py-14 text-center shadow-sm">
            <Crown size={24} className="mx-auto mb-3 text-[#7D1D2C]" />
            <p className="font-serif text-lg text-[#7D1D2C]">
              Wedding photos will be added here soon.
            </p>
          </div>
        )}

        {/* Bottom Ornament */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-14 text-center"
        >
          <div className="flex items-center justify-center gap-3 text-[#C6973F]">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C6973F]" />
            <Sparkles size={17} className="text-[#1D4E4E]" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C6973F]" />
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#170E10]/90 p-4 backdrop-blur-xl sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Wedding photo viewer"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo preview"
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8] text-[#7D1D2C] shadow-lg transition-all duration-300 hover:rotate-90 hover:bg-[#F2E6D0] sm:right-7 sm:top-7"
            >
              <X size={22} />
            </button>

            {/* Previous Button */}
            {photos.length > 1 && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous photo"
                className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8] text-[#7D1D2C] shadow-lg transition-all duration-300 hover:bg-[#F2E6D0] sm:left-5 sm:h-12 sm:w-12"
              >
                <ChevronLeft size={24} />
              </button>
            )}

            {/* Selected Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedIndex}
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -10 }}
                transition={{ duration: 0.25 }}
                onClick={(event) => event.stopPropagation()}
                className="flex max-h-[85vh] max-w-5xl flex-col items-center"
              >
                {/* Ivory & Gold Lightbox Frame */}
                <div className="rounded-2xl border border-[#C6973F] bg-gradient-to-b from-[#FFFDF8] via-[#FAF4E8] to-[#F2E6D0] p-2.5 shadow-[0_24px_60px_-15px_rgba(42,29,27,0.45)] sm:p-3.5">
                  <div className="overflow-hidden rounded-xl border border-[#DFC89B]">
                    <img
                      src={selectedPhoto.image}
                      alt={
                        selectedPhoto.alt ||
                        selectedPhoto.category ||
                        "Wedding memory"
                      }
                      className="max-h-[68vh] max-w-full object-contain"
                    />
                  </div>
                </div>

                {/* Image Caption */}
                <div className="mt-5 rounded-2xl border border-[#DFC89B] bg-[#FFFDF8]/95 px-6 py-3.5 text-center shadow-md">
                  <div className="mb-2 flex items-center justify-center gap-2">
                    <span className="h-px w-7 bg-gradient-to-r from-transparent to-[#C6973F]" />
                    <Flower2 size={15} className="text-[#7D1D2C]" />
                    <span className="h-px w-7 bg-gradient-to-l from-transparent to-[#C6973F]" />
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7D1D2C]">
                    {selectedPhoto.caption || "Wedding memory"}
                  </p>

                  <p className="mt-1.5 text-[11px] font-normal tracking-widest text-[#6C5A55]">
                    {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                    {String(photos.length).padStart(2, "0")}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Next Button */}
            {photos.length > 1 && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
                aria-label="Next photo"
                className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#C6973F] bg-[#FFFDF8] text-[#7D1D2C] shadow-lg transition-all duration-300 hover:bg-[#F2E6D0] sm:right-5 sm:h-12 sm:w-12"
              >
                <ChevronRight size={24} />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;