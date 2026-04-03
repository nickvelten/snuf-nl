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
      {/* Main pad — heart-shaped */}
      <path
        d="M32 52c-8 0-16-6-16-14 0-6 4-10 8-12 2-1 5-2 8-2s6 1 8 2c4 2 8 6 8 12 0 8-8 14-16 14z"
        fill="currentColor"
      />
      {/* Toes with more organic shape */}
      <ellipse cx="16" cy="26" rx="6.5" ry="8" fill="currentColor" transform="rotate(-15 16 26)" />
      <ellipse cx="30" cy="19" rx="6" ry="8.5" fill="currentColor" transform="rotate(-3 30 19)" />
      <ellipse cx="44" cy="21" rx="6" ry="8" fill="currentColor" transform="rotate(8 44 21)" />
      <ellipse cx="52" cy="33" rx="5.5" ry="7" fill="currentColor" transform="rotate(25 52 33)" />
      {/* Extra detail — small highlight on main pad */}
      <ellipse cx="32" cy="43" rx="6" ry="4" fill="currentColor" opacity="0.15" />
    </svg>
  );
}

/** Full brand logo with dog silhouette + text */
export function SnufBrandLogo({
  className = "",
  size = 36,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size * 1.1}
      height={size}
      viewBox="0 0 70 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Dog head silhouette */}
      {/* Ear left */}
      <path
        d="M12 22c-2-8 0-16 4-20 2-2 4-1 5 1 1 3 0 8-1 12l-2 7h-6z"
        fill="currentColor"
        opacity="0.9"
      />
      {/* Ear right */}
      <path
        d="M48 22c2-8 0-16-4-20-2-2-4-1-5 1-1 3 0 8 1 12l2 7h6z"
        fill="currentColor"
        opacity="0.9"
      />
      {/* Head */}
      <ellipse cx="30" cy="30" rx="22" ry="20" fill="currentColor" />
      {/* Snout */}
      <ellipse cx="30" cy="40" rx="12" ry="10" fill="currentColor" />
      {/* Snout bridge lighter */}
      <ellipse cx="30" cy="36" rx="8" ry="6" fill="currentColor" opacity="0.8" />
      {/* Nose */}
      <ellipse cx="30" cy="38" rx="5" ry="3.5" fill="white" opacity="0.25" />
      <ellipse cx="30" cy="37.5" rx="3.5" ry="2.5" fill="white" opacity="0.15" />
      {/* Eyes */}
      <circle cx="21" cy="27" r="3.5" fill="white" opacity="0.3" />
      <circle cx="39" cy="27" r="3.5" fill="white" opacity="0.3" />
      <circle cx="21.5" cy="27" r="2" fill="white" opacity="0.15" />
      <circle cx="39.5" cy="27" r="2" fill="white" opacity="0.15" />
      {/* Tongue hint */}
      <ellipse cx="30" cy="48" rx="3" ry="5" fill="currentColor" opacity="0.6" />
      {/* Collar */}
      <rect x="14" y="48" width="32" height="4" rx="2" fill="currentColor" opacity="0.4" />
      {/* Collar tag */}
      <circle cx="30" cy="54" r="4" fill="currentColor" opacity="0.5" />
      <circle cx="30" cy="54" r="2.5" fill="currentColor" opacity="0.2" />
    </svg>
  );
}
