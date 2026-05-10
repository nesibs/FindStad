import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

const sports = [
  {
    title: "Futbol",
    type: "football",
    image: "/images/sports-football.jpg",
  },
  {
    title: "Tennis",
    type: "tennis",
    image: "/images/sports-tennis.jpg",
  },
  {
    title: "Voleybol",
    type: "volleyball",
    image: "/images/sports-volleyball.jpg",
  },
  {
    title: "Basketbol",
    type: "basketball",
    image: "/images/sports-basketball.jpg",
  },
];

function SportCategorySection() {
  return (
    <section
      className="relative min-h-screen overflow-hidden bg-cover bg-center py-24 text-white"
      style={{ backgroundImage: "url('/images/sports-bg.png')" }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/25 to-black"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-lime-400">
            İdman kateqoriyaları
          </p>

          <h2 className="text-4xl font-extrabold leading-tight tracking-[-0.04em] md:text-6xl">
            Hansı idman növü
            <br />
            <span className="italic text-white/80">sənə maraqlıdır?</span>
          </h2>
        </div>

        <div className="relative">
          <button
            type="button"
            className="absolute -left-5 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/30 backdrop-blur-md transition hover:border-lime-400 hover:bg-lime-500 hover:text-black"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {sports.map((sport, index) => (
              <Link
                to={`/stadiums/${sport.type}`}
                key={sport.title}
                className="group relative h-[360px] overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl"
                style={{
                  animation: "sportFadeUp 0.8s ease forwards",
                  animationDelay: `${index * 0.15}s`,
                  opacity: 0,
                }}
              >
                <img
                  src={sport.image}
                  alt={sport.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/5 to-black/75"></div>
                <div className="absolute inset-0 bg-lime-400/0 transition duration-500 group-hover:bg-lime-400/10"></div>

                <div className="absolute left-6 top-6">
                  <span className="mb-4 block h-[2px] w-10 bg-lime-400 transition-all duration-500 group-hover:w-20"></span>

                  <h3 className="text-[34px] font-extrabold leading-none tracking-[-0.05em] text-white drop-shadow-xl">
                    {sport.title}
                  </h3>

                  <p className="mt-3 max-w-[160px] text-sm leading-5 text-white/70 opacity-0 transition duration-500 group-hover:opacity-100">
                    Uyğun meydançaları tap və rezerv et
                  </p>
                </div>

                <div className="absolute bottom-6 right-6 flex h-12 w-12 translate-y-4 items-center justify-center rounded-full bg-white text-black opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight size={22} />
                </div>

                <div className="absolute bottom-6 left-6 translate-y-4 text-sm font-bold text-white/80 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  Stadionlara bax
                </div>

                <div className="absolute bottom-0 left-0 h-[4px] w-0 bg-lime-400 transition-all duration-500 group-hover:w-full"></div>
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="absolute -right-5 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/30 backdrop-blur-md transition hover:border-lime-400 hover:bg-lime-500 hover:text-black"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      <style>
        {`
          @keyframes sportFadeUp {
            from {
              opacity: 0;
              transform: translateY(45px) scale(0.96);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
        `}
      </style>
    </section>
  );
}

export default SportCategorySection;