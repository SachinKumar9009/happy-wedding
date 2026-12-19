import { useEffect, useState } from "react";
import { Check, Palette } from "lucide-react";

const themes = [
  {
    id: "classic",
    label: "Patachitra Classic",
    description: "Ivory · Crimson · Temple gold",
    swatches: ["#FAF4E8", "#7D1D2C", "#C6973F"],
  },
  {
    id: "royal",
    label: "Royal Sapphire",
    description: "Pearl · Deep blue · Silver",
    swatches: ["#F0F4FA", "#173B68", "#A9BED8"],
  },
  {
    id: "emerald",
    label: "Emerald Garden",
    description: "Soft cream · Forest · Champagne",
    swatches: ["#F1F4E9", "#245747", "#C7A96B"],
  },
  {
    id: "lavender",
    label: "Lavender Palace",
    description: "Lavender · Plum · Soft lilac",
    swatches: ["#F5F0F8", "#593B70", "#B99ACB"],
  },
  {
    id: "rose",
    label: "Rose Garden",
    description: "Blush · Berry · Rose gold",
    swatches: ["#FFF0F1", "#963D58", "#D6A0A0"],
  },
];

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("wedding-theme");
    return themes.some((item) => item.id === saved) ? saved : "classic";
  });
  const [isOpen, setIsOpen] = useState(false);
  const activeTheme = themes.find((item) => item.id === theme) || themes[0];

  useEffect(() => {
    document.documentElement.dataset.weddingTheme = theme;
    localStorage.setItem("wedding-theme", theme);
  }, [theme]);

  return (
    <div className="fixed bottom-20 right-4 z-[76] sm:bottom-24 sm:right-7">
      {isOpen && (
        <div
          id="wedding-theme-options"
          className="mb-3 w-[min(290px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[#C6973F]/50 bg-[#FFFDF8] p-3 shadow-[0_18px_50px_-18px_rgba(30,20,30,0.4)]"
          role="group"
          aria-label="Invitation colour themes"
        >
          <p className="mb-2 px-1 text-xs font-bold uppercase tracking-[0.16em] text-[#6C5A55]">
            Choose your colour theme
          </p>
          <div className="space-y-1">
            {themes.map((item) => {
              const selected = theme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTheme(item.id);
                    setIsOpen(false);
                  }}
                  aria-pressed={selected}
                  className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors ${
                    selected ? "bg-[#F2E6D0]" : "hover:bg-[#F7F1E8]"
                  }`}
                >
                  <span className="flex shrink-0 overflow-hidden rounded-full border border-black/10">
                    {item.swatches.map((colour) => (
                      <span
                        key={colour}
                        className="h-7 w-4"
                        style={{ backgroundColor: colour }}
                      />
                    ))}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-bold text-[#302421]">{item.label}</span>
                    <span className="block text-[10px] text-[#766762]">{item.description}</span>
                  </span>
                  {selected && <Check size={16} className="shrink-0 text-[#245747]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="wedding-theme-options"
        aria-label="Customize invitation colours"
        title="Change invitation theme"
        className="ml-auto flex min-h-11 items-center gap-2 rounded-full border border-[#C6973F] bg-[#FFFDF8]/95 px-3.5 shadow-lg backdrop-blur transition-transform hover:scale-[1.03]"
      >
        <Palette size={17} className="text-[#7D1D2C]" />
        <span className="max-w-[135px] text-[11px] font-bold text-[#7D1D2C]">{activeTheme.label}</span>
      </button>
    </div>
  );
}
