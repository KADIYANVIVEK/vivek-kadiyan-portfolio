import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#030712]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">

        {/* Top */}

        <div className="grid gap-10 text-center md:grid-cols-3 md:text-left">

          {/* Brand */}

          <div>

            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Vivek Kadiyan
            </h2>

            <p className="mt-3 text-sm text-gray-400 sm:text-base">
              Frontend Developer | React Developer | .NET Developer
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-400 sm:text-base">
              Passionate about building fast,
              scalable and beautiful web applications
              with modern technologies.
            </p>

            <div className="mt-6 flex justify-center gap-4 md:justify-start">

              <a
                href="https://github.com/KADIYANVIVEK"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white/5 p-3 text-xl text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-600"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/vivekkadiyan"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white/5 p-3 text-xl text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-600"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:kadiyanvivek0455@gmail.com"
                className="rounded-xl bg-white/5 p-3 text-xl text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-600"
              >
                <FaEnvelope />
              </a>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="mb-5 text-xl font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">

              {[
                "Home",
                "About",
                "Skills",
                "Experience",
                "Projects",
                "Contact",
              ].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="transition-colors duration-300 hover:text-blue-400"
                  >
                    {item}
                  </a>
                </li>
              ))}

            </ul>

          </div>

          {/* CTA */}

          <div>

            <h3 className="mb-5 text-xl font-semibold text-white">
              Let's Connect
            </h3>

            <p className="text-sm leading-7 text-gray-400 sm:text-base">
              Open to exciting opportunities,
              freelance projects and collaborations.
            </p>

            <a
              href="#home"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30"
            >
              <FaArrowUp />
              Back to Top
            </a>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center text-sm text-gray-500 md:flex-row">

          <p>
            © {year} Vivek Kadiyan. All Rights Reserved.
          </p>

          <p>
            Built with ❤️ using React & Tailwind CSS
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;