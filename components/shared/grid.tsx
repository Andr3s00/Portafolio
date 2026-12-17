import type { ComponentProps, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type GridElement =
  | "div"
  | "ol"
  | "ul"
  | "li"
  | "section"
  | "article";

const gridColumns = "grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12";

type GridProps = HTMLAttributes<HTMLElement> & {
  as?: GridElement;
};

export function Grid({
  as: Component = "div",
  className,
  ...props
}: GridProps) {
  return <Component className={cn(gridColumns, className)} {...props} />;
}

type GridFrameProps = {
  children: ReactNode;
  className?: string;
  frameClassName?: string;
  bordered?: boolean;
};

export function GridFrame({
  children,
  className,
  frameClassName,
  bordered = true,
}: GridFrameProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[var(--grid-max-width)] px-3 md:px-5",
        className
      )}
    >
      <div
        className={cn(
          bordered && "border-x border-grid-line",
          frameClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}

type GridSectionProps = ComponentProps<"section"> & {
  frameClassName?: string;
  borderedFrame?: boolean;
};

export function GridSection({
  children,
  className,
  frameClassName,
  borderedFrame = true,
  ...props
}: GridSectionProps) {
  return (
    <section className={cn("border-b border-grid-line", className)} {...props}>
      <GridFrame frameClassName={frameClassName} bordered={borderedFrame}>
        {children}
      </GridFrame>
    </section>
  );
}
