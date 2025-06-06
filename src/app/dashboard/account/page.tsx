import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

import data from "@/data/dummy-data";

export default function AccountPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-10">Profile</h1>
      <main className="flex flex-col gap-5">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-bold">Profile saya</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-5 items-center">
              <div className="w-20 h-20 relative ">
                <Image
                  className="aspect-square object-cover rounded-full border"
                  alt="profile photo"
                  src="/profile-pic.png"
                  fill
                />
              </div>

              <div className="flex-1 flex flex-col gap-2">
                <p className="font-semibold">{data.user.fullname}</p>
                <p>{data.user.email}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-bold">Data diri saya</CardTitle>
            <CardAction>
              <Button size={"icon"}>
                <Pencil />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="flex gap-5 items-center">
              <div className="grid grid-cols-2 gap-x-20 gap-y-8">
                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    Nama lengkap
                  </p>
                  <p className="font-semibold">{data.user.fullname}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    Tanggal lahir
                  </p>
                  <p className="font-semibold">{data.user["birth-date"]}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    Jenis kelamin
                  </p>
                  <p className="font-semibold">
                    {data.user.gender == "FEMALE" ? "Perempuan" : "Laki-laki"}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm font-medium">Alamat</p>
                  <p className="font-semibold">{data.user.address}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-bold">
              Data bisnis saya
            </CardTitle>
            <CardAction>
              <Button size={"icon"}>
                <Pencil />
              </Button>
            </CardAction>
          </CardHeader>

          <CardContent>
            <div className="flex gap-5 items-center">
              <div className="grid grid-cols-2 gap-x-20 gap-y-8">
                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    Nama bisnis
                  </p>
                  <p className="font-semibold">{data.business.name}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    Kategori bisnis
                  </p>
                  <p className="font-semibold">{data.business.category}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    Deskripsi bisnis
                  </p>
                  <p className="font-semibold">{data.business.description}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm font-medium">Alamat</p>
                  <p className="font-semibold">{data.business.address}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-bold">
              Data Produk Saya
            </CardTitle>
            <CardAction>
              <Button size={"icon"}>
                <Pencil />
              </Button>
            </CardAction>
          </CardHeader>

          <CardContent>
            <div className="flex gap-5 items-center">
              {data.product.length == 0 ? (
                <p>Belum ada produk yang kamu masukkan</p>
              ) : (
                data.product.map((item, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-2 gap-x-20 gap-y-8"
                  >
                    <div>
                      <p className="text-gray-500 text-sm font-medium">
                        Nama produk
                      </p>
                      <p className="font-semibold">{item.name}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm font-medium">
                        Jenis produk
                      </p>
                      <p className="font-semibold">{item.type}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm font-medium">
                        Deskripsi produk
                      </p>
                      <p className="font-semibold">{item.description}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm font-medium">Harga</p>
                      <p className="font-semibold">{item.price}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
