import { Link } from "react-router-dom";
import {
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
} from "lucide-react";

import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(132,204,22,0.16),transparent_35%),radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.08),transparent_30%)]"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-14 md:grid-cols-4">
          {/* Logo */}
          <div>
            <Link to="/" className="text-3xl font-black tracking-wide">
              FIND<span className="text-lime-400">STAD</span> ⚽
            </Link>

            <p className="mt-5 text-sm leading-7 text-white/60">
              Stadion tap, komanda qur və oyuna saniyələr içində başla.
              Futbol, tennis, basketbol və voleybol meydançaları bir platformada.
            </p>

            <div className="mt-7 flex gap-4">
              <a className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition hover:scale-110 hover:bg-lime-400 hover:text-black">
                <FaFacebookF size={16} />
              </a>

              <a className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition hover:scale-110 hover:bg-lime-400 hover:text-black">
                <FaInstagram size={16} />
              </a>

              <a className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition hover:scale-110 hover:bg-lime-400 hover:text-black">
                <FaTwitter size={16} />
              </a>
            </div>
          </div>

          {/* Menu */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.3em] text-lime-400">
              Menyu
            </h3>

            <div className="space-y-4 text-sm text-white/65">
              <Link to="/" className="block transition hover:text-lime-400">
                Əsas səhifə
              </Link>

              <Link
                to="/stadiums"
                className="block transition hover:text-lime-400"
              >
                Stadionlar
              </Link>

              <Link
                to="/teams"
                className="block transition hover:text-lime-400"
              >
                Komandalar
              </Link>

              <Link
                to="/matches"
                className="block transition hover:text-lime-400"
              >
                Oyunlar
              </Link>
            </div>
          </div>

          {/* Sports */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.3em] text-lime-400">
              İdman növləri
            </h3>

            <div className="space-y-4 text-sm text-white/65">
              <Link
                to="/stadiums?type=football"
                className="block transition hover:text-lime-400"
              >
                Futbol
              </Link>

              <Link
                to="/stadiums?type=tennis"
                className="block transition hover:text-lime-400"
              >
                Tennis
              </Link>

              <Link
                to="/stadiums?type=basketball"
                className="block transition hover:text-lime-400"
              >
                Basketbol
              </Link>

              <Link
                to="/stadiums?type=volleyball"
                className="block transition hover:text-lime-400"
              >
                Voleybol
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.3em] text-lime-400">
              Əlaqə
            </h3>

            <div className="space-y-5 text-sm text-white/65">
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-lime-400" />
                Bakı, Azərbaycan
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} className="text-lime-400" />
                +994 50 000 00 00
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} className="text-lime-400" />
                info@findstad.az
              </div>
            </div>

            <Link
              to="/stadiums"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-lime-500 px-6 py-3 text-sm font-bold text-black transition hover:bg-lime-400"
            >
              Stadion axtar
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-7 text-sm text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© 2026 FindStad. Bütün hüquqlar qorunur.</p>

          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-lime-400">
              Məxfilik siyasəti
            </Link>

            <Link to="/terms" className="hover:text-lime-400">
              İstifadə şərtləri
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;