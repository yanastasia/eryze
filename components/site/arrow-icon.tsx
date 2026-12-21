import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

type ArrowIconProps = { direction?: "up-right" | "right" | "left" | "down"; className?: string };
export function ArrowIcon({ direction = "up-right", className = "" }: ArrowIconProps) {
  const Icon = direction === "left" ? ArrowLeft : direction === "right" ? ArrowRight : direction === "down" ? ArrowDown : ArrowUpRight;
  return <Icon aria-hidden="true" focusable="false" className={`eryze-arrow-icon ${className}`} strokeWidth={1.5} />;
}
