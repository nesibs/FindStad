import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  Search,
  Sparkles,
  Trophy,
  Swords,
} from "lucide-react";
import { db } from "../firebase/config";

const categories = [
  { label: "Hamısı", value: "all" },
  { label: "Futbol", value: "football" },
  { label: "Tennis", value: "tennis" },
  { label: "Voleybol", value: "volleyball" },
  { label: "Basketbol", value: "basketball" },
];

const categoryNames = {
  football: "Futbol",
  tennis: "Tennis",
  volleyball: "Voleybol",
  basketball: "Basketbol",
};

export default function StadiumsPage() {
  const { type } = useParams();
  const [searchParams] = useSearchParams();
  const matchId = searchParams.get("matchId");

  const [stadiums, setStadiums] = useState([]);
  const [activeType, setActiveType] = useState(type || "all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const getStadiums = async () => {
    setLoading(true);

    try {
      let q;

      if (type) {
        q = query(collection(db, "stadiums"), where("type", "==", type));
      } else {
        q = query(collection(db, "stadiums"));
      }

      const snapshot = await getDocs(q);

      setStadiums(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    } catch (error) {
      console.error("Stadionlar yüklənmədi:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setActiveType(type || "all");
    getStadiums();
  }, [type]);

  const filteredStadiums = useMemo(() => {
    return stadiums.filter((stadium) => {
      const matchesType =
        activeType === "all" ? true : stadium.type === activeType;

      const searchText = search.toLowerCase();

      const matchesSearch =
        stadium.name?.toLowerCase().includes(searchText) ||
        stadium.city?.toLowerCase().includes(searchText) ||
        stadium.address?.toLowerCase().includes(searchText);

      return matchesType && matchesSearch;
    });
  }, [stadiums, activeType, search]);

  const getStadiumLink = (stadiumId) => {
    return matchId
      ? `/stadium/${stadiumId}?matchId=${matchId}`
      : `/stadium/${stadiumId}`;
  };

  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <section className="relative px-6 pb-16 pt-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(163,230,53,0.18),transparent_35%),radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_30%)]" />
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-lime-400/10 blur-[130px]" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <Link
            to={matchId ? "/teams" : "/"}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-white/70 backdrop-blur-xl transition hover:border-lime-400 hover:text-lime-400"
          >
            ← {matchId ? "Komandalara qayıt" : "Ana səhifə"}
          </Link>

          {matchId && (
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-lime-400/25 bg-lime-400/10 px-5 py-3 text-sm font-bold text-lime-400">
              <Swords size={17} />
              Oyun üçün stadion seçirsən
            </div>
          )}

          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/10 px-4 py-2 text-sm font-semibold text-lime-400">
                <Sparkles size={16} />
                Premium meydança kataloqu
              </div>

              <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-[-0.06em] md:text-7xl">
                Oyun üçün ən uyğun
                <span className="block bg-gradient-to-r from-lime-300 via-white to-white bg-clip-text text-transparent">
                  meydançanı seç
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/60">
                Futbol, tennis, voleybol və basketbol meydançalarını filterlə,
                qiymətə bax və rezervasiya üçün davam et.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-2xl">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-400 text-black">
                  <Trophy size={28} />
                </div>

                <div>
                  <p className="text-sm text-white/50">Ümumi meydança sayı</p>
                  <h3 className="text-4xl font-black">{stadiums.length}</h3>
                </div>
              </div>

              <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-2/3 rounded-full bg-lime-400" />
              </div>

              <p className="mt-4 text-sm text-white/50">
                Aktiv stadionlar Firebase-dən səhifə açıldıqda avtomatik
                çəkilir.
              </p>
            </div>
          </div>

          <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-2xl">
            <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
              <div className="relative">
                <Search
                  size={20}
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-white/40"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Stadion adı, şəhər və ya ünvan axtar..."
                  className="h-14 w-full rounded-2xl border border-white/10 bg-black/40 pl-14 pr-5 text-white outline-none transition placeholder:text-white/30 focus:border-lime-400"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                {categories.map((category) => (
                  <button
                    key={category.value}
                    onClick={() => setActiveType(category.value)}
                    className={`h-14 rounded-2xl px-5 text-sm font-bold transition ${
                      activeType === category.value
                        ? "bg-lime-400 text-black shadow-[0_0_35px_rgba(163,230,53,0.35)]"
                        : "border border-white/10 bg-black/40 text-white/70 hover:border-lime-400 hover:text-lime-400"
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-6 pb-28">
        <div className="mx-auto max-w-7xl">
          {loading ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="h-[430px] animate-pulse rounded-3xl bg-white/10"
                />
              ))}
            </div>
          ) : filteredStadiums.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredStadiums.map((stadium, index) => (
                <article
                  key={stadium.id}
                  className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 shadow-2xl transition duration-500 hover:-translate-y-3 hover:border-lime-400/60 hover:shadow-[0_25px_80px_rgba(163,230,53,0.12)]"
                  style={{
                    animation: "cardFadeUp 0.7s ease forwards",
                    animationDelay: `${index * 0.08}s`,
                    opacity: 0,
                  }}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={stadium.imageUrl}
                      alt={stadium.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/10 to-black" />

                    <div className="absolute left-5 top-5 rounded-full bg-lime-400 px-4 py-2 text-xs font-black uppercase tracking-wider text-black">
                      {categoryNames[stadium.type] || stadium.type}
                    </div>

                    <div className="absolute right-5 top-5 rounded-full border border-white/10 bg-black/50 px-4 py-2 text-xs font-bold text-white backdrop-blur-xl">
                      Aktiv
                    </div>
                  </div>

                  <div className="relative p-6">
                    <h2 className="text-2xl font-black tracking-[-0.04em]">
                      {stadium.name}
                    </h2>

                    <div className="mt-4 space-y-3 text-sm text-white/60">
                      <p className="flex items-center gap-2">
                        <MapPin size={17} className="text-lime-400" />
                        {stadium.city}, {stadium.address}
                      </p>

                      <p className="flex items-center gap-2">
                        <Clock size={17} className="text-lime-400" />
                        {stadium.openHour}:00 - {stadium.closeHour}:00
                      </p>
                    </div>

                    <p className="mt-5 line-clamp-2 text-sm leading-6 text-white/45">
                      {stadium.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                      <div>
                        <p className="text-xs text-white/40">Saatlıq qiymət</p>
                        <p className="text-2xl font-black text-lime-400">
                          {stadium.pricePerHour} AZN
                        </p>
                      </div>

                      <Link
                        to={getStadiumLink(stadium.id)}
                        className="flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-black text-black transition hover:bg-lime-400"
                      >
                        {matchId ? "Seç" : "Bax"}
                        <ArrowUpRight size={18} />
                      </Link>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 h-[4px] w-0 bg-lime-400 transition-all duration-500 group-hover:w-full" />
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-12 text-center">
              <h3 className="text-3xl font-black">Meydança tapılmadı</h3>
              <p className="mt-3 text-white/50">
                Filteri dəyiş və ya başqa axtarış sözü yaz.
              </p>
            </div>
          )}
        </div>
      </section>

      <style>
        {`
          @keyframes cardFadeUp {
            from {
              opacity: 0;
              transform: translateY(35px) scale(0.96);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
        `}
      </style>
    </main>
  );
}