"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
    { label: "Home", href: "/" },
    { label: "Watch", href: "/watch" },
    { label: "Events", href: "/events" },
    { label: "Visit", href: "/visit" },
    { label: "Give", href: "/give" },
    { label: "Prayer", href: "/prayer" },
    { label: "Contact", href: "/contact" },
];

export function PublicNavbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/60">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo / Brand */}
                    <Link href="/" className="flex items-center space-x-2">
                        <span className="text-xl font-bold font-sans tracking-tighter text-white">
                            CCC
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex md:items-center md:space-x-6">
                        {NAV_ITEMS.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-church-red",
                                    pathname === item.href ? "text-church-red" : "text-white/80"
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <Link href="/members">
                            <Button variant="outline" size="sm" className="ml-4">
                                Members
                            </Button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-white hover:text-church-red transition-colors"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="md:hidden border-t border-white/10 bg-black">
                    <div className="container mx-auto px-4 py-4 space-y-4">
                        {NAV_ITEMS.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className={cn(
                                    "block text-lg font-medium transition-colors hover:text-church-red",
                                    pathname === item.href ? "text-church-red" : "text-white/80"
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <div className="pt-4 border-t border-white/10">
                            <Link href="/members" onClick={() => setIsOpen(false)}>
                                <Button variant="outline" className="w-full">
                                    Members Portal
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
