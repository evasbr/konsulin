"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { cn } from "@/lib/utils"; // helper classNames
import { useRouter } from "next/navigation";

const platforms = [
  { key: "instagram", label: "Instagram", icon: Instagram },
  { key: "facebook", label: "Facebook", icon: Facebook },
  { key: "twitter", label: "Twitter", icon: Twitter },
] as const;

const purposesList = ["Promosi", "Jualan", "Edukasi", "Testimoni"] as const;
type Purpose = (typeof purposesList)[number];

const formSchema = z.object({
  username: z.string().min(1, "Username wajib diisi"),
  profileUrl: z.string().url("Link profil harus valid"),
  purposes: z.array(z.enum(purposesList)).min(1, "Pilih minimal satu tujuan"),
});

type FormSchema = z.infer<typeof formSchema>;

export default function SocialMediaPage() {
  const router = useRouter();

  const [selectedPlatform, setSelectedPlatform] = useState<null | string>(null);
  const [socialMediaData, setSocialMediaData] = useState<
    Record<string, FormSchema>
  >({});

  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      profileUrl: "",
      purposes: [],
    },
  });

  const openModal = (platform: string) => {
    setSelectedPlatform(platform);
    const existing = socialMediaData[platform];
    console.log(existing);
    if (existing) {
      form.reset(existing);
    } else {
      form.reset({
        username: "",
        profileUrl: "",
        purposes: [],
      });
    }
  };

  const closeModal = () => {
    setSelectedPlatform(null);
  };

  const onSubmit = (data: FormSchema) => {
    if (!selectedPlatform) return;

    setSocialMediaData((prev) => ({
      ...prev,
      [selectedPlatform]: data, // overwrite data lama kalau ada
    }));

    closeModal();
  };

  return (
    <main className="w-full p-10 max-w-3xl mx-auto">
      <p className="text-yellow-600 text-xs md:text-sm font-semibold mb-5">
        3 dari 3
      </p>
      <h1 className="font-black text-2xl mb-1">
        Daftarkan sosial media bisnismu
      </h1>
      <p className="text-gray-700 mb-10">
        Jika kamu sudah punya akun sosial media bisnis, kamu bisa langsung
        daftarkan di sini.
      </p>

      <p className="font-semibold mb-5">Pilih sosial media Anda</p>
      <div className="flex flex-col gap-3 mb-6">
        {platforms.map(({ key, label, icon: Icon }) => (
          <Button
            key={key}
            onClick={() => openModal(key)}
            className={cn(
              "w-full",
              socialMediaData[key] && "bg-green-100 border-green-400"
            )}
            variant="outline"
            size="lg"
          >
            <Icon className="mr-2" />
            {label}
          </Button>
        ))}
      </div>

      <p className="mb-4">
        Kamu juga bisa lewati dulu langkah ini dan mendaftarkan sosial media
        kapan saja nanti ✨
      </p>
      <Button
        onClick={() => router.replace("/dashboard")}
        className="w-full"
        size={"lg"}
        variant={"default"}
      >
        Selesai
      </Button>

      {/* Modal */}
      <Dialog
        open={!!selectedPlatform}
        onOpenChange={(open) => !open && closeModal()}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Isi Detail Sosial Media</DialogTitle>
          </DialogHeader>

          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4 mt-4"
          >
            <div>
              <Label className="mb-2">Username</Label>
              <Input {...form.register("username")} placeholder="@namabisnis" />
              <p className="text-red-500 text-sm">
                {form.formState.errors.username?.message}
              </p>
            </div>

            <div>
              <Label className="mb-2">Link Profil</Label>
              <Input
                {...form.register("profileUrl")}
                placeholder="https://instagram.com/namabisnis"
              />
              <p className="text-red-500 text-sm">
                {form.formState.errors.profileUrl?.message}
              </p>
            </div>

            <div>
              <Label className="block mb-2">Tujuan Penggunaan</Label>
              {purposesList.map((purpose) => (
                <div key={purpose} className="flex items-center space-x-2">
                  <Checkbox
                    className="mb-2"
                    id={purpose}
                    value={purpose}
                    checked={form.watch("purposes")?.includes(purpose)}
                    onCheckedChange={(checked) => {
                      const current = form.getValues("purposes") || [];
                      const newValue = checked
                        ? [...current, purpose]
                        : current.filter((item) => item !== purpose);
                      form.setValue("purposes", newValue as Purpose[]);
                    }}
                  />
                  <label htmlFor={purpose} className="text-sm">
                    {purpose}
                  </label>
                </div>
              ))}
            </div>

            <Button type="submit" className="w-full mt-4">
              Simpan
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </main>
  );
}
