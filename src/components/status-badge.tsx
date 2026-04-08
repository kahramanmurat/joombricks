type StatusBadgeProps = {
  status: "live" | "building" | "coming-soon";
};

const statusConfig = {
  live: {
    label: "Live",
    className: "bg-green-500/20 text-green-400 border-green-500/30",
  },
  building: {
    label: "Building",
    className: "bg-gold/20 text-gold border-gold/30",
  },
  "coming-soon": {
    label: "Coming Soon",
    className: "bg-text-secondary/20 text-text-secondary border-text-secondary/30",
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={`text-xs font-medium px-2 py-0.5 rounded-full border ${config.className}`}
    >
      {config.label}
    </span>
  );
}
