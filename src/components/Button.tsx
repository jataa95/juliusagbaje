import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "solid" | "ghost" | "light";

/** Inner markup shared by every button: label + round arrow chip. */
export function BtnInner({ children, icon = "→" }: { children: ReactNode; icon?: string }) {
  return (
    <>
      <span className="btn-label">{children}</span>
      <span className="btn-icon" aria-hidden>
        <span>{icon}</span>
        <span>{icon}</span>
      </span>
    </>
  );
}

export const btnClass = (variant: Variant = "solid", size?: "sm") => `btn btn-${variant}${size ? ` btn-${size}` : ""}`;

export function ButtonLink({
  variant = "solid",
  size,
  icon,
  children,
  className = "",
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; size?: "sm"; icon?: string }) {
  return (
    <a className={`${btnClass(variant, size)} ${className}`} {...rest}>
      <BtnInner icon={icon}>{children}</BtnInner>
    </a>
  );
}
