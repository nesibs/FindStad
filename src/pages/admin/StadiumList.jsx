import { useEffect, useState } from "react";
import { collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import { Link } from "react-router-dom";

export default function StadiumList() {
  const [stadiums, setStadiums] = useState([]);

  const getStadiums = async () => {
    const snapshot = await getDocs(collection(db, "stadiums"));

    setStadiums(
      snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
    );
  };

  const deleteStadium = async (id) => {
    const confirmDelete = confirm("Bu stadion silinsin?");
    if (!confirmDelete) return;

    await deleteDoc(doc(db, "stadiums", id));
    getStadiums();
  };

  useEffect(() => {
    getStadiums();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Stadionlar</h1>

          <Link
            to="/admin/add-stadium"
            className="bg-lime-400 text-black px-5 py-3 rounded-xl font-bold"
          >
            Yeni stadion
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {stadiums.map((stadium) => (
            <div key={stadium.id} className="bg-zinc-900 rounded-2xl overflow-hidden">
              <img
                src={stadium.imageUrl}
                alt={stadium.name}
                className="h-48 w-full object-cover"
              />

              <div className="p-5">
                <h2 className="text-xl font-bold">{stadium.name}</h2>
                <p className="text-zinc-400">{stadium.type}</p>
                <p className="text-zinc-400">{stadium.city}</p>
                <p className="mt-2 font-bold">{stadium.pricePerHour} AZN / saat</p>

                <div className="flex gap-3 mt-5">
                  <Link
                    to={`/admin/edit-stadium/${stadium.id}`}
                    className="bg-blue-500 px-4 py-2 rounded-lg"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteStadium(stadium.id)}
                    className="bg-red-500 px-4 py-2 rounded-lg"
                  >
                    Sil
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {stadiums.length === 0 && (
          <p className="text-zinc-400">Hələ stadion əlavə edilməyib.</p>
        )}
      </div>
    </div>
  );
}