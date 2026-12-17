import { GridFrame } from "@/components/shared/grid";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <GridFrame bordered={false}>
      <div className={cn("grid-gutter", className)}>{children}</div>
    </GridFrame>
  );
}
