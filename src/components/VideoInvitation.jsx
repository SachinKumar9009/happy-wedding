import { useState } from "react";
import { PlayCircle, Video } from "lucide-react";
import { weddingData } from "../config/weddingData";

export default function VideoInvitation() {
  const [videoError, setVideoError] = useState(false);
  const videoSrc = weddingData.video?.src || "/videos/wedding-invitation.mp4";
  return (
    <section id="video-invitation" className="relative overflow-hidden bg-gradient-to-b from-[#F2E6D0] via-[#FAF4E8] to-[#FFFDF8] px-4 py-16 sm:px-6 sm:py-20">
      <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-[#C6973F]/15 blur-3xl" />
      <div className="relative mx-auto max-w-4xl text-center">
        <Video className="mx-auto text-[#A67B28]" size={25}/>
        <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A67B28]">A special message</p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#7D1D2C] sm:text-4xl">Our Wedding Invitation</h2>
        <p className="mx-auto mt-3 max-w-xl text-xs text-[#6C5A55]">A little video invitation, shared with love.</p>
        <div className="mt-8 overflow-hidden rounded-2xl border-[5px] border-[#FFFDF8] bg-[#2A1D1B] shadow-[0_20px_55px_-20px_rgba(42,29,27,0.4)] ring-1 ring-[#C6973F]">
          {!videoError ? (
            <video className="aspect-video w-full" controls playsInline preload="metadata" poster={weddingData.video?.poster || "/images/venue.jpg"} onError={() => setVideoError(true)}>
              <source src={videoSrc} type="video/mp4" />Your browser does not support HTML video.
            </video>
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#7D1D2C] to-[#2A1D1B] px-5 text-[#FAF4E8]">
              <PlayCircle size={42} className="text-[#C6973F]" />
              <p className="font-serif text-xl">Our invitation film is coming soon</p>
              <p className="max-w-md text-xs text-[#F2E6D0]">Add your MP4 video at <code>public/videos/wedding-invitation.mp4</code> to display it here.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
