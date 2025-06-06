"use client";

import { useForm } from "react-hook-form";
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
import AuthLayout from "@/components/layout/auth-layout";
import Link from "next/link";
import { useRouter } from "next/navigation";
import data from "@/data/dummy-data";

const formSchema = z.object({
  email: z.string().email({ message: "Email tidak valid" }),
  password: z.string().min(1, { message: "Password wajib diisi" }),
});

export default function LoginPage() {
  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const isEmailCorrect = values.email === data.user.email;
    const isPasswordCorrect = values.password === data.user.password;

    if (!isEmailCorrect || !isPasswordCorrect) {
      // Tambahkan error di field tertentu
      if (!isEmailCorrect) {
        form.setError("email", {
          type: "manual",
          message: "Email tidak ditemukan",
        });
      }
      if (!isPasswordCorrect) {
        form.setError("password", {
          type: "manual",
          message: "Password salah",
        });
      }
      return;
    }

    router.replace("/dashboard");
  };

  return (
    <AuthLayout
      title="Selamat datang kembali"
      description="Kembangkan konten dan sosmed-mu bareng AI ✨"
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="contoh@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Kata Sandi</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Minimal 8 karakter"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full mt-5">
            Masuk
          </Button>
        </form>
      </Form>

      <p className="text-xs text-center mt-4">Belum punya akun?</p>
      <Link href="/register" className="full">
        <Button variant="secondary" className="w-full mt-4">
          Daftar akun baru
        </Button>
      </Link>
    </AuthLayout>
  );
}
