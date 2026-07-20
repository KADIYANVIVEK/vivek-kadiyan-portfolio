import { FaDownload, FaFilePdf } from "react-icons/fa";

const Resume = () => {
  return (
    <section
      id="resume"
      className="bg-[#030712] py-20"
    >
      <div className="mx-auto max-w-5xl px-6">

        <div className="text-center">

          <p className="font-semibold uppercase tracking-widest text-blue-400">
            Resume
          </p>

          <h2 className="mt-3 text-4xl font-bold text-white">
            Download My Resume
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400 leading-8">
            Explore my professional experience, technical skills,
            projects, and achievements through my latest resume.
          </p>

        </div>

        <div className="mt-12 rounded-3xl border border-white/10 bg-[#0B1220] p-10 text-center">

          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-red-500/10 text-red-500">
            <FaFilePdf className="text-5xl" />
          </div>

          <h3 className="mt-6 text-2xl font-semibold text-white">
            Vivek_Kadiyan_Resume.pdf
          </h3>

          <p className="mt-3 text-gray-400">
            Updated July 2026
          </p>

          <a
            href="/resume.pdf"
            download
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-blue-700"
          >
            <FaDownload />
            Download Resume
          </a>

        </div>

      </div>
    </section>
  );
};

export default Resume;