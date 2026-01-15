import { cn } from "@/lib/utils";

interface TypographyProps extends React.HTMLAttributes<HTMLElement> { }

export function H1({ className, children, ...props }: TypographyProps) {
    return (
        <h1
            className={cn(
                "scroll-m-20 text-4xl font-bold tracking-tight lg:text-5xl font-sans",
                className
            )}
            {...props}
        >
            {children}
        </h1>
    );
}

export function H2({ className, children, ...props }: TypographyProps) {
    return (
        <h2
            className={cn(
                "scroll-m-20 pb-2 text-3xl font-bold tracking-tight first:mt-0 font-sans",
                className
            )}
            {...props}
        >
            {children}
        </h2>
    );
}

export function H3({ className, children, ...props }: TypographyProps) {
    return (
        <h3
            className={cn(
                "scroll-m-20 text-2xl font-bold tracking-tight font-sans",
                className
            )}
            {...props}
        >
            {children}
        </h3>
    );
}

export function P({ className, children, ...props }: TypographyProps) {
    return (
        <p
            className={cn("leading-7 [&:not(:first-child)]:mt-6 font-sans font-medium", className)}
            {...props}
        >
            {children}
        </p>
    );
}

export function Scripture({ className, children, ...props }: TypographyProps) {
    return (
        <blockquote
            className={cn(
                "mt-6 border-l-2 border-church-red pl-6 italic font-serif text-xl",
                className
            )}
            {...props}
        >
            {children}
        </blockquote>
    );
}
