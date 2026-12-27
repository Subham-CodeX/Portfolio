export default function TechBadge({
  children,
  icon: Icon,
  variant = "gold",
  className = "",
}) {
  const variants = {
    gold: `
      border-primary/15
      bg-primary/5
      text-primary
    `,

    neutral: `
      border-border
      bg-card
      text-muted
    `,
  };

  return (
    <span
      className={`
        inline-flex
        items-center
        gap-2
        rounded-lg
        border
        px-3
        py-1.5
        text-xs
        font-medium
        transition-colors
        duration-300
        hover:border-primary/40
        hover:text-primary
        ${variants[variant] || variants.gold}
        ${className}
      `}
    >
      {Icon && (
        <Icon size={14} aria-hidden="true" />
      )}

      {children}
    </span>
  );
}
