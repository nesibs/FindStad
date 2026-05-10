import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, UserCircle, X, ArrowUpRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const links = [
  { label: "Əsas səhifə", to: "/" },
  { label: "Stadionlar", to: "/stadiums" },
  { label: "Komandalar", to: "/teams" },
  { label: "Bizimlə əlaqə", to: "/contact" },
];

function Navbar() {
  const { currentUser } = useAuth();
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

  return (
    <>
      <nav
        className={`fixed left-0 top-0 z-50 w-full px-4 transition-all duration-500 ${
          showNav ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="mx-auto mt-4 flex h-[74px] max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/45 px-6 text-white shadow-2xl backdrop-blur-2xl md:px-8">
          <Link
            to="/"
            className="group flex items-center gap-2 text-xl font-black tracking-[-0.04em]"
          >
            FIND<span className="text-lime-400">STAD</span>
            <span className="transition group-hover:rotate-12">⚽</span>
          </Link>

          <div className="hidden items-center gap-10 text-sm font-semibold text-white/70 md:flex">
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

          <div className="hidden items-center gap-5 md:flex">
            {!currentUser ? (
              <Link
                to="/login"
                className="rounded-full bg-lime-400 px-5 py-3 text-sm font-black text-black transition hover:scale-105 hover:shadow-[0_0_35px_rgba(163,230,53,0.4)]"
              >
                Daxil ol
              </Link>
            ) : (
              <Link
                to="/profile"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-lime-400 hover:text-lime-400"
              >
                <UserCircle size={28} />
              </Link>
            )}
          </div>

          <button
            onClick={() => setOpen(true)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white md:hidden"
          >
            <Menu size={26} />
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[60] bg-black/70 backdrop-blur-md transition ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        onClick={() => setOpen(false)}
      />

      <aside
        className={`fixed right-0 top-0 z-[70] h-full w-[86%] max-w-sm border-l border-white/10 bg-zinc-950 p-6 text-white shadow-2xl transition duration-500 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-lime-400/20 blur-[90px]" />

        <div className="relative z-10 flex h-full flex-col">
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
                    <p className="text-sm text-white/40">Hesab məlumatların</p>
                  </div>
                </div>

                <Link
                  to="/profile"
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl bg-lime-400 py-4 text-center font-black text-black"
                >
                  Profilə keç
                </Link>
              </>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

export default Navbar;