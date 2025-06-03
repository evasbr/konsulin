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
  FormMessage,
} from "@/components/ui/form";
import AuthLayout from "@/components/layout/auth-layout";

const formSchema = z.object({
  otp: z.string().min(4, { message: "Minimal 4 karakter" }),
});

export default function LoginPage() {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      otp: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    alert(`Form submitted : ${values}`);
  }

  return (
    <AuthLayout
      title="Verifikasi Kode OTP"
      description="Kami telah mengirimkan kode ke email kamu.
Masukkan kode tersebut untuk melanjutkan."
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="otp"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    type="otp"
                    placeholder="Masukkan kode disini"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <p className="text-xs text-center mt-4">
            Belum punya menerima kode?{" "}
            <span className="text-primary font-bold">Kirim ulang</span>
          </p>
          <Button type="submit" className="w-full mt-5">
            Verifikasi
          </Button>
        </form>
      </Form>
    </AuthLayout>
  );
}
