"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import data from "@/data/dummy-data";
import { SocialMedia } from "@/types/type";
import { Button } from "@/components/ui/button";

export default function SocialMediaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname(); // e.g. "/facebook" or "/instagram"
  const [socialMediaData, setSocialMediaData] = useState<SocialMedia | null>(
    null
  );

  useEffect(() => {
    const pathSegment = pathname.split("/")[2];
    const media = data["social-media"].find((d) => d.type === pathSegment);
    if (media) {
      setSocialMediaData(media);
    }
  }, [pathname]);

  return socialMediaData ? (
    <>{children}</>
  ) : (
    <div className="w-full h-full flex justify-center items-center">
      <div className="flex justify-center items-center text-center flex-col gap-2">
        <h1 className="text-2xl font-semibold">
          Belum ada sosial media yang ditambahkan
        </h1>
        <p>
          Daftarkan akun sosial media anda untuk melihat performa dan insight
          kontenmu di sini!
        </p>
        <Button onClick={() => console.log("Tambah")}>
          Tambah sosial media
        </Button>
      </div>
    </div>
  );
}
