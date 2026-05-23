import { useState } from "react";
import { FaFilm, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/10">

      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <div className="flex items-center gap-2 text-red-500 text-xl md:text-2xl font-black tracking-wide">
          <FaFilm />
          Movie Explorer
        </div>

        <ul className="hidden md:flex gap-8 text-gray-300">

            <a
              href="#home"
              className="hover:text-red-500 transition-all duration-300 cursor-pointer"
            >
              Home
            </a>

            <a
              href="#trending"
              className="hover:text-red-500 transition-all duration-300 cursor-pointer"
            >
              Trending
            </a>

            <a
              href="#genres"
              className="hover:text-red-500 transition-all duration-300 cursor-pointer"
            >
              Genres
            </a>

            <a
              href="#search"
              className="hover:text-red-500 transition-all duration-300 cursor-pointer"
            >
              Search
            </a>

        </ul>

        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </nav>

      {menuOpen && (
        <div className="md:hidden bg-black/95 px-6 pb-6">

          <ul className="flex flex-col gap-4 text-gray-300">
            <li>Home</li>
            <li>Trending</li>
            <li>Genres</li>
            <li>Search</li>
          </ul>

        </div>
      )}

    </header>
  );
}

export default Navbar;