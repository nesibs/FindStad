import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  UserCircle,
  X,
  ArrowUpRight,
  LogOut,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const links = [
  { label: "Əsas səhifə", to: "/" },
  { label: "Stadionlar", to: "/stadiums" },
  { label: "Komandalar", to: "/teams" },
  { label: "Bizimlə əlaqə", to: "/contact" },
];

function Navbar() {
  const { currentUser, logout } = useAuth();

  const [open, setOpen] = useState(false);
  const [showNav, setShowNav] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll < 80) {
        setShowNav(true);
      } else if (currentScroll > lastScroll) {
        setShowNav(false);
      } else {
        setShowNav(true);
      }

      setLastScroll(currentScroll);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  const handleLogout = async () => {
    try {
      await logout();
      setOpen(false);
    } catch (error) {
      console.error("Logout xətası:", error);
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`fixed left-0 top-0 z-50 w-full px-3 sm:px-4 transition-all duration-500 ${
          showNav ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="mx-auto mt-3 flex h-[72px] max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/50 px-5 text-white shadow-2xl backdrop-blur-2xl md:mt-4 md:h-[78px] md:px-8">
          {/* LOGO */}
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-2 text-lg font-black tracking-[-0.04em] sm:text-xl"
          >
            FIND<span className="text-lime-400">STAD</span>

            <span className="transition group-hover:rotate-12">⚽</span>
          </Link>

          {/* DESKTOP LINKS */}
          <div className="hidden items-center gap-8 text-sm font-semibold text-white/70 lg:flex">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `transition hover:text-lime-400 ${
                    isActive ? "text-lime-400" : ""
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* DESKTOP ACTIONS */}
          <div className="hidden items-center gap-3 lg:flex">
            {!currentUser ? (
              <Link
                to="/login"
                className="rounded-full bg-lime-400 px-5 py-3 text-sm font-black text-black transition hover:scale-105 hover:shadow-[0_0_35px_rgba(163,230,53,0.4)]"
              >
                Daxil ol
              </Link>
            ) : (
              <>
                <Link
                  to="/profile"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-lime-400 hover:text-lime-400"
                >
                  <UserCircle size={28} />
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex h-12 items-center gap-2 rounded-full border border-red-400/20 bg-red-500/10 px-4 text-sm font-black text-red-300 transition hover:border-red-400 hover:bg-red-500 hover:text-white"
                >
                  <LogOut size={18} />
                  Çıxış
                </button>
              </>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* BACKDROP */}
      <div
        className={`fixed inset-0 z-[60] bg-black/70 backdrop-blur-md transition duration-300 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        onClick={() => setOpen(false)}
      />

      {/* MOBILE SIDEBAR */}
      <aside
        className={`fixed right-0 top-0 z-[70] h-full w-[88%] max-w-sm border-l border-white/10 bg-zinc-950 p-6 text-white shadow-2xl transition duration-500 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-lime-400/20 blur-[90px]" />

        <div className="relative z-10 flex h-full flex-col">
          {/* TOP */}
          <div className="flex items-center justify-between">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="text-2xl font-black tracking-[-0.05em]"
            >
              FIND<span className="text-lime-400">STAD</span> ⚽
            </Link>

            <button
              onClick={() => setOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60"
            >
              <X size={22} />
            </button>
          </div>

          {/* LINKS */}
          <div className="mt-10 space-y-3">
            {links.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `group flex items-center justify-between rounded-3xl border px-5 py-5 text-lg font-black transition ${
                    isActive
                      ? "border-lime-400 bg-lime-400 text-black"
                      : "border-white/10 bg-white/[0.04] text-white hover:border-lime-400 hover:text-lime-400"
                  }`
                }
              >
                <span>
                  <span className="mr-3 text-sm opacity-40">
                    0{index + 1}
                  </span>

                  {link.label}
                </span>

                <ArrowUpRight size={20} />
              </NavLink>
            ))}
          </div>

          {/* BOTTOM */}
          <div className="mt-auto rounded-[28px] border border-white/10 bg-white/[0.04] p-5">
            {!currentUser ? (
              <>
                <p className="mb-4 text-sm text-white/45">
                  Hesabına daxil ol və rezervasiyalarını idarə et.
                </p>

                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl bg-lime-400 py-4 text-center font-black text-black"
                >
                  Daxil ol
                </Link>
              </>
            ) : (
              <>
                <div className="mb-4 flex items-center gap-3">
                  <UserCircle className="text-lime-400" size={34} />

                  <div>
                    <p className="font-black">Profil</p>
                    <p className="text-sm text-white/40">
                      Hesab məlumatların
                    </p>
                  </div>
                </div>

                <Link
                  to="/profile"
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl bg-lime-400 py-4 text-center font-black text-black"
                >
                  Profilə keç
                </Link>

                <button
                  onClick={handleLogout}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-red-400/20 bg-red-500/10 py-4 font-black text-red-300 transition hover:bg-red-500 hover:text-white"
                >
                  <LogOut size={20} />
                  Çıxış et
                </button>
              </>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

export default Navbar;