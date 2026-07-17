import { useState } from "react";
import { FaMoon, FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Resume", href: "#resume" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#050816]/80 backdrop-blur-xl">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}

        <a href="#home" className="flex items-center gap-3">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-r from-blue-600 to-blue-500 text-2xl font-bold text-white shadow-lg shadow-blue-500/30">
            VK
          </div>

          <h2 className="text-2xl font-bold tracking-wide text-white">
            Vivek <span className="text-gray-300">Kadiyan</span>
          </h2>

        </a>

        {/* Desktop Menu */}

        <nav className="hidden lg:flex items-center gap-8">

          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="relative font-medium text-gray-300 transition duration-300 hover:text-blue-500 after:absolute after:left-0 after:-bottom-2 after:h-0.5 after:w-0 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.name}
            </a>
          ))}

        </nav>

        {/* Right Side */}

        <div className="hidden lg:flex items-center gap-5">

          <button className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-700 transition-all duration-300 hover:border-blue-500 hover:bg-blue-500">

            <FaMoon className="text-white" />

          </button>

          <button className="rounded-xl bg-linear-to-r from-blue-600 to-blue-500 px-7 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/40">

            Hire Me

          </button>

        </div>

        {/* Mobile Menu Button */}

        <button
          className="text-2xl text-white lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#050816] lg:hidden">

          <nav className="flex flex-col px-6 py-6">

            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="border-b border-white/5 py-4 text-gray-300 transition hover:text-blue-500"
                onClick={() => setMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}

            <button className="mt-6 rounded-xl bg-linear-to-r from-blue-600 to-blue-500 py-3 font-semibold">

              Hire Me

            </button>

          </nav>

        </div>
      )}
    </header>
  );
};

export default Navbar;