"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

// Enum untuk category dan digitalisasi
const categoryEnum = z.enum([
  "culinary",
  "fashion",
  "service",
  "education",
  "technology",
  "agriculture",
  "craft",
  "others",
]);

const digitalizationEnum = z.enum([
  "none",
  "self-promote-social-media",
  "with-employees-social-media",
  "big-promotion",
]);

// Schema Form
const formSchema = z.object({
  name: z.string().min(1, "Nama bisnis wajib diisi"),
  description: z.string().min(1, "Deskripsi bisnis wajib diisi"),
  category: categoryEnum,
  address: z.string().min(1, "Alamat wajib diisi"),
  product: z
    .array(
      z.object({
        product_name: z.string().min(1, "Nama produk wajib diisi"),
        description: z.string().min(1, "Deskripsi produk wajib diisi"),
        type: z.string().min(1, "Jenis produk wajib diisi"),
        price: z.number().min(1, "Harga wajib diisi"),
      })
    )
    .min(1, "Minimal 1 produk"),
  isDigitalized: digitalizationEnum,
});

type BusinessFormValues = z.infer<typeof formSchema>;

export default function BusinessInfoPage() {
  const router = useRouter();

  const form = useForm<BusinessFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      category: undefined,
      address: "",
      product: [],
      isDigitalized: undefined,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "product",
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const onSubmit = (values: BusinessFormValues) => {
    router.push("/register/social-media-info");
  };

  return (
    <main className="w-full p-10 max-w-3xl mx-auto">
      <p className="text-yellow-600 text-xs md:text-sm font-semibold mb-5">
        2 dari 3
      </p>
      <h1 className="font-black text-2xl mb-1">Data bisnis Anda</h1>
      <p className="text-gray-700 mb-10">
        Berikan detail mengenai bisnis Anda agar kami dapat membantu proses
        digitalisasi secara lebih optimal.
      </p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Nama Bisnis */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nama Bisnis</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Nama bisnis Anda" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Deskripsi */}
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Deskripsi</FormLabel>
                <FormControl>
                  <Textarea {...field} placeholder="Deskripsikan bisnismu..." />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Kategori */}
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Kategori</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="culinary">Kuliner</SelectItem>
                    <SelectItem value="fashion">Fashion</SelectItem>
                    <SelectItem value="service">Jasa</SelectItem>
                    <SelectItem value="education">Pendidikan</SelectItem>
                    <SelectItem value="technology">Teknologi</SelectItem>
                    <SelectItem value="agriculture">Pertanian</SelectItem>
                    <SelectItem value="craft">Kerajinan</SelectItem>
                    <SelectItem value="others">Lainnya</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Alamat */}
          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Alamat</FormLabel>
                <FormControl>
                  <Textarea {...field} placeholder="Alamat lengkap" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Produk */}
          <div>
            <h2 className="text-lg font-semibold">Produk</h2>
            {fields.map((fieldItem, index) => (
              <div
                key={fieldItem.id}
                className="border p-4 rounded-lg space-y-3 mt-3"
              >
                <FormField
                  control={form.control}
                  name={`product.${index}.product_name`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nama Produk</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Contoh: Sepatu Kulit" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`product.${index}.type`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Jenis</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Contoh: Fashion" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`product.${index}.description`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Deskripsi</FormLabel>
                      <FormControl>
                        <Textarea {...field} placeholder="Deskripsi produk" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`product.${index}.price`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Harga</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            // Pastikan selalu number (atau NaN jika kosong)
                            field.onChange(val === "" ? NaN : Number(val));
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-end">
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => remove(index)}
                  >
                    Hapus Produk
                  </Button>
                </div>
              </div>
            ))}
            <Button
              type="button"
              variant="secondary"
              className="mt-2"
              onClick={() =>
                append({
                  product_name: "",
                  description: "",
                  type: "",
                  price: 1,
                })
              }
            >
              + Tambah Produk
            </Button>
          </div>

          {/* Digitalisasi */}
          <FormField
            control={form.control}
            name="isDigitalized"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Pernah didigitalisasi?</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih status digitalisasi" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="none">Belum sama sekali</SelectItem>
                    <SelectItem value="self-promote-social-media">
                      Menggunakan sosial media sendiri
                    </SelectItem>
                    <SelectItem value="with-employees-social-media">
                      Menggunakan jasa profesional/pekerja
                    </SelectItem>
                    <SelectItem value="big-promotion">
                      Memiliki jejaring promosi digital yang luas
                    </SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex justify-end">
            <Button type="submit" size="lg" className="mt-4">
              Lanjut <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </form>
      </Form>
    </main>
  );
}
