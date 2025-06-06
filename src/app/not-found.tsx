"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function DashboardHome() {
  const router = useRouter();
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-1">
          Kayaknya kamu tersesat deh :(
        </h1>
        <p className="font-semibold mb-4">Kembali ke home yuk</p>
        <Button onClick={() => router.replace("/dashboard")}>
          Balik ke home
        </Button>
      </div>
    </div>
  );
}
