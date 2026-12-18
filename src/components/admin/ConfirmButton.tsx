"use client";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  message?: string;
  confirm?: string;
  children?: ReactNode;
};

export function ConfirmButton({ message, confirm, children, onClick, ...rest }: Props) {
  return (
    <button
      type="submit"
      {...rest}
      onClick={(e) => {
        if (!window.confirm(message ?? confirm ?? "Are you sure?")) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
      }}
    >
      {children}
    </button>
  );
}
export default ConfirmButton;
