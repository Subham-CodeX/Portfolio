import { Link } from "react-router-dom";

const variants = {
  primary: `
    border border-transparent
    bg-primary
    text-background
    hover:bg-secondary
    hover:shadow-gold
  `,

  outline: `
    border border-primary/40
    bg-transparent
    text-primary
    hover:border-primary
    hover:bg-primary/10
  `,

  secondary: `
    border border-border
    bg-card
    text-heading
    hover:border-primary/30
    hover:text-primary
  `,

  ghost: `
    border border-transparent
    bg-transparent
    text-muted
    hover:bg-primary/5
    hover:text-primary
  `,
};

const sizes = {
  sm: "px-3 py-2 text-xs",
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3.5 text-base",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  icon: Icon,
  iconPosition = "left",
  className = "",
  href,
  to,
  external = false,
  disabled = false,
  type = "button",
  ...props
}) {
  const classes = `
    inline-flex
    items-center
    justify-center
    gap-2
    rounded-xl
    font-semibold
    transition-all
    duration-300
    active:scale-[0.97]
    disabled:pointer-events-none
    disabled:opacity-50
    ${variants[variant] || variants.primary}
    ${sizes[size] || sizes.md}
    ${className}
  `;

  const content = (
    <>
      {Icon && iconPosition === "left" && (
        <Icon size={18} aria-hidden="true" />
      )}

      {children}

      {Icon && iconPosition === "right" && (
        <Icon size={18} aria-hidden="true" />
      )}
    </>
  );

  if (disabled && (to || href)) {
    return (
      <span
        role="link"
        aria-disabled="true"
        className={`${classes} opacity-50 cursor-not-allowed`}
      >
        {content}
      </span>
    );
  }

  if (to) {
    return (
      <Link
        to={to}
        className={classes}
        {...props}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={
          external
            ? "noopener noreferrer"
            : undefined
        }
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={classes}
      {...props}
    >
      {content}
    </button>
  );
}
