// import { useState, useEffect, useRef } from "react";
// import { motion, AnimatePresence } from "motion/react";
// import { Menu, X, Music, Pause } from "lucide-react";
// import { weddingData } from "../config/weddingData";

// const Navbar = ({ isPlaying, onToggleMusic }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   const headerRef = useRef(null);

//   const navLinks = [
//     { name: "Home", href: "#home" },
//     { name: "Couple", href: "#couple" },
//     { name: "Events", href: "#events" },
//     { name: "Venue", href: "#venue" },
//     { name: "Gallery", href: "#gallery" },
//     { name: "Family", href: "#family" },
//   ];

//   // Handle navbar scroll effect
//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 30);
//     };

//     window.addEventListener("scroll", handleScroll, { passive: true });
//     handleScroll();

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   // Prevent background scrolling while mobile menu is open
//   useEffect(() => {
//     if (isOpen) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "";
//     }

//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [isOpen]);

//   // Fixed mobile and desktop navigation
//   const handleLinkClick = (event, href) => {
//     event.preventDefault();

//     // Close mobile menu
//     setIsOpen(false);

//     // Immediately restore page scrolling
//     document.body.style.overflow = "";

//     // Find the requested section
//     const targetId = href.replace("#", "");
//     const target = document.getElementById(targetId);

//     if (!target) {
//       console.warn(`Navigation section not found: ${targetId}`);
//       return;
//     }

//     // Update URL hash without triggering browser's default jump
//     window.history.pushState(null, "", href);

//     // Wait for React to close the menu and restore scrolling
//     requestAnimationFrame(() => {
//       requestAnimationFrame(() => {
//         const currentTarget = document.getElementById(targetId);

//         if (!currentTarget) return;

//         // Calculate position below the fixed navbar
//         const headerHeight =
//           headerRef.current?.getBoundingClientRect().height || 76;

//         const targetPosition =
//           currentTarget.getBoundingClientRect().top +
//           window.scrollY -
//           headerHeight -
//           12;

//         // Smoothly scroll to the selected section
//         window.scrollTo({
//           top: Math.max(0, targetPosition),
//           behavior: "smooth",
//         });
//       });
//     });
//   };

//   // Close menu
//   const handleCloseMenu = () => {
//     setIsOpen(false);
//     document.body.style.overflow = "";
//   };

//   return (
//     <motion.header
//       ref={headerRef}
//       initial={{ y: -70, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       transition={{ duration: 0.6, ease: "easeOut" }}
//       className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
//         scrolled
//           ? "bg-[#FFFDF8]/95 backdrop-blur-xl shadow-[0_10px_30px_-14px_rgba(42,29,27,0.22)] border-b border-[#DFC89B]"
//           : "bg-[#FAF4E8]/90 backdrop-blur-md border-b border-[#DFC89B]/70"
//       }`}
//     >
//       {/* Temple Gold & Sindoor Top Border */}
//       <div
//         className={`h-[2px] bg-gradient-to-r from-transparent via-[#C6973F] to-transparent transition-opacity duration-500 ${
//           scrolled ? "opacity-100" : "opacity-75"
//         }`}
//       />

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
//         <div className="flex items-center justify-between h-[68px] sm:h-[76px]">
//           {/* Couple Names + Odia Crest */}
//           <a
//             href="#home"
//             onClick={(event) => handleLinkClick(event, "#home")}
//             className="group flex flex-col items-start shrink-0"
//           >
//             <span
//               lang="or"
//               className="font-odia text-[10px] font-medium tracking-wider text-[#B8332A] leading-none mb-0.5"
//             >
//               ଜୟ ଜଗନ୍ନାଥ
//             </span>

//             <div className="flex items-center gap-1.5">
//               <span className="font-serif font-semibold text-lg sm:text-xl lg:text-2xl text-[#7D1D2C] tracking-wide transition-colors group-hover:text-[#B8332A]">
//                 {weddingData.couple.groom.name}
//               </span>

//               <span className="font-serif italic text-[#C6973F] text-xl sm:text-2xl">
//                 &amp;
//               </span>

//               <span className="font-serif font-semibold text-lg sm:text-xl lg:text-2xl text-[#7D1D2C] tracking-wide transition-colors group-hover:text-[#B8332A]">
//                 {weddingData.couple.bride.name}
//               </span>
//             </div>

