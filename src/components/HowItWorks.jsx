// src/components/HowItWorks.jsx

import {
  Search,
  CalendarCheck,
  Users,
  ArrowRight,
  Sparkles,
} from "lucide-react";

function HowItWorksCard({
  number,
  icon,
  title,
  text,
  active,
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-[32px] border p-7 transition duration-500 hover:-translate-y-3 ${
        active
          ? "border-lime-400/50 bg-lime-400 text-black shadow-[0_0_80px_rgba(163,230,53,0.18)]"
          : "border-white/10 bg-white/[0.04] text-white hover:border-lime-400/60 hover:bg-white/[0.07]"
      }`}
    >
      <div
        className={`absolute -right-20 -top-20 h-48 w-48 rounded-full blur-[80px] transition ${
          active
            ? "bg-black/20"
            : "bg-lime-400/10 group-hover:bg-lime-400/20"
        }`}
      />

      <div className="relative z-10">
        <div className="mb-8 flex items-center justify-between">
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-3xl ${
              active
                ? "bg-black text-lime-400"
                : "bg-lime-400 text-black"
            }`}
          >
            {icon}
          </div>

          <span
            className={`text-5xl font-black tracking-[-0.08em] ${
              active ? "text-black/20" : "text-white/10"
            }`}
          >
            {number}
          </span>
        </div>

        <h3 className="text-2xl font-black tracking-[-0.04em]">
          {title}
        </h3>

        <p
          className={`mt-4 min-h-[72px] leading-7 ${
            active ? "text-black/65" : "text-white/50"
          }`}
        >
          {text}
        </p>

        <div
          className={`mt-8 flex h-12 w-12 items-center justify-center rounded-full transition group-hover:translate-x-2 ${
            active
              ? "bg-black text-lime-400"
              : "border border-white/10 bg-white/5 text-lime-400"
          }`}
        >
          <ArrowRight size={22} />
        </div>
      </div>

      <div
        className={`absolute bottom-0 left-0 h-[4px] transition-all duration-500 group-hover:w-full ${
          active ? "w-full bg-black" : "w-0 bg-lime-400"
        }`}
      />
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-black px-6 py-28 text-white">
      <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-lime-400/10 blur-[130px]" />

      <div className="absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-lime-400/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-lime-400/25 bg-lime-400/10 px-5 py-2 text-sm font-bold text-lime-400 shadow-[0_0_35px_rgba(163,230,53,0.12)]">
            <Sparkles size={16} />
            Sadə və sürətli proses
          </div>

          <h2 className="text-4xl font-black tracking-[-0.06em] sm:text-5xl md:text-6xl">
            Necə{" "}
            <span className="bg-gradient-to-r from-lime-300 via-white to-white bg-clip-text text-transparent">
              işləyir?
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/55 md:text-lg">
            FindStad ilə stadion tapmaq, vaxt seçmək və oyuna
            hazırlaşmaq bir neçə addımda tamamlanır.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <HowItWorksCard
            number="01"
            icon={<Search size={30} />}
            title="Stadionu axtar"
            text="Şəhər, idman növü və qiymətə görə sənə uyğun stadionu tap."
          />

          <HowItWorksCard
            number="02"
            icon={<CalendarCheck size={30} />}
            title="Boş saatı seç"
            text="Uyğun tarixi və saatı seçərək rezervasiya məlumatlarını tamamla."
            active
          />

          <HowItWorksCard
            number="03"
            icon={<Users size={30} />}
            title="Komandanla oyna"
            text="Komanda yarat, rəqib tap və oyunu real meydançada başlat."
          />
        </div>
      </div>
    </section>
  );
}