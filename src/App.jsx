import { useState } from "react";
import { MotionConfig, motion } from "motion/react";

import InvitationIntro from "./components/InvitationIntro";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Countdown from "./components/Countdown";
import CoupleSection from "./components/CoupleSection";
import EventsSection from "./components/EventsSection";
import VenueSection from "./components/VenueSection";
import Gallery from "./components/Gallery";
import FamilySection from "./components/FamilySection";
import MusicPlayer from "./components/MusicPlayer";
import Footer from "./components/Footer";
import CalendarSection from "./components/CalendarSection";
import VideoInvitation from "./components/VideoInvitation";
import WishesWall from "./components/WishesWall";
import ThemeSwitcher from "./components/ThemeSwitcher";
import ReadingProgress from "./components/ReadingProgress";
import WeddingDayCelebration from "./components/WeddingDayCelebration";
import { weddingData } from "./config/weddingData";

const WhatsAppShareButton = () => {
  const { groom, bride } = weddingData.couple;
  const { wedding, venue } = weddingData;

  const handleShare = () => {
    const shareUrl = window.location.href;
    const message = `ଶୁଭ ବିବାହ 💍

${groom.fullName} & ${bride.fullName}
${wedding.displayDate} (${wedding.day}) • ${wedding.time} IST
Venue: ${venue.name}

ଆମ ବିବାହ ଉତ୍ସବରେ ଆପଣଙ୍କୁ ସାଦର ନିମନ୍ତ୍ରଣ।
${shareUrl}`;

    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.button
      type="button"
      onClick={handleShare}
      initial={{ opacity: 0, scale: 0.85, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Share wedding invitation on WhatsApp"
      title="Share on WhatsApp"
      className="fixed bottom-5 left-4 z-[75] flex min-h-12 items-center gap-2 rounded-full border border-[#C6973F] bg-[#1FA855] px-4 py-2.5 text-xs font-semibold tracking-wide text-white shadow-[0_14px_30px_-10px_rgba(31,168,85,0.5)] transition-colors hover:bg-[#19934a] sm:bottom-7 sm:left-7 sm:px-5 sm:text-sm"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
      <span>Share</span>
    </motion.button>
  );
};

function App() {
  const [invitationOpened, setInvitationOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  // Shared music control for Navbar and MusicPlayer
  const handleToggleMusic = () => {
    setIsMusicPlaying((prev) => !prev);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-hidden bg-[#FAF4E8] font-sans text-[#2A1D1B] antialiased selection:bg-[#F2E6D0] selection:text-[#7D1D2C]">
        {/* Subtle Patachitra Ivory, Gold & Sindoor Ambient Wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#C6973F]/14 blur-3xl" />
          <div className="absolute top-24 -right-28 h-96 w-96 rounded-full bg-[#B8332A]/10 blur-3xl" />
          <div className="absolute bottom-16 left-1/4 h-80 w-80 rounded-full bg-[#1D4E4E]/8 blur-3xl" />
        </div>

        {/* Wedding Invitation Intro */}
        {!invitationOpened && (
          <InvitationIntro onOpen={() => setInvitationOpened(true)} />
        )}

        {/* Main Wedding Website */}
        {invitationOpened && (
          <>
            {/* Navigation */}
            <Navbar
              isPlaying={isMusicPlaying}
              onToggleMusic={handleToggleMusic}
            />

            {/* Main Sections */}
            <ReadingProgress />
            <main className="relative pt-17 sm:pt-20">
              <Hero />
              <Countdown />
              <CoupleSection />
              <EventsSection />
              <CalendarSection />
              <VideoInvitation />
              <VenueSection />
              <Gallery />
              <FamilySection />
              <WishesWall />
            </main>

            <Footer />

            {/* Floating WhatsApp Share Button (keeps MusicPlayer in its existing bottom-right spot) */}
            <WhatsAppShareButton />

            {/* Single Shared Music Player */}
            <MusicPlayer
              isPlaying={isMusicPlaying}
              setIsPlaying={setIsMusicPlaying}
            />
            <ThemeSwitcher />
            <WeddingDayCelebration />
          </>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;