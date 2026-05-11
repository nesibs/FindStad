import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, CalendarCheck, Users } from "lucide-react";
import SportCategorySection from "../components/SportCategorySection";
import Footer from "../components/Footer";
import HowItWorks from "../components/HowItWorks";
import Testimonials from "../components/Testimonials";

const slides = [
  {
    image: "/images/hero-1.jpg",
    title: "Sənə uyğun stadionu saniyələr içində tap",
    subtitle:
      "Futbol, basketbol və tennis meydançalarını rahat axtar, boş saatları gör və rezerv et.",
  },
  {
    image: "/images/hero-2.jpg",
    title: "Komandanı yığ, oyuna başla",
    subtitle:
      "Çatışmayan oyunçuları tap, komanda yarat və dostlarınla matç planlaşdır.",
  },
  {
    image: "/images/hero-3.jpg",
    title: "Boş saatları seç, rezervasiyanı tamamla",
    subtitle:
      "Uyğun tarix və saat seçərək stadionunu əvvəlcədən ayır.",
  },
];

function Home() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative min-h-screen overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-all duration-[1400ms] ${
              active === index
                ? "opacity-100 scale-100"
                : "opacity-0 scale-110"
            }`}
            style={{ backgroundImage: `url(${slide.image})` }}
          />
        ))}

        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-20">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-2 text-sm text-lime-300 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-lime-400 shadow-[0_0_14px_#84cc16]"></span>
              Premium stadion rezerv platforması
            </div>

            <h1
              key={slides[active].title}
              className="animate-[fadeUp_.8s_ease] text-5xl font-black leading-tight tracking-tight md:text-7xl"
            >
              {slides[active].title}
            </h1>

            <p
              key={slides[active].subtitle}
              className="mt-6 max-w-2xl animate-[fadeUp_1s_ease] text-lg leading-8 text-white/75 md:text-xl"
            >
              {slides[active].subtitle}
            </p>

            <div className="mt-10 flex flex-wrap gap-5">
              <Link
                to="/stadiums"
                className="group rounded-full bg-lime-500 px-8 py-4 font-bold text-black shadow-[0_0_35px_rgba(132,204,22,0.35)] transition hover:bg-lime-400"
              >
                Stadion axtar
                <span className="ml-2 inline-block transition group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                to="/teams"
                className="rounded-full border border-white/40 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-black"
              >
                Komanda tap
              </Link>
            </div>

            <div className="mt-14 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-md">
                <Search className="mb-3 text-lime-400" />
                <h3 className="font-bold">Axtar</h3>
                <p className="mt-1 text-sm text-white/60">
                  Şəhər və idman növünə görə tap
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-md">
                <CalendarCheck className="mb-3 text-lime-400" />
                <h3 className="font-bold">Rezerv et</h3>
                <p className="mt-1 text-sm text-white/60">
                  Boş saatları seç və təsdiqlə
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-md">
                <Users className="mb-3 text-lime-400" />
                <h3 className="font-bold">Komanda qur</h3>
                <p className="mt-1 text-sm text-white/60">
                  Oyunçu tap və matç yarat
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActive(index)}
              className={`h-2 rounded-full transition-all ${
                active === index
                  ? "w-12 bg-lime-400"
                  : "w-3 bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </section>
      <SportCategorySection />
      <HowItWorks />
      <Testimonials />
      <Footer />

      <style>
        {`
          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(28px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </main>
  );
}

export default Home;