//             {/* Decorative Patachitra Line */}
//             <div className="flex items-center gap-1.5 w-full mt-1">
//               <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />
//               <span className="w-1.5 h-1.5 rounded-full bg-[#B8332A] border border-[#C6973F]" />
//               <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#DFC89B] to-[#C6973F]" />
//             </div>
//           </a>

//           {/* Desktop Navigation */}
//           <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
//             {navLinks.map((link) => (
//               <motion.a
//                 key={link.name}
//                 href={link.href}
//                 onClick={(event) => handleLinkClick(event, link.href)}
//                 whileHover={{ y: -2 }}
//                 className="group relative py-2 text-[13px] xl:text-sm font-medium text-[#2A1D1B] hover:text-[#7D1D2C] tracking-wider transition-colors duration-300"
//               >
//                 {link.name}

//                 <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[#C6973F] via-[#B8332A] to-[#7D1D2C] transition-all duration-300 group-hover:w-full" />

//                 <span className="absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#C6973F] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//               </motion.a>
//             ))}
//           </nav>

//           {/* Right Side Controls */}
//           <div className="flex items-center gap-2.5 sm:gap-3">
//             {/* Music Button */}
//             <motion.button
//               type="button"
//               onClick={onToggleMusic}
//               whileHover={{ scale: 1.06 }}
//               whileTap={{ scale: 0.94 }}
//               aria-label={
//                 isPlaying ? "Pause wedding music" : "Play wedding music"
//               }
//               title={isPlaying ? "Pause music" : "Play music"}
//               className={`relative flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full border transition-all duration-300 ${
//                 isPlaying
//                   ? "border-[#C6973F] bg-[#7D1D2C] text-[#FAF4E8] shadow-[0_6px_18px_-4px_rgba(125,29,44,0.35)]"
//                   : "border-[#C6973F] bg-[#FFFDF8] text-[#7D1D2C] hover:bg-[#F2E6D0]"
//               }`}
//             >
//               {isPlaying && (
//                 <span className="absolute inset-0 rounded-full border border-[#C6973F]/60 animate-ping opacity-35" />
//               )}

//               {isPlaying ? (
//                 <Pause size={16} fill="currentColor" />
//               ) : (
//                 <Music size={17} />
//               )}
//             </motion.button>

//             {/* Mobile Menu Button */}
//             <button
//               type="button"
//               onClick={() => setIsOpen((prev) => !prev)}
//               aria-label={isOpen ? "Close menu" : "Open menu"}
//               aria-expanded={isOpen}
//               aria-controls="mobile-navigation"
//               className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full border border-[#C6973F] bg-[#FFFDF8] text-[#7D1D2C] hover:bg-[#F2E6D0] transition-all duration-300"
//             >
//               <AnimatePresence mode="wait" initial={false}>
//                 {isOpen ? (
//                   <motion.span
//                     key="close"
//                     initial={{ rotate: -90, opacity: 0 }}
//                     animate={{ rotate: 0, opacity: 1 }}
//                     exit={{ rotate: 90, opacity: 0 }}
//                   >
//                     <X size={18} />
//                   </motion.span>
//                 ) : (
//                   <motion.span
//                     key="menu"
//                     initial={{ rotate: 90, opacity: 0 }}
//                     animate={{ rotate: 0, opacity: 1 }}
//                     exit={{ rotate: -90, opacity: 0 }}
//                   >
//                     <Menu size={18} />
//                   </motion.span>
//                 )}
//               </AnimatePresence>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       <AnimatePresence>
//         {isOpen && (
//           <>
//             {/* Background Overlay */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={handleCloseMenu}
//               className="fixed inset-0 top-[68px] bg-[#2A1D1B]/35 backdrop-blur-sm lg:hidden"
//             />

//             {/* Mobile Dropdown */}
//             <motion.div
//               id="mobile-navigation"
//               initial={{ opacity: 0, y: -12, height: 0 }}
//               animate={{ opacity: 1, y: 0, height: "auto" }}
//               exit={{ opacity: 0, y: -12, height: 0 }}
//               transition={{ duration: 0.3, ease: "easeInOut" }}
//               className="absolute top-full left-0 right-0 z-50 lg:hidden overflow-hidden bg-gradient-to-b from-[#FFFDF8] via-[#FAF4E8] to-[#F2E6D0] border-t border-[#DFC89B] border-b-2 border-b-[#C6973F] shadow-[0_20px_40px_-15px_rgba(42,29,27,0.3)]"
//             >
//               {/* Decorative Divider */}
//               <div className="mx-6 mt-3 h-px bg-gradient-to-r from-transparent via-[#C6973F] to-transparent" />

