import { Flower2 } from "lucide-react";

export const GoldDivider = ({
  className = "",
  variant = "medallion",
  icon: Icon = Flower2,
}) => {
  if (variant === "icon") {
    return (
      <div className={`flex items-center justify-center gap-3 text-[#B69A54] ${className}`}>
        <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#E9D7A5] to-[#D5B66F]" />
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D5B66F]/70 bg-[#F4EFF8] text-[#70558F]">
          <Icon size={16} strokeWidth={1.5} />
        </span>
        <span className="h-px w-12 bg-gradient-to-l from-transparent via-[#E9D7A5] to-[#D5B66F]" />
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div className={`flex items-center justify-center gap-3 text-[#B69A54] ${className}`}>
        <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#E9D7A5] to-[#D5B66F]" />
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D5B66F]/70 bg-[#FFFFFF] text-[#70558F] shadow-2xs">
          <Icon size={16} strokeWidth={1.45} />
        </span>
        <span className="h-px w-12 bg-gradient-to-l from-transparent via-[#E9D7A5] to-[#D5B66F]" />
      </div>
    );
  }

  if (variant === "dot") {
    return (
      <div className={`flex items-center justify-center gap-3 ${className}`}>
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E9D7A5] to-[#D5B66F]" />
        <span className="w-2.5 h-2.5 rounded-full border border-[#D5B66F] bg-[#E8B8D0]/75" />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#E9D7A5] to-[#D5B66F]" />
      </div>
    );
  }

  if (variant === "smallDot") {
    return (
      <div className={`flex items-center justify-center gap-3 ${className}`}>
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E9D7A5] to-[#D5B66F]" />
        <span className="w-2 h-2 rounded-full border border-[#D5B66F] bg-[#E8B8D0]/80" />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#E9D7A5] to-[#D5B66F]" />
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E9D7A5] to-[#D5B66F]" />

      <svg viewBox="0 0 36 28" className="w-8 h-7 shrink-0" aria-hidden="true">
        <circle
          cx="18"
          cy="14"
          r="7.5"
          fill="#F4EFF8"
          stroke="#D5B66F"
          strokeWidth="1.2"
        />
        <circle cx="18" cy="14" r="2.5" fill="#A58AC5" />
        <circle cx="8.5" cy="14" r="1.4" fill="#E8B8D0" />
        <circle cx="27.5" cy="14" r="1.4" fill="#E8B8D0" />
      </svg>

      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#E9D7A5] to-[#D5B66F]" />
    </div>
  );
};

export const CornerFloralSprigs = ({ variant = "hero" }) => {
  if (variant === "accent") {
    return (
      <>
        <svg
          viewBox="0 0 170 170"
          className="pointer-events-none absolute -top-2 -left-2 h-28 w-28 opacity-80 sm:h-36 sm:w-36"
          aria-hidden="true"
        >
          <circle cx="34" cy="34" r="38" fill="#E8B8D0" fillOpacity="0.22" />
          <circle cx="60" cy="28" r="26" fill="#C5B2DA" fillOpacity="0.22" />
          <path
            d="M16 16 C46 30 72 52 94 84"
            fill="none"
            stroke="#A58AC5"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="40" cy="40" r="9.5" fill="#E8B8D0" fillOpacity="0.8" />
          <circle cx="50" cy="34" r="6.8" fill="#C5B2DA" fillOpacity="0.78" />
          <circle cx="34" cy="50" r="6.8" fill="#DCAAC3" fillOpacity="0.75" />
          <circle cx="40" cy="40" r="2.2" fill="#D5B66F" />
        </svg>

        <svg
          viewBox="0 0 170 170"
          className="pointer-events-none absolute -bottom-2 -right-2 h-28 w-28 -scale-x-100 -scale-y-100 opacity-80 sm:h-36 sm:w-36"
          aria-hidden="true"
        >
          <circle cx="34" cy="34" r="38" fill="#C5B2DA" fillOpacity="0.22" />
          <circle cx="60" cy="28" r="26" fill="#E8B8D0" fillOpacity="0.22" />
          <path
            d="M16 16 C46 30 72 52 94 84"
            fill="none"
            stroke="#A58AC5"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="40" cy="40" r="9.5" fill="#C5B2DA" fillOpacity="0.8" />
          <circle cx="50" cy="34" r="6.8" fill="#E8B8D0" fillOpacity="0.78" />
          <circle cx="34" cy="50" r="6.8" fill="#DCAAC3" fillOpacity="0.75" />
          <circle cx="40" cy="40" r="2.2" fill="#D5B66F" />
        </svg>
      </>
    );
  }

  if (variant === "countdown") {
    return (
      <>
        <svg
          viewBox="0 0 150 150"
          className="pointer-events-none absolute -top-2 -left-2 w-24 h-24 sm:w-32 sm:h-32 opacity-85"
          aria-hidden="true"
        >
          <circle cx="28" cy="28" r="34" fill="#C5B2DA" fillOpacity="0.22" />
          <path
            d="M14 14 C38 26 60 44 78 70"
            fill="none"
            stroke="#A58AC5"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="34" cy="34" r="8.5" fill="#C5B2DA" fillOpacity="0.78" />
          <circle cx="44" cy="28" r="6" fill="#E8B8D0" fillOpacity="0.78" />
          <circle cx="34" cy="34" r="2" fill="#D5B66F" />
        </svg>

        <svg
          viewBox="0 0 150 150"
          className="pointer-events-none absolute -bottom-2 -right-2 w-24 h-24 sm:w-32 sm:h-32 opacity-85 -scale-x-100 -scale-y-100"
          aria-hidden="true"
        >
          <circle cx="28" cy="28" r="34" fill="#E8B8D0" fillOpacity="0.22" />
          <path
            d="M14 14 C38 26 60 44 78 70"
            fill="none"
            stroke="#A58AC5"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="34" cy="34" r="8.5" fill="#E8B8D0" fillOpacity="0.78" />
          <circle cx="44" cy="28" r="6" fill="#C5B2DA" fillOpacity="0.78" />
          <circle cx="34" cy="34" r="2" fill="#D5B66F" />
        </svg>
      </>
    );
  }

  if (variant === "couple") {
    return (
      <>
        <svg
          viewBox="0 0 170 170"
          className="pointer-events-none absolute -top-2 -left-2 w-28 h-28 sm:w-36 sm:h-36 opacity-85"
          aria-hidden="true"
        >
          <circle cx="34" cy="34" r="38" fill="#E8B8D0" fillOpacity="0.22" />
          <circle cx="58" cy="28" r="26" fill="#C5B2DA" fillOpacity="0.22" />
          <path
            d="M16 16 C46 30 72 52 94 84"
            fill="none"
            stroke="#A58AC5"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="40" cy="40" r="9.5" fill="#E8B8D0" fillOpacity="0.8" />
          <circle cx="50" cy="34" r="6.8" fill="#C5B2DA" fillOpacity="0.78" />
          <circle cx="34" cy="50" r="6.8" fill="#DCAAC3" fillOpacity="0.75" />
          <circle cx="40" cy="40" r="2.2" fill="#D5B66F" />
        </svg>

        <svg
          viewBox="0 0 170 170"
          className="pointer-events-none absolute -bottom-2 -right-2 w-28 h-28 sm:w-36 sm:h-36 opacity-85 -scale-x-100 -scale-y-100"
          aria-hidden="true"
        >
          <circle cx="34" cy="34" r="38" fill="#C5B2DA" fillOpacity="0.22" />
          <circle cx="58" cy="28" r="26" fill="#E8B8D0" fillOpacity="0.22" />
          <path
            d="M16 16 C46 30 72 52 94 84"
            fill="none"
            stroke="#A58AC5"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="40" cy="40" r="9.5" fill="#C5B2DA" fillOpacity="0.8" />
          <circle cx="50" cy="34" r="6.8" fill="#E8B8D0" fillOpacity="0.78" />
          <circle cx="34" cy="50" r="6.8" fill="#DCAAC3" fillOpacity="0.75" />
          <circle cx="40" cy="40" r="2.2" fill="#D5B66F" />
        </svg>
      </>
    );
  }

  if (variant === "familyFooter") {
    return (
      <>
        <svg
          viewBox="0 0 175 175"
          className="pointer-events-none absolute -top-2 -left-2 h-28 w-28 opacity-85 sm:h-36 sm:w-36"
          aria-hidden="true"
        >
          <circle cx="34" cy="34" r="38" fill="#E8B8D0" fillOpacity="0.22" />
          <circle cx="62" cy="28" r="26" fill="#C5B2DA" fillOpacity="0.22" />
          <path
            d="M16 16 C46 30 72 52 94 84"
            fill="none"
            stroke="#A58AC5"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="40" cy="40" r="9.5" fill="#E8B8D0" fillOpacity="0.82" />
          <circle cx="50" cy="34" r="6.8" fill="#C5B2DA" fillOpacity="0.78" />
          <circle cx="34" cy="50" r="6.8" fill="#DCAAC3" fillOpacity="0.75" />
          <circle cx="40" cy="40" r="2.2" fill="#D5B66F" />
        </svg>

        <svg
          viewBox="0 0 175 175"
          className="pointer-events-none absolute -bottom-2 -right-2 h-28 w-28 -scale-x-100 -scale-y-100 opacity-85 sm:h-36 sm:w-36"
          aria-hidden="true"
        >
          <circle cx="34" cy="34" r="38" fill="#C5B2DA" fillOpacity="0.22" />
          <circle cx="62" cy="28" r="26" fill="#E8B8D0" fillOpacity="0.22" />
          <path
            d="M16 16 C46 30 72 52 94 84"
            fill="none"
            stroke="#A58AC5"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="40" cy="40" r="9.5" fill="#C5B2DA" fillOpacity="0.82" />
          <circle cx="50" cy="34" r="6.8" fill="#E8B8D0" fillOpacity="0.78" />
          <circle cx="34" cy="50" r="6.8" fill="#DCAAC3" fillOpacity="0.75" />
          <circle cx="40" cy="40" r="2.2" fill="#D5B66F" />
        </svg>
      </>
    );
  }

  return (
    <>
      <svg
        viewBox="0 0 180 180"
        className="pointer-events-none absolute -top-2 -left-2 w-28 h-28 sm:w-40 sm:h-40 opacity-90"
        aria-hidden="true"
      >
        <circle cx="36" cy="36" r="42" fill="#E8B8D0" fillOpacity="0.22" />
        <circle cx="64" cy="32" r="30" fill="#C5B2DA" fillOpacity="0.22" />
        <path
          d="M16 16 C52 32 82 58 106 94"
          fill="none"
          stroke="#A58AC5"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <ellipse
          cx="62"
          cy="38"
          rx="12"
          ry="5.5"
          transform="rotate(24 62 38)"
          fill="#C5B2DA"
          fillOpacity="0.68"
        />
        <ellipse
          cx="38"
          cy="64"
          rx="12"
          ry="5.5"
          transform="rotate(62 38 64)"
          fill="#E8B8D0"
          fillOpacity="0.72"
        />
        <circle cx="44" cy="42" r="10" fill="#E8B8D0" fillOpacity="0.82" />
        <circle cx="54" cy="36" r="7.5" fill="#DCAAC3" fillOpacity="0.78" />
        <circle cx="36" cy="52" r="7.5" fill="#C5B2DA" fillOpacity="0.78" />
        <circle cx="44" cy="42" r="2.6" fill="#D5B66F" />
      </svg>

      <svg
        viewBox="0 0 180 180"
        className="pointer-events-none absolute -top-2 -right-2 w-28 h-28 sm:w-40 sm:h-40 opacity-90 -scale-x-100"
        aria-hidden="true"
      >
        <circle cx="36" cy="36" r="42" fill="#C5B2DA" fillOpacity="0.22" />
        <circle cx="64" cy="32" r="30" fill="#E8B8D0" fillOpacity="0.22" />
        <path
          d="M16 16 C52 32 82 58 106 94"
          fill="none"
          stroke="#A58AC5"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <ellipse
          cx="62"
          cy="38"
          rx="12"
          ry="5.5"
          transform="rotate(24 62 38)"
          fill="#E8B8D0"
          fillOpacity="0.68"
        />
        <ellipse
          cx="38"
          cy="64"
          rx="12"
          ry="5.5"
          transform="rotate(62 38 64)"
          fill="#C5B2DA"
          fillOpacity="0.72"
        />
        <circle cx="44" cy="42" r="10" fill="#C5B2DA" fillOpacity="0.82" />
        <circle cx="54" cy="36" r="7.5" fill="#E8B8D0" fillOpacity="0.78" />
        <circle cx="36" cy="52" r="7.5" fill="#DCAAC3" fillOpacity="0.78" />
        <circle cx="44" cy="42" r="2.6" fill="#D5B66F" />
      </svg>

      <svg
        viewBox="0 0 160 160"
        className="pointer-events-none absolute -bottom-2 -left-2 w-24 h-24 sm:w-36 sm:h-36 opacity-85 -scale-y-100"
        aria-hidden="true"
      >
        <circle cx="30" cy="30" r="34" fill="#C5B2DA" fillOpacity="0.22" />
        <path
          d="M16 16 C44 28 68 50 88 78"
          fill="none"
          stroke="#A58AC5"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle cx="38" cy="38" r="9" fill="#C5B2DA" fillOpacity="0.78" />
        <circle cx="48" cy="32" r="6.5" fill="#E8B8D0" fillOpacity="0.75" />
        <circle cx="38" cy="38" r="2.2" fill="#D5B66F" />
      </svg>

      <svg
        viewBox="0 0 160 160"
        className="pointer-events-none absolute -bottom-2 -right-2 w-24 h-24 sm:w-36 sm:h-36 opacity-85 -scale-x-100 -scale-y-100"
        aria-hidden="true"
      >
        <circle cx="30" cy="30" r="34" fill="#E8B8D0" fillOpacity="0.22" />
        <path
          d="M16 16 C44 28 68 50 88 78"
          fill="none"
          stroke="#A58AC5"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle cx="38" cy="38" r="9" fill="#E8B8D0" fillOpacity="0.78" />
        <circle cx="48" cy="32" r="6.5" fill="#C5B2DA" fillOpacity="0.75" />
        <circle cx="38" cy="38" r="2.2" fill="#D5B66F" />
      </svg>
    </>
  );
};