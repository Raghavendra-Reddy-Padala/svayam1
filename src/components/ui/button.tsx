import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  // Base classes: added "group" and "relative overflow-hidden" to support the fill effect
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 font-body tracking-wide group relative overflow-hidden",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        // The Interactive Variant with the specific fill animation styles
        interactive: "bg-[#F1F1F1] text-black hover:text-white transform hover:scale-105 hover:shadow-lg",
        // Your existing brand variants
        royal: "bg-secondary text-secondary-foreground hover:bg-navy-light border-0 uppercase tracking-widest",
        gold: "bg-gradient-to-r from-gold-dark via-gold to-gold-dark text-secondary hover:shadow-lg hover:shadow-gold/30 uppercase tracking-widest border-0",
        "royal-outline": "border-2 border-gold bg-transparent text-gold hover:bg-gold hover:text-secondary uppercase tracking-widest",

    hero: "bg-gold text-secondary hover:bg-gold-light uppercase tracking-widest text-base px-8 py-6 shadow-lg hover:shadow-gold/40 transition-all duration-300",
    "hero-outline": "border-2 border-white bg-transparent text-white hover:bg-white hover:text-secondary uppercase tracking-widest",
      },
      size: {
        default: "h-12 px-6 py-2",
        sm: "h-9 px-4",
        lg: "h-14 px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    const isInteractive = variant === "interactive";

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {/* 1. FILL ANIMATION LAYER */}
        {isInteractive && (
          <div className="absolute inset-0 z-0 bg-[#103e31] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
        )}

        {/* 2. BUTTON TEXT */}
        <span className={cn(
          "relative z-10 transition-colors duration-300",
          isInteractive ? "mr-3" : ""
        )}>
          {children}
        </span>

        {/* 3. ANIMATED ARROW */}
        {isInteractive && (
          <div className="relative z-10 bg-[#103e31] group-hover:bg-white rounded-full p-1.5 transition-all duration-300 ease-out group-hover:translate-x-1">
            <ArrowRight className="w-4 h-4 text-white group-hover:text-[#103e31] transition-all duration-300 ease-out group-hover:rotate-[-45deg]" />
          </div>
        )}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };