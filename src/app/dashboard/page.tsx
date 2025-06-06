import data from "@/data/dummy-data";

export default function DashboardHome() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Home</h1>
      <p className="font-semibold">{`Selamat datang kembali, ${data.user.fullname}! Yuk cek perkembangan bisnismu hari ini 📊`}</p>
      <p>Berikut adalah ringkasan performamu</p>
    </div>
  );
}
