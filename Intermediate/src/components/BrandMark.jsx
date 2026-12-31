export default function BrandMark({ tone = 'dark', size = 'md', showTagline = false }) {
  const isLight = tone === 'light'
  const textColor = isLight ? 'text-ivory' : 'text-forest'
  const accentColor = isLight ? '#D8BE90' : '#C5A46D'
  const wordSize =
    size === 'lg'
      ? 'text-2xl sm:text-3xl tracking-[0.34em]'
      : size === 'sm'
      ? 'text-lg tracking-[0.28em]'
      : 'text-xl sm:text-[23px] tracking-[0.32em]'

  return (
    <span className={`inline-flex flex-col items-center leading-none select-none ${textColor}`}>
      <span className="inline-flex items-center gap-2.5">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle cx="12" cy="12" r="10.2" stroke={accentColor} strokeWidth="0.9" />
          <path
            d="M12 4.5C9.4 9.5 7.5 13 7.5 15.2a4.5 4.5 0 0 0 9 0C16.5 13 14.6 9.5 12 4.5Z"
            stroke="currentColor"
            strokeWidth="1.05"
          />
          <circle cx="12" cy="15" r="1.15" fill={accentColor} />
        </svg>
        <span className={`font-serif font-medium uppercase ${wordSize}`}>
          Aurelle
        </span>
      </span>
      {showTagline && (
        <span
          className={`mt-1.5 text-[9px] font-sans uppercase tracking-[0.32em] ${
            isLight ? 'text-ivory/65' : 'text-charcoal-subtle'
          }`}
        >
          Science Meets Your Skin
        </span>
      )}
    </span>
  )
}
