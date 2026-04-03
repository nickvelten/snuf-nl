import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  onClick?: () => void;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-snuf-orange text-white hover:bg-snuf-brown transition-colors",
  secondary: "border-2 border-snuf-brown text-snuf-brown hover:bg-snuf-brown hover:text-white transition-colors",
  ghost: "text-snuf-brown hover:text-snuf-orange transition-colors",
};

export function Button({ children, href, variant = "primary", className = "", onClick }: ButtonProps) {
  const styles = `inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold text-sm ${variantStyles[variant]} ${className}`;

  if (href) {
    return <Link href={href} className={styles}>{children}</Link>;
  }

  return <button onClick={onClick} className={styles}>{children}</button>;
}
