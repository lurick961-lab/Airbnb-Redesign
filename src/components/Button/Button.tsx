import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import googleMark from "./google.png";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "outline" | "tertiary";
export type ButtonSize = "l" | "m" | "s";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Type */
  variant?: ButtonVariant;
  /** Figma: Size */
  size?: ButtonSize;
  /** Figma: Has icon */
  hasIcon?: boolean;
  fullWidth?: boolean;
  loading?: boolean;
  children?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "m", hasIcon = false, fullWidth = false, loading = false, disabled, className, children, type = "button", ...rest },
  ref,
) {
  const classes = [
    "ds-button",
    `ds-button--${variant}`,
    `ds-button--${size}`,
    fullWidth && "ds-button--full",
    loading && "ds-button--loading",
    hasIcon && "ds-button--hasicon",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    // type 기본값이 submit 이면 form 안의 모든 버튼이 제출 버튼이 된다.
    <button ref={ref} type={type} className={classes} data-testid="ds-button" {...rest} disabled={disabled || loading} aria-busy={loading || rest["aria-busy"]}>
      {hasIcon && variant === "secondary" && !loading && !disabled && (
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M8 10.1333C9.17821 10.1333 10.1333 9.17821 10.1333 8C10.1333 6.82179 9.17821 5.86667 8 5.86667C6.82179 5.86667 5.86667 6.82179 5.86667 8C5.86667 9.17821 6.82179 10.1333 8 10.1333Z" />
          <path d="M6 1.33333L4.78 2.66667H2.66667C1.93333 2.66667 1.33333 3.26667 1.33333 4V12C1.33333 12.7333 1.93333 13.3333 2.66667 13.3333H13.3333C14.0667 13.3333 14.6667 12.7333 14.6667 12V4C14.6667 3.26667 14.0667 2.66667 13.3333 2.66667H11.22L10 1.33333H6ZM8 11.3333C6.16 11.3333 4.66667 9.84 4.66667 8C4.66667 6.16 6.16 4.66667 8 4.66667C9.84 4.66667 11.3333 6.16 11.3333 8C11.3333 9.84 9.84 11.3333 8 11.3333Z" />
        </svg>
      )}
      {hasIcon && variant === "tertiary" && !loading && !disabled && (
        <span className="ds-button__mark" aria-hidden="true"><img src={googleMark} alt="" /></span>
      )}
      <span className={loading ? "ds-button__accessible-label" : undefined}>{children}</span>
      {loading && (
        <svg aria-hidden="true" width="36" height={variant === "tertiary" && size === "s" ? 12 : 8} viewBox={variant === "tertiary" && size === "s" ? "0 0 36 12" : "0 0 36 8"} fill="currentColor">
          <circle className="ds-button__first-dot" cx="4" cy="4" r="4" />
          <circle cx="18" cy="4" r="4" /><circle cx="32" cy="4" r="4" />
        </svg>
      )}
    </button>
  );
});
