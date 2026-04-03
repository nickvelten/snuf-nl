import Link from "next/link";

interface TagProps {
  children: React.ReactNode;
  href?: string;
  color?: string;
}

export function Tag({ children, href, color = "snuf-orange" }: TagProps) {
  const styles = `inline-block px-3 py-1 rounded-full text-xs font-semibold bg-${color}/10 text-${color}`;

  if (href) {
    return <Link href={href} className={`${styles} hover:bg-${color}/20 transition-colors`}>{children}</Link>;
  }

  return <span className={styles}>{children}</span>;
}
