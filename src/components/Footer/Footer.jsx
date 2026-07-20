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
      <div className="mx-auto max-w-7xl px-6 py-14">

        {/* Top */}
        <div className="grid gap-10 md:grid-cols-3">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold text-white">
              Vivek Kadiyan
            </h2>

            <p className="mt-3 text-gray-400">
              Frontend Developer | React Developer | .NET Developer
            </p>

            <p className="mt-4 leading-7 text-gray-400">
              Passionate about building fast, scalable and beautiful web
              applications with modern technologies.
            </p>

            <div className="mt-6 flex gap-4">
              <a
                href="https://github.com/Kadiyanvivek"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white/5 p-3 text-xl text-white transition hover:bg-blue-600"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/vivekkadiyan"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white/5 p-3 text-xl text-white transition hover:bg-blue-600"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:kadiyanvivek0455@gmail.com"
                className="rounded-xl bg-white/5 p-3 text-xl text-white transition hover:bg-blue-600"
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
                    className="transition hover:text-blue-400"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to Top */}
          <div>
            <h3 className="mb-5 text-xl font-semibold text-white">
              Let's Connect
            </h3>

            <p className="text-gray-400 leading-7">
              Open to exciting opportunities and collaborations.
            </p>

            <a
              href="#home"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              <FaArrowUp />
              Back to Top
            </a>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center text-sm text-gray-500 md:flex-row">

          <p>
            © {2022} Vivek Kadiyan. All Rights Reserved.
          </p>

          <p>
            Built with ❤️ using React
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;