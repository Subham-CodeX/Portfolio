export default function SectionTitle({
  title,
  subtitle,
  eyebrow,
  underline = true,
  align = "left",
  size = "lg",
  as: Heading = "h2",
  className = "",
}) {
  const alignment =
    align === "center"
      ? "items-center text-center"
      : "items-start text-left";

  const sizes = {
    sm: "text-xl sm:text-2xl",
    md: "text-2xl sm:text-3xl",
    lg: "text-3xl sm:text-4xl",
  };

  return (
    <div
      className={`
        mb-7 flex flex-col gap-3
        ${alignment}
        ${className}
      `}
    >
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          {eyebrow}
        </span>
      )}

      <Heading
        className={`
          font-heading
          font-bold
          tracking-tight
          text-heading
          ${sizes[size] || sizes.lg}
        `}
      >
        {title}
      </Heading>

      {underline && (
        <div
          aria-hidden="true"
          className="section-underline"
        />
      )}

      {subtitle && (
        <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
