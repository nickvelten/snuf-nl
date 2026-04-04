interface PawLogoProps {
  className?: string;
  size?: number;
  style?: React.CSSProperties;
}

export function PawLogo({ className = "", size = 32, style }: PawLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      <path
        d="M32 52c-8 0-16-6-16-14 0-6 4-10 8-12 2-1 5-2 8-2s6 1 8 2c4 2 8 6 8 12 0 8-8 14-16 14z"
        fill="currentColor"
      />
      <ellipse cx="16" cy="26" rx="6.5" ry="8" fill="currentColor" transform="rotate(-15 16 26)" />
      <ellipse cx="30" cy="19" rx="6" ry="8.5" fill="currentColor" transform="rotate(-3 30 19)" />
      <ellipse cx="44" cy="21" rx="6" ry="8" fill="currentColor" transform="rotate(8 44 21)" />
      <ellipse cx="52" cy="33" rx="5.5" ry="7" fill="currentColor" transform="rotate(25 52 33)" />
    </svg>
  );
}

/** Clean brand logo — minimal paw icon */
export function SnufBrandLogo({
  className = "",
  size = 28,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="10" cy="8" r="4" fill="currentColor" />
      <circle cx="22" cy="8" r="4" fill="currentColor" />
      <circle cx="5" cy="17" r="3.5" fill="currentColor" />
      <circle cx="27" cy="17" r="3.5" fill="currentColor" />
      <path
        d="M16 30c-5.5 0-10-3.5-10-8.5 0-3.5 2.5-6 5-7.5 1.5-1 3.2-1.5 5-1.5s3.5.5 5 1.5c2.5 1.5 5 4 5 7.5 0 5-4.5 8.5-10 8.5z"
        fill="currentColor"
      />
    </svg>
  );
}