//               <nav className="flex flex-col px-5 py-3">
//                 {navLinks.map((link, index) => (
//                   <motion.a
//                     key={link.name}
//                     href={link.href}
//                     onClick={(event) => handleLinkClick(event, link.href)}
//                     initial={{ opacity: 0, x: -15 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: index * 0.05 }}
//                     className="group flex items-center justify-between py-3.5 px-3 rounded-xl border-b border-[#DFC89B]/60 last:border-b-0 text-[#2A1D1B] hover:text-[#7D1D2C] hover:bg-[#F2E6D0]/80 transition-all duration-300"
//                   >
//                     <span className="font-serif font-semibold text-base tracking-wider">
//                       {link.name}
//                     </span>

//                     <span className="w-2 h-2 rounded-full bg-[#B8332A] border border-[#C6973F] opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all" />
//                   </motion.a>
//                 ))}
//               </nav>

//               {/* Bottom Patachitra Ornament */}
//               <div className="flex items-center justify-center gap-2.5 pb-5 pt-2">
//                 <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#C6973F]" />
//                 <span className="w-1.5 h-1.5 rounded-full bg-[#1D4E4E]" />
//                 <span className="w-2 h-2 rounded-full bg-[#B8332A] border border-[#C6973F]" />
//                 <span className="w-1.5 h-1.5 rounded-full bg-[#1D4E4E]" />
//                 <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#C6973F]" />
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//     </motion.header>
//   );
// };

// export default Navbar;










import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Music, Pause } from "lucide-react";
import { weddingData } from "../config/weddingData";

