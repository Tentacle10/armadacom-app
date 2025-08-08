"use client";

import React, { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type BaseProps = {
  label?: string | ReactNode;
  className?: string;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
};

type ButtonAsButton = BaseProps & {
  onClick?: () => void;
  href?: never; // tidak boleh ada href kalau button
  target?: never;
  type?: "button" | "submit" | "reset";
};

type ButtonAsLink = BaseProps & {
  href: string;
  target?: string;
  onClick?: never;
};

type Props = ButtonAsButton | ButtonAsLink;

const Button = ({ label, className, startIcon, endIcon, ...rest }: Props) => {
  const classes = twMerge(
    "h-full rounded-full px-5 py-2 transition-colors cursor-pointer bg-primary text-white hover:bg-primary/80 shadow-[0_0px_6px_-3px_rgba(0,0,0,1)] flex gap-2 items-center justify-center select-none",
    className
  );

  if ("href" in rest && rest.href) {
    // Render sebagai link
    return (
      <a {...rest} className={classes}>
        <div>{startIcon}</div>
        <div>{label}</div>
        <div>{endIcon}</div>
      </a>
    );
  }

  // Render sebagai button
  return (
    <button {...rest} className={classes}>
      <div>{startIcon}</div>
      <div>{label}</div>
      <div>{endIcon}</div>
    </button>
  );
};

export default Button;
