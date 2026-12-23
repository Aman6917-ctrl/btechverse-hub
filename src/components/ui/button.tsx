import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-[background-color,border-color,color,box-shadow,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "relative overflow-hidden before:pointer-events-none before:absolute before:inset-y-0 before:-left-1/3 before:w-1/4 before:-skew-x-12 before:bg-white/35 before:opacity-0 before:transition-none hover:before:animate-[btn-shine_0.9s_ease-out] bg-primary text-primary-foreground rounded-full shadow-sm hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground rounded-full shadow-sm hover:bg-destructive/90",
        outline: "border border-foreground/25 bg-transparent text-foreground rounded-full hover:bg-foreground hover:text-background hover:border-foreground",
        secondary: "bg-secondary text-secondary-foreground rounded-full hover:bg-secondary/70",
        ghost: "rounded-full text-muted-foreground hover:bg-muted hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        primary: "relative overflow-hidden before:pointer-events-none before:absolute before:inset-y-0 before:-left-1/3 before:w-1/4 before:-skew-x-12 before:bg-white/35 before:opacity-0 before:transition-none hover:before:animate-[btn-shine_0.9s_ease-out] bg-primary text-primary-foreground rounded-full shadow-sm hover:bg-primary/90",
        lime: "relative overflow-hidden before:pointer-events-none before:absolute before:inset-y-0 before:-left-1/3 before:w-1/4 before:-skew-x-12 before:bg-white/35 before:opacity-0 before:transition-none hover:before:animate-[btn-shine_0.9s_ease-out] bg-accent text-accent-foreground rounded-full shadow-sm hover:bg-accent/85",
        dark: "relative overflow-hidden before:pointer-events-none before:absolute before:inset-y-0 before:-left-1/3 before:w-1/4 before:-skew-x-12 before:bg-white/35 before:opacity-0 before:transition-none hover:before:animate-[btn-shine_0.9s_ease-out] bg-foreground text-background rounded-full shadow-sm hover:bg-foreground/90",
        accent: "relative overflow-hidden before:pointer-events-none before:absolute before:inset-y-0 before:-left-1/3 before:w-1/4 before:-skew-x-12 before:bg-white/35 before:opacity-0 before:transition-none hover:before:animate-[btn-shine_0.9s_ease-out] bg-accent text-accent-foreground rounded-full shadow-sm hover:bg-accent/90",
      },
      size: {
        default: "h-10 px-5",
        sm: "h-9 px-4 text-[13px]",
        lg: "h-11 px-6 text-[15px]",
        xl: "h-12 px-8 text-base",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
