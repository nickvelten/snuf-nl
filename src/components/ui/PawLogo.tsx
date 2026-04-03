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
      {/* Main pad */}
      <ellipse cx="32" cy="40" rx="14" ry="12" fill="currentColor" />
      {/* Toes */}
      <ellipse cx="18" cy="24" rx="6" ry="7" fill="currentColor" transform="rotate(-10 18 24)" />
      <ellipse cx="32" cy="20" rx="6" ry="7" fill="currentColor" />
      <ellipse cx="46" cy="24" rx="6" ry="7" fill="currentColor" transform="rotate(10 46 24)" />
      <ellipse cx="11" cy="34" rx="5" ry="6" fill="currentColor" transform="rotate(-20 11 34)" />
      <ellipse cx="53" cy="34" rx="5" ry="6" fill="currentColor" transform="rotate(20 53 34)" />
    </svg>
  );
}
