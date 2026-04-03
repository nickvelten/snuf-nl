type CalloutType = "tip" | "warning" | "info";

interface CalloutBoxProps {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
}

const calloutStyles: Record<CalloutType, { bg: string; border: string; icon: string }> = {
  tip: { bg: "bg-snuf-green/5", border: "border-snuf-green", icon: "💡" },
  warning: { bg: "bg-snuf-orange/5", border: "border-snuf-orange", icon: "⚠️" },
  info: { bg: "bg-snuf-brown/5", border: "border-snuf-brown", icon: "ℹ️" },
};

export function CalloutBox({ type = "tip", title, children }: CalloutBoxProps) {
  const styles = calloutStyles[type];

  return (
    <div className={`${styles.bg} border-l-4 ${styles.border} rounded-r-xl p-4 my-6`}>
      {title && (
        <p className="font-semibold mb-1">
          <span className="mr-2">{styles.icon}</span>
          {title}
        </p>
      )}
      <div className="text-snuf-brown-dark/80">{children}</div>
    </div>
  );
}
