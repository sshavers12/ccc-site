"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Home, Bell, BookOpen, User, Hash } from "lucide-react";

const SIDEBAR_ITEMS = [
    { label: "Dashboard", href: "/members/home", icon: Home },
    { label: "Announcements", href: "/members/announcements", icon: Bell },
    { label: "Resources", href: "/members/resources", icon: BookOpen },
    { label: "Prayer", href: "/members/prayer", icon: Hash },
    { label: "Profile", href: "/members/profile", icon: User },
];

export function MembersSidebar() {
    const pathname = usePathname();

    return (
        <div className="hidden border-r border-white/10 bg-neutral-950/50 md:block md:w-64 lg:w-72">
            <div className="flex h-16 items-center px-6 border-b border-white/10">
                <Link href="/" className="font-bold font-sans text-xl tracking-tight">CCC Members</Link>
            </div>
            <div className="flex flex-col space-y-1 py-4">
                {SIDEBAR_ITEMS.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            "flex items-center space-x-3 border-l-2 px-6 py-3 text-sm font-medium transition-colors hover:bg-white/5",
                            pathname.startsWith(item.href)
                                ? "border-church-red bg-white/5 text-church-red"
                                : "border-transparent text-neutral-400 hover:text-white"
                        )}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </Link>
                ))}
                <div className="px-6 pt-8">
                    <Link href="/" className="text-xs text-neutral-500 hover:text-white transition-colors">
                        &larr; Back to Public Site
                    </Link>
                </div>
            </div>
        </div>
    );
}
