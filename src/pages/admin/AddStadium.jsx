import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase/config";
import { useNavigate } from "react-router-dom";

export default function AddStadium() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    await addDoc(collection(db, "stadiums"), {
      name: form.name.value,
      type: form.type.value,
      city: form.city.value,
      address: form.address.value,
      pricePerHour: Number(form.pricePerHour.value),
      openHour: Number(form.openHour.value),
      closeHour: Number(form.closeHour.value),
      imageUrl: form.imageUrl.value,
      description: form.description.value,
      isActive: true,
      createdAt: serverTimestamp(),
    });

    navigate("/admin/stadiums");
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 py-20">
      <div className="max-w-2xl mx-auto bg-zinc-900 p-8 rounded-2xl">
        <h1 className="text-3xl font-bold mb-6">Stadion əlavə et</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" required placeholder="Stadion adı" className="input" />

          <select name="type" required className="input">
            <option value="football">Futbol</option>
            <option value="tennis">Tennis</option>
            <option value="volleyball">Voleybol</option>
            <option value="basketball">Basketbol</option>
          </select>

          <input name="city" required placeholder="Şəhər" className="input" />
          <input name="address" required placeholder="Ünvan" className="input" />

          <input
            name="pricePerHour"
            required
            type="number"
            placeholder="Saatlıq qiymət"
            className="input"
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              name="openHour"
              required
              type="number"
              defaultValue="9"
              placeholder="Açılış saatı"
              className="input"
            />

            <input
              name="closeHour"
              required
              type="number"
              defaultValue="23"
              placeholder="Bağlanış saatı"
              className="input"
            />
          </div>

          <input name="imageUrl" required placeholder="Şəkil URL" className="input" />

          <textarea
            name="description"
            placeholder="Açıqlama"
            className="input min-h-32"
          />

          <button className="bg-lime-400 text-black font-bold px-6 py-3 rounded-xl">
            Əlavə et
          </button>
        </form>
      </div>
    </div>
  );
}