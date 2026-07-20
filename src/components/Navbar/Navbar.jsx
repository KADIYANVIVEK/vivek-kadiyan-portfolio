import { useState } from "react";
import { FaMoon, FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Resume", href: "#resume" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#050816]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-r from-blue-600 to-blue-500 text-lg font-bold text-white shadow-lg shadow-blue-500/30 md:h-12 md:w-12 md:text-xl lg:h-14 lg:w-14 lg:rounded-2xl lg:text-2xl">
            VK
          </div>

          <h2 className="text-lg font-bold tracking-wide text-white md:text-xl lg:text-2xl">
            Vivek <span className="text-gray-300">Kadiyan</span>
          </h2>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 lg:flex xl:gap-8">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="relative font-medium text-gray-300 transition-all duration-300 hover:text-blue-500 after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-0 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Desktop Right Side */}
        <div className="hidden items-center gap-4 lg:flex">
          <button className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-white transition-all duration-300 hover:border-blue-500 hover:bg-blue-500 xl:h-12 xl:w-12">
            <FaMoon />
          </button>

          <a
            href="#contact"
            className="rounded-xl bg-linear-to-r from-blue-600 to-blue-500 px-5 py-2.5 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/40 xl:px-7 xl:py-3"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-white transition lg:hidden"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-[#050816] transition-all duration-500 lg:hidden ${
          menuOpen ? "max-h-175" : "max-h-0 border-none"
        }`}
      >
        <nav className="flex flex-col px-6 py-4">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-white/5 py-4 text-lg text-gray-300 transition-all duration-300 hover:pl-2 hover:text-blue-500"
            >
              {item.name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-6 rounded-xl bg-linear-to-r from-blue-600 to-blue-500 py-3 text-center font-semibold text-white transition-all duration-300 hover:scale-[1.02]"
          >
            Hire Me
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;