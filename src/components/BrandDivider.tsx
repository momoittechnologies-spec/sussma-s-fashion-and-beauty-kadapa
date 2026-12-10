export function BrandDivider({
  theme = "light",
}: {
  theme?: "light" | "dark";
}) {
  const isDark = theme === "dark";

  return (
    <div
      aria-hidden="true"
      role="presentation"
      className="mx-auto flex w-full max-w-5xl items-center justify-center gap-4 px-6 py-2"
    >
      <span
        className={`h-px flex-1 bg-gradient-to-r from-transparent ${
          isDark ? "via-gold/50 to-gold/20" : "via-gold/45 to-gold/25"
        }`}
      />

      <span
        className={`inline-flex items-center gap-2 ${
          isDark ? "text-gold-light" : "text-gold"
        }`}
      >
        <span className="h-1 w-1 rounded-full bg-current opacity-70" />
        <svg
          width="36"
          height="20"
          viewBox="0 0 36 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
        >
          {/* Central diamond-lotus silhouette */}
          <path
            d="M18 2L21.5 10L18 18L14.5 10L18 2Z"
            stroke="currentColor"
            strokeWidth="1.25"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <path
            d="M14.5 10C12 6.5 9 5.5 6.5 7.5C8.5 10 11.5 11.5 14.5 10Z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path
            d="M21.5 10C24 6.5 27 5.5 29.5 7.5C27.5 10 24.5 11.5 21.5 10Z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="10" r="1.4" fill="currentColor" />
        </svg>
        <span className="h-1 w-1 rounded-full bg-current opacity-70" />
      </span>

      <span
        className={`h-px flex-1 bg-gradient-to-l from-transparent ${
          isDark ? "via-gold/50 to-gold/20" : "via-gold/45 to-gold/25"
        }`}
      />
    </div>
  );
}
