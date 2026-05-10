import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-10">Admin Panel</h1>

        <div className="grid md:grid-cols-2 gap-6">
          <Link
            to="/admin/add-stadium"
            className="bg-zinc-900 p-8 rounded-2xl hover:bg-zinc-800"
          >
            <h2 className="text-2xl font-bold mb-2">Stadion əlavə et</h2>
            <p className="text-zinc-400">Yeni stadion yarat</p>
          </Link>

          <Link
            to="/admin/stadiums"
            className="bg-zinc-900 p-8 rounded-2xl hover:bg-zinc-800"
          >
            <h2 className="text-2xl font-bold mb-2">Stadionlar</h2>
            <p className="text-zinc-400">Əlavə edilmiş stadionlara bax</p>
          </Link>
        </div>
      </div>
    </div>
  );
}