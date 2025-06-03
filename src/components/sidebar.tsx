// components/sidebar.tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "Beranda", icon: "🏠" },
  { href: "/dashboard/settings", label: "Pengaturan", icon: "⚙️" },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const pathname = usePathname();

  return (
    <div
      className={cn(
        "h-screen bg-gray-100 border-r transition-all duration-300",
        isOpen ? "w-64" : "w-16"
      )}
    >
      <div className="p-2 border-b">
        <Button
          variant="outline"
          className="w-full"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "Tutup" : "☰"}
        </Button>
      </div>
      <nav className="mt-4 flex flex-col gap-1 px-2">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <Button
              variant={pathname === item.href ? "secondary" : "ghost"}
              className="w-full justify-start"
            >
              <span className="mr-2">{item.icon}</span>
              {isOpen && item.label}
            </Button>
          </Link>
        ))}
      </nav>
    </div>
  );
}
