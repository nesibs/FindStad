import { Link } from "react-router-dom";
import { Menu, UserCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { currentUser } = useAuth();

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/20 bg-black/20 backdrop-blur-sm">
      <div className="mx-auto flex h-[75px] max-w-7xl items-center justify-between px-10">
        <Link to="/" className="flex items-center gap-2 text-white font-bold tracking-wide">
          FINDSTAD <span className="text-lime-400 text-xl">⚽</span>
        </Link>

        <div className="hidden md:flex items-center gap-12 text-white text-sm">
          <Link to="/" className="hover:text-lime-400">Əsas səhifə</Link>
          <Link to="/stadiums" className="hover:text-lime-400">Stadionlar</Link>
          <Link to="/teams" className="hover:text-lime-400">Komandalar</Link>
          <Link to="/contact" className="hover:text-lime-400">Bizimlə əlaqə</Link>

          {!currentUser ? (
            <Link to="/login" className="hover:text-lime-400">
              Daxil ol
            </Link>
          ) : (
            <Link to="/profile" className="hover:text-lime-400">
              <UserCircle size={28} />
            </Link>
          )}
        </div>

        <button className="text-white">
          <Menu size={28} />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;