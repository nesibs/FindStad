// src/components/Testimonials.jsx

import {
  Quote,
  Star,
  ArrowUpRight,
} from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Murad Hüseynov",
    role: "Quba FK kapitanı",
    image:
      "https://i.pravatar.cc/150?img=12",
    rating: 5,
    text: "Rezervasiya sistemi həqiqətən çox rahatdır. Komandamız üçün stadion tapmaq artıq saniyələr çəkir.",
  },

  {
    id: 2,
    name: "Elvin Məmmədli",
    role: "Həvəskar oyunçu",
    image:
      "https://i.pravatar.cc/150?img=33",
    rating: 5,
    text: "Mobil görünüş və sürət çox premium hiss etdirir. Boş saatları görmək xüsusilə əladır.",
  },

  {
    id: 3,
    name: "Nihad Əliyev",
    role: "Basketbol komandası",
    image:
      "https://i.pravatar.cc/150?img=15",
    rating: 5,
    text: "Komanda yaratmaq və rəqib tapmaq funksiyası sayəsində artıq oyun təşkil etmək çox asandır.",
  },
];

function TestimonialCard({
  name,
  role,
  image,
  rating,
  text,
}) {
  return (
    <div className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] p-7 text-white backdrop-blur-2xl transition duration-500 hover:-translate-y-3 hover:border-lime-400/60 hover:shadow-[0_25px_80px_rgba(163,230,53,0.12)]">
      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-lime-400/10 blur-[70px] transition group-hover:bg-lime-400/20" />

      <div className="relative z-10">
        <div className="mb-6 flex items-start justify-between">
          <div className="flex items-center gap-4">
            <img
              src={image}
              alt={name}
              className="h-16 w-16 rounded-2xl object-cover ring-2 ring-lime-400/40"
            />

            <div>
              <h3 className="text-lg font-black tracking-[-0.04em]">
                {name}
              </h3>

              <p className="text-sm text-white/45">
                {role}
              </p>
            </div>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-400 text-black">
            <Quote size={22} />
          </div>
        </div>

        <div className="mb-5 flex items-center gap-1">
          {[...Array(rating)].map((_, index) => (
            <Star
              key={index}
              size={18}
              className="fill-lime-400 text-lime-400"
            />
          ))}
        </div>

        <p className="leading-8 text-white/60">
          “{text}”
        </p>

        <div className="mt-8 flex items-center gap-2 text-sm font-bold text-lime-400">
          Daha çox bax
          <ArrowUpRight
            size={16}
            className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-[4px] w-0 bg-lime-400 transition-all duration-500 group-hover:w-full" />
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-black px-6 py-28 text-white">
      <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-lime-400/10 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-lime-400/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/10 px-5 py-2 text-sm font-bold text-lime-400">
              ⭐ İstifadəçi rəyləri
            </div>

            <h2 className="max-w-3xl text-4xl font-black tracking-[-0.06em] sm:text-5xl md:text-6xl">
              Oyunçular{" "}
              <span className="bg-gradient-to-r from-lime-300 via-white to-white bg-clip-text text-transparent">
                FindStad
              </span>{" "}
              haqqında nə düşünür?
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-white/55 md:text-lg">
            Minlərlə oyunçu artıq stadion rezervasiyasını
            daha sürətli və rahat şəkildə həyata keçirir.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <TestimonialCard
              key={item.id}
              {...item}
            />
          ))}
        </div>
      </div>
    </section>
  );
}