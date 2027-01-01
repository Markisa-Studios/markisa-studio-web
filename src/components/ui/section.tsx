import * as React from "react";

interface SectionLabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  children?: React.ReactNode;
}

export function SectionLabel({
  className,
  children,
  ...props
}: SectionLabelProps) {
  return (
    <span
      className={[
        "flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </span>
  );
}

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4";
  children?: React.ReactNode;
}

export function SectionHeading({
  as = "h2",
  className,
  children,
  ...props
}: SectionHeadingProps) {
  const Comp = as;
  return (
    <Comp
      className={[
        "mb-2 font-space-grotesk text-3xl font-medium leading-[1.1] tracking-[-0.05em] text-text sm:text-4xl",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </Comp>
  );
}

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  readingWidth?: boolean;
}

export function Container({
  className,
  children,
  readingWidth = false,
  ...props
}: ContainerProps) {
  return (
    <div
      className={[
        "mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12",
        readingWidth ? "max-w-[760px]" : "",
        className,
      ].join(" ").trim()}
      {...props}
    >
      {children}
    </div>
  );
}
