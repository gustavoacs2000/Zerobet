import type { ButtonHTMLAttributes } from "react";

export function PrimaryButton({
  className = "",
  variant = "primary",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "quiet" | "danger";
}) {
  const classes = {
    primary: "bg-calm text-white hover:brightness-95",
    secondary: "bg-calm-soft text-calm hover:bg-calm-soft/80",
    quiet: "border border-line bg-white text-ink hover:bg-paper",
    danger: "bg-coral text-white hover:brightness-95"
  }[variant];

  return (
    <button
      {...props}
      className={`min-h-11 rounded-md px-4 py-3 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${classes} ${className}`}
    />
  );
}
