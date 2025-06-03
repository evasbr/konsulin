"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { Checkbox } from "@/components/ui/checkbox";

const formSchema = z.object({
  username: z.string().min(1, "Username wajib diisi"),
  link: z.string().url("Link tidak valid"),
  activities: z.array(z.string()).min(1, "Pilih minimal satu aktivitas"),
});

type FormData = z.infer<typeof formSchema>;

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: FormData) => void;
  platform: string;
};

const activityOptions = [
  "Promosi",
  "Customer Service",
  "Iklan Berbayar",
  "Konten Edukatif",
];

export default function SocialMediaModal({
  open,
  onClose,
  onSubmit,
  platform,
}: Props) {
  const [socialMediaData, setSocialMediaData] = useState<
    Record<string, FormData | undefined>
  >({});

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      link: "",
      activities: [],
    },
  });

  function handleSubmit(data: FormData) {
    if (selectedPlatform) {
      setSocialMediaData((prev) => ({ ...prev, [selectedPlatform]: data }));
    }
    setModalOpen(false);
  }

  useEffect(() => {
    if (!open) form.reset();
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Tambah {platform} Bisnis</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label>Username</label>
            <Input {...form.register("username")} />
          </div>

          <div>
            <label>Link Profil</label>
            <Input {...form.register("link")} />
          </div>

          <div>
            <label>Aktivitas</label>
            <div className="grid gap-2">
              {activityOptions.map((item) => (
                <label key={item} className="flex items-center gap-2">
                  <Checkbox
                    checked={form.watch("activities").includes(item)}
                    onCheckedChange={(checked) => {
                      const current = form.getValues("activities");
                      if (checked) {
                        form.setValue("activities", [...current, item]);
                      } else {
                        form.setValue(
                          "activities",
                          current.filter((val) => val !== item)
                        );
                      }
                    }}
                  />
                  {item}
                </label>
              ))}
            </div>
          </div>

          <Button type="submit" className="w-full">
            Simpan
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
