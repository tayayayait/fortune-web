"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, User } from "lucide-react";

const CALL_NAV_ITEMS = [
    { label: "홈", href: "/" },
    { label: "신년운세", href: "/newyear" },
    { label: "궁합", href: "/compatibility" },
    { label: "종합사주", href: "/general" },
];

export function Header() {
    const pathname = usePathname();

    return (
        <header className="sticky top-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/5">
            {/* Top Bar */}
            <div className="h-14 flex items-center justify-between px-4">
                <Link href="/" className="text-xl font-bold tracking-tighter text-white">
                    UMG<span className="text-primary">.</span>KR
                </Link>
                <div className="flex items-center gap-4">
                    <Link href="/login" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
                        <User className="w-6 h-6" />
                    </Link>
                </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="flex overflow-x-auto scrollbar-hide border-b border-white/5">
                {CALL_NAV_ITEMS.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex-1 min-w-[80px] text-center py-3 text-sm transition-colors relative",
                                isActive ? "text-primary font-bold" : "text-gray-400 hover:text-gray-200"
                            )}
                        >
                            {item.label}
                            {isActive && (
                                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary shadow-[0_0_10px_rgba(252,205,42,0.5)]" />
                            )}
                        </Link>
                    );
                })}
            </nav>
        </header>
    );
}
