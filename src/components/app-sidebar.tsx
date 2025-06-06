"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Home, User } from "lucide-react";
import Image from "next/image";
import {
  LuBotMessageSquare,
  LuChartNoAxesCombined,
  LuFacebook,
  LuGalleryVerticalEnd,
  LuInstagram,
} from "react-icons/lu";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const overviewItems = [
  {
    title: "Beranda",
    url: "/dashboard",
    icon: Home,
  },
];

const socialMediaItems = [
  {
    title: "Instagram",
    url: "/dashboard/instagram",
    icon: LuInstagram,
  },
  {
    title: "Facebook",
    url: "/dashboard/facebook",
    icon: LuFacebook,
  },
];

const konsulinAiItems = [
  {
    title: "Konten Kreator",
    url: "/dashboard/creator",
    icon: LuGalleryVerticalEnd,
  },
  {
    title: "Analisis Kompetitor",
    url: "/dashboard/competitor",
    icon: LuChartNoAxesCombined,
  },
  {
    title: "Konsulin AI Chat",
    url: "/dashboard/chat",
    icon: LuBotMessageSquare,
  },
];

const accountItems = [
  {
    title: "Akun",
    url: "/dashboard/account",
    icon: User,
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  const isActive = (url: string) => pathname === url;

  return (
    <Sidebar>
      <SidebarHeader>
        <SidebarMenuButton className="flex justify-center font-bold text-xl">
          <Image alt="Logo web" src="/logo.png" width={30} height={10} />
          KONSULIN
        </SidebarMenuButton>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Ringkasan</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {overviewItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className={cn(
                      "flex items-center gap-2 px-3 py-2 rounded-md transition-colors",
                      isActive(item.url)
                        ? "bg-primary/70 hover:bg-primary/80 text-foreground font-semibold"
                        : "hover:bg-muted/70 text-muted-foreground"
                    )}
                  >
                    <a href={item.url}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Media Sosial</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {socialMediaItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className={cn(
                      "flex items-center gap-2 px-3 py-2 rounded-md transition-colors",
                      isActive(item.url)
                        ? "bg-primary/70 hover:bg-primary/80 text-foreground font-semibold"
                        : "hover:bg-muted/70 text-muted-foreground"
                    )}
                  >
                    <a href={item.url}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Konsulin AI</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {konsulinAiItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className={cn(
                      "flex items-center gap-2 px-3 py-2 rounded-md transition-colors",
                      isActive(item.url)
                        ? "bg-primary/70 hover:bg-primary/80 text-foreground font-semibold"
                        : "hover:bg-muted/70 text-muted-foreground"
                    )}
                  >
                    <a href={item.url}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Akun</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {accountItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className={cn(
                      "flex items-center gap-2 px-3 py-2 rounded-md transition-colors",
                      isActive(item.url)
                        ? "bg-primary/70 hover:bg-primary/80 text-foreground font-semibold"
                        : "hover:bg-muted/70 text-muted-foreground"
                    )}
                  >
                    <a href={item.url}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
