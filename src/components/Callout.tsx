interface CalloutProps {
  type?: "insight" | "architecture" | "success" | "warning";
  title?: string;
  children: React.ReactNode;
}

const styles = {
  insight: {
    border: "border-moi-purple/30",
    bg: "bg-moi-purple/5",
    icon: "💡",
    titleColor: "text-moi-purple",
  },
  architecture: {
    border: "border-moi-green/30",
    bg: "bg-moi-green/5",
    icon: "🏗",
    titleColor: "text-moi-green",
  },
  success: {
    border: "border-moi-green/30",
    bg: "bg-moi-green/5",
    icon: "✅",
    titleColor: "text-moi-green",
  },
  warning: {
    border: "border-orange-400/30",
    bg: "bg-orange-400/5",
    icon: "⚠️",
    titleColor: "text-orange-400",
  },
};

export default function Callout({
  type = "insight",
  title,
  children,
}: CalloutProps) {
  const s = styles[type];
  return (
    <div className={`rounded-lg border ${s.border} ${s.bg} p-4`}>
      <div className="flex gap-3">
        <span className="text-lg shrink-0">{s.icon}</span>
        <div>
          {title && (
            <p className={`font-heading font-semibold text-sm ${s.titleColor} mb-1`}>
              {title}
            </p>
          )}
          <div className="text-sm text-zinc-300 leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}
