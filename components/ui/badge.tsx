import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#F1F5F9] text-[#64748B]",
        primary: "bg-[#FA4616]/10 text-[#FA4616]",
        success: "bg-[#10B981]/10 text-[#10B981]",
        warning: "bg-[#F59E0B]/10 text-[#F59E0B]",
        danger: "bg-[#EF4444]/10 text-[#EF4444]",
        info: "bg-[#3B82F6]/10 text-[#3B82F6]",
        purple: "bg-[#8B5CF6]/10 text-[#8B5CF6]",
        outline: "border border-[#E2E8F0] text-[#64748B]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
