// import { useEffect, useRef, useState } from "react";
// import { motion, AnimatePresence } from "motion/react";
// import { Music, Volume2, VolumeX, Pause, Play } from "lucide-react";

// const MusicPlayer = ({ isPlaying, setIsPlaying }) => {
//   const audioRef = useRef(null);
//   const [isMuted, setIsMuted] = useState(false);
//   const [isExpanded, setIsExpanded] = useState(false);
//   const [hasError, setHasError] = useState(false);

//   // Sync playback state with audio element
//   useEffect(() => {
//     const audio = audioRef.current;
//     if (!audio) return;

//     if (isPlaying) {
//       audio.play().catch(() => {
//         setIsPlaying(false);
//         setHasError(true);
//       });
//     } else {
//       audio.pause();
//     }
//   }, [isPlaying, setIsPlaying]);

//   // Sync mute state
//   useEffect(() => {
//     const audio = audioRef.current;
//     if (!audio) return;
//     audio.muted = isMuted;
//   }, [isMuted]);

//   const handleTogglePlay = () => {
//     setHasError(false);
//     setIsPlaying((prev) => !prev);
//   };

//   const handleToggleMute = () => {
//     setIsMuted((prev) => !prev);
//   };

//   return (
//     <div className="fixed bottom-5 right-4 z-[70] flex flex-col items-end gap-2 sm:bottom-7 sm:right-7">
//       {/* Hidden Audio Element */}
//       <audio
//         ref={audioRef}
//         src="/music/wedding-bg.mp3"
//         loop
//         preload="none"
//         onError={() => setHasError(true)}
//       />

//       {/* Expanded Mini Controls */}
//       <AnimatePresence>
//         {isExpanded && (
//           <motion.div
//             initial={{ opacity: 0, y: 10, scale: 0.94 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: 10, scale: 0.94 }}
//             transition={{ duration: 0.2 }}
//             className="flex items-center gap-2 rounded-full border border-[#C6973F] bg-[#FFFDF8]/95 px-3.5 py-2 shadow-[0_14px_32px_-12px_rgba(42,29,27,0.3)] backdrop-blur-md"
//           >
//             <span className="text-[11px] font-semibold tracking-wide text-[#7D1D2C]">
//               {hasError
//                 ? "Audio unavailable"
//                 : isPlaying
//                   ? "Playing melody"
//                   : "Paused"}
//             </span>

//             <button
//               type="button"
//               onClick={handleTogglePlay}
//               aria-label={isPlaying ? "Pause music" : "Play music"}
//               className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DFC89B] bg-[#F2E6D0] text-[#7D1D2C] transition hover:bg-[#7D1D2C] hover:text-[#FAF4E8]"
//             >
//               {isPlaying ? <Pause size={14} /> : <Play size={14} />}
//             </button>

//             <button
//               type="button"
//               onClick={handleToggleMute}
//               aria-label={isMuted ? "Unmute music" : "Mute music"}
//               className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DFC89B] bg-[#F2E6D0] text-[#7D1D2C] transition hover:bg-[#7D1D2C] hover:text-[#FAF4E8]"
//             >
//               {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
//             </button>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Floating Player Button (Preserved Bottom-Right Position) */}
//       <motion.button
//         type="button"
//         onClick={() => setIsExpanded((prev) => !prev)}
//         onDoubleClick={handleTogglePlay}
//         whileHover={{ scale: 1.05 }}
//         whileTap={{ scale: 0.95 }}
//         aria-label="Toggle music player controls"
//         title="Wedding music player"
//         className={`relative flex h-12 w-12 items-center justify-center rounded-full border border-[#C6973F] shadow-[0_14px_30px_-10px_rgba(42,29,27,0.35)] transition-colors sm:h-13 sm:w-13 ${
//           isPlaying
//             ? "bg-gradient-to-b from-[#8E2233] to-[#7D1D2C] text-[#FAF4E8]"
//             : "bg-[#FFFDF8] text-[#7D1D2C] hover:bg-[#F2E6D0]"
//         }`}
//       >
//         {isPlaying && (
//           <span className="absolute inset-0 rounded-full border border-[#C6973F]/60 animate-ping opacity-35" />
//         )}
//         <Music size={19} />
//       </motion.button>
//     </div>
//   );
// };

// export default MusicPlayer;











import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Music, Volume2, VolumeX, Pause, Play } from "lucide-react";

const MusicPlayer = ({ isPlaying, setIsPlaying }) => {
  const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Sync playback state with audio element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
        setHasError(true);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, setIsPlaying]);

  // Sync mute state
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = isMuted;
  }, [isMuted]);

  const handleTogglePlay = () => {
    setHasError(false);
    setIsPlaying((prev) => !prev);
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  return (
    <div className="fixed bottom-5 right-4 z-[70] flex flex-col items-end gap-2 sm:bottom-7 sm:right-7">
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src="/music/wedding-bg.mp3"
        loop
        preload="none"
        onError={() => setHasError(true)}
      />

      {/* Expanded Mini Controls */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2 rounded-full border border-[#C6973F] bg-[#FFFDF8]/95 px-3.5 py-2 shadow-[0_14px_32px_-12px_rgba(42,29,27,0.3)] backdrop-blur-md"
          >
            <span className="text-[11px] font-semibold tracking-wide text-[#7D1D2C]">
              {hasError
                ? "Audio unavailable"
                : isPlaying
                  ? "Playing melody"
                  : "Paused"}
            </span>

            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? "Pause music" : "Play music"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DFC89B] bg-[#F2E6D0] text-[#7D1D2C] transition hover:bg-[#7D1D2C] hover:text-[#FAF4E8]"
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            </button>

            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={isMuted ? "Unmute music" : "Mute music"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DFC89B] bg-[#F2E6D0] text-[#7D1D2C] transition hover:bg-[#7D1D2C] hover:text-[#FAF4E8]"
            >
              {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Player Button (Preserved Bottom-Right Position) */}
      <motion.button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        onDoubleClick={handleTogglePlay}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle music player controls"
        title="Wedding music player"
        className={`relative flex h-12 w-12 items-center justify-center rounded-full border border-[#C6973F] shadow-[0_14px_30px_-10px_rgba(42,29,27,0.35)] transition-colors sm:h-13 sm:w-13 ${
          isPlaying
            ? "bg-gradient-to-b from-[#8E2233] to-[#7D1D2C] text-[#FAF4E8]"
            : "bg-[#FFFDF8] text-[#7D1D2C] hover:bg-[#F2E6D0]"
        }`}
      >
        {isPlaying && (
          <span className="absolute inset-0 rounded-full border border-[#C6973F]/60 animate-ping opacity-35" />
        )}
        <Music size={19} />
      </motion.button>
    </div>
  );
};

export default MusicPlayer;