const Navbar = ({ isPlaying, onToggleMusic }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef(null);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Couple", href: "#couple" },
    { name: "Events", href: "#events" },
    { name: "Save Date", href: "#calendar" },
    { name: "Video", href: "#video-invitation" },
    { name: "Venue", href: "#venue" },
    { name: "Gallery", href: "#gallery" },
    { name: "Family", href: "#family" },
    { name: "Wishes", href: "#wishes" },
  ];

  // Handle navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Prevent background scrolling while mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Fixed mobile and desktop navigation
  const handleLinkClick = (event, href) => {
    event.preventDefault();

    // Close mobile menu
    setIsOpen(false);

    // Immediately restore page scrolling
    document.body.style.overflow = "";

    // Find the requested section
    const targetId = href.replace("#", "");
    const target = document.getElementById(targetId);

    if (!target) {
      console.warn(`Navigation section not found: ${targetId}`);
      return;
    }

    // Update URL hash without triggering browser's default jump
    window.history.pushState(null, "", href);

    // Wait for React to close the menu and restore scrolling
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const currentTarget = document.getElementById(targetId);

        if (!currentTarget) return;

        // Calculate position below the fixed navbar
        const headerHeight =
          headerRef.current?.getBoundingClientRect().height || 76;

        const targetPosition =
          currentTarget.getBoundingClientRect().top +
          window.scrollY -
          headerHeight -
          12;

        // Smoothly scroll to the selected section
        window.scrollTo({
          top: Math.max(0, targetPosition),
          behavior: "smooth",
        });
      });
    });
  };

  // Close menu
  const handleCloseMenu = () => {
    setIsOpen(false);
    document.body.style.overflow = "";
  };

  return (
    <motion.header
      ref={headerRef}
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-[#FFFDF8]/95 backdrop-blur-xl shadow-[0_10px_30px_-14px_rgba(42,29,27,0.22)] border-b border-[#DFC89B]"
          : "bg-[#FAF4E8]/90 backdrop-blur-md border-b border-[#DFC89B]/70"
      }`}
    >
      {/* Temple Gold & Sindoor Top Border */}
      <div
        className={`h-[2px] bg-gradient-to-r from-transparent via-[#C6973F] to-transparent transition-opacity duration-500 ${
          scrolled ? "opacity-100" : "opacity-75"
        }`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-[68px] sm:h-[76px]">
          {/* Couple Names + Odia Crest */}
          <a
            href="#home"
            onClick={(event) => handleLinkClick(event, "#home")}
            className="group flex flex-col items-start shrink-0"
          >
            <span
              lang="or"
              className="font-odia text-[10px] font-medium tracking-wider text-[#B8332A] leading-none mb-0.5"
            >
              ଜୟ ଜଗନ୍ନାଥ
            </span>

            <div className="flex items-center gap-1.5">
              <span className="font-serif font-semibold text-lg sm:text-xl lg:text-2xl text-[#7D1D2C] tracking-wide transition-colors group-hover:text-[#B8332A]">
                {weddingData.couple.groom.name}
              </span>

              <span className="font-serif italic text-[#C6973F] text-xl sm:text-2xl">
                &amp;
              </span>

              <span className="font-serif font-semibold text-lg sm:text-xl lg:text-2xl text-[#7D1D2C] tracking-wide transition-colors group-hover:text-[#B8332A]">
                {weddingData.couple.bride.name}
              </span>
            </div>

            {/* Decorative Patachitra Line */}
            <div className="flex items-center gap-1.5 w-full mt-1">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#DFC89B] to-[#C6973F]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#B8332A] border border-[#C6973F]" />
              <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#DFC89B] to-[#C6973F]" />
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={(event) => handleLinkClick(event, link.href)}
                whileHover={{ y: -2 }}
                className="group relative py-2 text-[13px] xl:text-sm font-medium text-[#2A1D1B] hover:text-[#7D1D2C] tracking-wider transition-colors duration-300"
              >
                {link.name}

                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[#C6973F] via-[#B8332A] to-[#7D1D2C] transition-all duration-300 group-hover:w-full" />

                <span className="absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#C6973F] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.a>
            ))}
          </nav>

          {/* Right Side Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Music Button */}
            <motion.button
              type="button"
              onClick={onToggleMusic}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              aria-label={
                isPlaying ? "Pause wedding music" : "Play wedding music"
              }
              title={isPlaying ? "Pause music" : "Play music"}
              className={`relative flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full border transition-all duration-300 ${
                isPlaying
                  ? "border-[#C6973F] bg-[#7D1D2C] text-[#FAF4E8] shadow-[0_6px_18px_-4px_rgba(125,29,44,0.35)]"
                  : "border-[#C6973F] bg-[#FFFDF8] text-[#7D1D2C] hover:bg-[#F2E6D0]"
              }`}
            >
              {isPlaying && (
                <span className="absolute inset-0 rounded-full border border-[#C6973F]/60 animate-ping opacity-35" />
              )}

              {isPlaying ? (
                <Pause size={16} fill="currentColor" />
              ) : (
                <Music size={17} />
              )}
            </motion.button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full border border-[#C6973F] bg-[#FFFDF8] text-[#7D1D2C] hover:bg-[#F2E6D0] transition-all duration-300"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                  >
                    <X size={18} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                  >
                    <Menu size={18} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Background Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseMenu}
              className="fixed inset-0 top-[68px] bg-[#2A1D1B]/35 backdrop-blur-sm lg:hidden"
            />

            {/* Mobile Dropdown */}
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -12, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -12, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="absolute top-full left-0 right-0 z-50 lg:hidden overflow-hidden bg-gradient-to-b from-[#FFFDF8] via-[#FAF4E8] to-[#F2E6D0] border-t border-[#DFC89B] border-b-2 border-b-[#C6973F] shadow-[0_20px_40px_-15px_rgba(42,29,27,0.3)]"
            >
              {/* Decorative Divider */}
              <div className="mx-6 mt-3 h-px bg-gradient-to-r from-transparent via-[#C6973F] to-transparent" />

              <nav className="flex flex-col px-5 py-3">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(event) => handleLinkClick(event, link.href)}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="group flex items-center justify-between py-3.5 px-3 rounded-xl border-b border-[#DFC89B]/60 last:border-b-0 text-[#2A1D1B] hover:text-[#7D1D2C] hover:bg-[#F2E6D0]/80 transition-all duration-300"
                  >
                    <span className="font-serif font-semibold text-base tracking-wider">
                      {link.name}
                    </span>

                    <span className="w-2 h-2 rounded-full bg-[#B8332A] border border-[#C6973F] opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                  </motion.a>
                ))}
              </nav>

              {/* Bottom Patachitra Ornament */}
              <div className="flex items-center justify-center gap-2.5 pb-5 pt-2">
                <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#C6973F]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#1D4E4E]" />
                <span className="w-2 h-2 rounded-full bg-[#B8332A] border border-[#C6973F]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#1D4E4E]" />
                <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#C6973F]" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;