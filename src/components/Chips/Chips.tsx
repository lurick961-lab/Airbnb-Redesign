import { forwardRef, type ButtonHTMLAttributes } from "react";
import "./Chips.css";

export interface ChipsProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
}

export const Chips = forwardRef<HTMLButtonElement, ChipsProps>(function Chips(
  { selected = false, type = "button", className, ...props }, ref,
) {
  return <button {...props} type={type} ref={ref} aria-pressed={selected}
    data-testid="ds-chips" className={["ds-chips", className].filter(Boolean).join(" ")} />;
});
