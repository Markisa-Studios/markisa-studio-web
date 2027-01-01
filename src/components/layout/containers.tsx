import * as React from "react";
import { Container } from "@/components/ui/section";

export interface MainContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function MainContainer({ className, children, ...props }: MainContainerProps) {
  return (
    <div className={["mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12", className].join(" ").trim()} {...props}>
      {children}
    </div>
  );
}

export interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function PageContainer({ className, children, ...props }: PageContainerProps) {
  return (
    <div className={["mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12", className].join(" ").trim()} {...props}>
      {children}
    </div>
  );
}
