import { Data } from "@/types/type";

const data: Data = {
  user: {
    id_user: "123",
    email: "tipme@gmail.com",
    password: "admin12345",
    fullname: "Lisa Manoban",
    "birth-date": "09/11/2004",
    gender: "FEMALE",
    address: "Jalan Cilandak Barat, No 44, Jakarta Selatan",
  },
  business: {
    name: "Tipme!",
    description:
      "Tipme adalah usaha kecil buatan mahasiswa yang menawarkan jasa penitipan makanan dan minuman ke kantin dan warung di sekitar lokasi kampus. Pendapatan usaha diambil dari ongkos kirim yang ada pada setiap titipan.",
    category: "service",
    address: "Pondok Labu, Jakarta Selatan",
    isDigitalize: "self-promote-social-media",
  },
  product: [
    {
      name: "Penitipan makanan dan minuman ke kantin kampus",
      type: "Jasa penitipan makanan dan minuman",
      description:
        "Pada penitipan jenis ini, pengguna dapat menitip makanan dan minuman yang ada di kantin yang lokasinya ada di dalam kampus.",
      price: 1000,
    },
  ],
  "social-media": [
    {
      type: "instagram",
      username: "titipkamee",
      profile: "",
      purpose: ["promotion", "selling", "testimony"],
    },
  ],
};

export default data;
