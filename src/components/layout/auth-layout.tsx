"use client";

import Image from "next/image";

interface AuthLayoutProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export default function AuthLayout({
  title,
  description,
  children,
}: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen bg-muted">
      {/* Gambar hanya muncul di layar besar */}
      <div className="relative hidden lg:block lg:flex-1">
        <Image
          src="/login-bg.png"
          alt="Background login"
          fill
          className="object-cover"
        />
        <p className="text-white z-10 absolute top-4 left-4 text-2xl font-semibold">
          Konsulin
        </p>

        <div className="text-white z-10 absolute bottom-4 left-4 max-w-md">
          <p className="text-3xl font-semibold mb-2">
            Selamat Datang di <span className="text-primary">Konsulin</span>!
          </p>
          <p className="text-lg">
            Bantu bisnismu tumbuh dengan cara yang lebih cerdas. Pantau
            pertumbuhan sosial media-mu hanya dari satu tempat.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 bg-white p-6 flex items-center justify-center">
        <div className="w-full max-w-md">
          <div className="relative h-5 flex justify-center mb-10 items-center">
            <Image src="/logo.png" alt="Logo aplikasi" width={40} height={40} />
            <p className="font-black text-2xl ms-1">KONSULIN</p>
          </div>
          <h1 className="mb-4 text-3xl font-semibold text-center text-primary">
            {title}
          </h1>
          {description && (
            <p className="mb-8 text-center text-sm text-muted-foreground">
              {description}
            </p>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
