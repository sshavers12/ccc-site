import * as React from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "default" | "outline" | "ghost" | "link" | "white";
    size?: "default" | "sm" | "lg" | "icon";
    isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "default", size = "default", isLoading, children, ...props }, ref) => {
        return (
            <button
                ref={ref}
                disabled={isLoading || props.disabled}
                className={cn(
                    "inline-flex items-center justify-center whitespace-nowrap rounded-sm text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                    {
                        // Variant: Default (Red)
                        "bg-church-red text-white hover:bg-red-700": variant === "default",

                        // Variant: White (White background, Black text - used on dark/red backgrounds)
                        "bg-white text-church-black hover:bg-gray-200": variant === "white",

                        // Variant: Outline (White border)
                        "border border-church-white/30 bg-transparent text-white hover:bg-white/10": variant === "outline",

                        // Variant: Ghost
                        "hover:bg-white/10 text-white": variant === "ghost",

                        // Variant: Link
                        "text-church-red underline-offset-4 hover:underline": variant === "link",

                        // Sizes
                        "h-10 px-4 py-2": size === "default",
                        "h-9 rounded-sm px-3": size === "sm",
                        "h-12 rounded-sm px-8 text-base": size === "lg",
                        "h-10 w-10": size === "icon",
                    },
                    className
                )}
                {...props}
            >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {children}
            </button>
        );
    }
);
Button.displayName = "Button";

export { Button };
