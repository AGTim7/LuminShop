"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";

// Adapted from the shadcn/ui Base Nova button. Admin styles are scoped to /admin.
export function AdminButton({
  className = "",
  variant = "primary",
  ...props
}: ButtonPrimitive.Props & { variant?: "primary" | "outline" | "ghost" }) {
  const variantClass = {
    primary: "",
    outline: " admin-button-secondary",
    ghost: " admin-button-ghost",
  }[variant];
  return (
    <ButtonPrimitive
      data-slot="button"
      className={`admin-button${variantClass} ${className}`}
      {...props}
    />
  );
}
