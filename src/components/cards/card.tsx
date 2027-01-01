import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

const cardVariants = cva(
  "rounded-lg border border-border bg-surface transition-colors hover:border-border/70",
  {
    variants: {
      variant: {
        default: "border-border bg-surface",
        elevated: "border-border bg-surface-elevated",
        accent: "border-accent/30 bg-surface",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  children?: React.ReactNode;
}

function Card({ className, variant, children, ...props }: CardProps) {
  return (
    <div className={cardVariants({ variant, className })} {...props}>
      {children}
    </div>
  );
}

Card.displayName = "Card";

export { Card, cardVariants };

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function CardHeader({ className, children, ...props }: CardHeaderProps) {
  return (
    <div className={["flex flex-col space-y-1.5 p-6", className].join(" ").trim()} {...props}>
      {children}
    </div>
  );
}

export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children?: React.ReactNode;
}

export function CardTitle({ className, children, ...props }: CardTitleProps) {
  return (
    <h3
      className={[
        "font-space-grotesk text-lg font-medium leading-none tracking-tight text-text",
        className,
      ].join(" ").trim()}
      {...props}
    >
      {children}
    </h3>
  );
}

export interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children?: React.ReactNode;
}

export function CardDescription({
  className,
  children,
  ...props
}: CardDescriptionProps) {
  return (
    <p
      className={["text-sm text-muted leading-6", className].join(" ").trim()}
      {...props}
    >
      {children}
    </p>
  );
}

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function CardContent({ className, children, ...props }: CardContentProps) {
  return (
    <div className={["p-6 pt-0", className].join(" ").trim()} {...props}>
      {children}
    </div>
  );
}

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function CardFooter({ className, children, ...props }: CardFooterProps) {
  return (
    <div
      className={["flex items-center p-6 pt-0", className].join(" ").trim()}
      {...props}
    >
      {children}
    </div>
  );
}
