// src/pages/Contact.jsx

import { useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  AtSign,
  Sparkles,
} from "lucide-react";

import Footer from "../components/Footer";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Bütün xanaları doldurun.");
      return;
    }

    setSuccess(true);

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-black pt-24 text-white md:pt-28">
      {/* HERO */}
      <section className="relative px-6 py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(163,230,53,0.18),transparent_35%),radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_30%)]" />

        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-lime-400/10 blur-[130px]" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/10 px-5 py-2 text-sm font-bold text-lime-400">
              <Sparkles size={16} />
              Bizimlə əlaqə
            </div>

            <h1 className="text-4xl font-black tracking-[-0.06em] sm:text-5xl md:text-7xl">
              Sualın var?
              <span className="block bg-gradient-to-r from-lime-300 via-white to-white bg-clip-text text-transparent">
                Bizə yaz.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/55 md:text-lg">
              Stadion rezervasiyası, komanda sistemi və ya platforma ilə bağlı
              istənilən sual üçün bizimlə əlaqə saxlaya bilərsiniz.
            </p>
          </div>

          <div className="mt-20 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            {/* LEFT */}
            <div className="space-y-5">
              <ContactCard
                icon={<Phone size={24} />}
                title="Telefon"
                text="+994 50 123 45 67"
              />

              <ContactCard
                icon={<Mail size={24} />}
                title="Email"
                text="support@findstad.az"
              />

              <ContactCard
                icon={<MapPin size={24} />}
                title="Ünvan"
                text="Bakı, Azərbaycan"
              />

              <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-2xl">
                <h3 className="text-2xl font-black tracking-[-0.04em]">
                  Sosial media
                </h3>

                <div className="mt-6 flex gap-4">
                  <SocialButton
                    icon={<AtSign size={24} />}
                    href="#"
                  />

                  <SocialButton
                    icon={<MessageCircle size={24} />}
                    href="#"
                  />

                  <SocialButton
                    icon={<Mail size={24} />}
                    href="#"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] p-7 shadow-2xl backdrop-blur-2xl">
              <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-lime-400/10 blur-[90px]" />

              <div className="relative z-10">
                {success ? (
                  <div className="flex min-h-[520px] flex-col items-center justify-center text-center">
                    <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-lime-400 text-black">
                      <Send size={42} />
                    </div>

                    <h2 className="text-4xl font-black">
                      Mesaj göndərildi
                    </h2>

                    <p className="mt-4 max-w-md text-white/50">
                      Müraciətiniz uğurla göndərildi. Komandamız sizinlə ən
                      qısa zamanda əlaqə saxlayacaq.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="mb-10">
                      <p className="text-sm font-bold uppercase tracking-[0.3em] text-lime-400">
                        Əlaqə formu
                      </p>

                      <h2 className="mt-3 text-4xl font-black tracking-[-0.05em]">
                        Bizə mesaj göndər
                      </h2>
                    </div>

                    <form
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      <div>
                        <label className="mb-2 block text-sm text-white/50">
                          Ad və soyad
                        </label>

                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Adınızı daxil edin"
                          className="h-14 w-full rounded-2xl border border-white/10 bg-black/40 px-5 text-white outline-none transition placeholder:text-white/30 focus:border-lime-400"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm text-white/50">
                          Email ünvanı
                        </label>

                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="Email daxil edin"
                          className="h-14 w-full rounded-2xl border border-white/10 bg-black/40 px-5 text-white outline-none transition placeholder:text-white/30 focus:border-lime-400"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm text-white/50">
                          Mesajınız
                        </label>

                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Mesajınızı yazın..."
                          className="min-h-[180px] w-full rounded-2xl border border-white/10 bg-black/40 p-5 text-white outline-none transition placeholder:text-white/30 focus:border-lime-400"
                        />
                      </div>

                      <button
                        type="submit"
                        className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-lime-400 py-5 text-lg font-black text-black transition hover:scale-[1.02] hover:shadow-[0_0_45px_rgba(163,230,53,0.35)]"
                      >
                        Mesaj göndər

                        <Send
                          size={20}
                          className="transition group-hover:translate-x-1"
                        />
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function ContactCard({
  icon,
  title,
  text,
}) {
  return (
    <div className="group rounded-[32px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-2xl transition duration-500 hover:-translate-y-2 hover:border-lime-400/60 hover:bg-white/[0.07]">
      <div className="flex items-start gap-5">
        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-lime-400 text-black shadow-xl">
          {icon}
        </div>

        <div>
          <p className="text-sm text-white/40">
            {title}
          </p>

          <h3 className="mt-2 text-xl font-black tracking-[-0.04em]">
            {text}
          </h3>
        </div>
      </div>
    </div>
  );
}

function SocialButton({
  icon,
  href,
}) {
  return (
    <a
      href={href}
      className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/40 text-white transition hover:-translate-y-1 hover:border-lime-400 hover:bg-lime-400 hover:text-black"
    >
      {icon}
    </a>
  );
}