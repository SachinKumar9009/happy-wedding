import { useEffect, useState } from "react";

export default function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-1 bg-[#C6973F]/15" aria-label={`Page reading progress ${Math.round(progress)} percent`}>
      <div className="h-full bg-gradient-to-r from-[#7D1D2C] via-[#B8332A] to-[#C6973F] transition-[width] duration-100" style={{ width: `${progress}%` }} />
    </div>
  );
}
