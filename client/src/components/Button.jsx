import { ArrowUpRight } from "lucide-react";

function Button({
  children,
  href,
  variant = "primary",
  icon = true,
  external = false,
  className = "",
}) {
  const classes = `button button-${variant} ${className}`;

  return (
    <a
      className={classes}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      <span>{children}</span>
      {icon && <ArrowUpRight size={17} />}
    </a>
  );
}

export default Button;