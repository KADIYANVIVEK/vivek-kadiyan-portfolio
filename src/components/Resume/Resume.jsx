import { FaDownload, FaFilePdf } from "react-icons/fa";

const Resume = () => {
  return (
    <section
      id="resume"
      className="bg-[#030712] py-20 md:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}

        <div className="text-center">

          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400 sm:text-sm">
            Resume
          </p>

          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Download My Resume
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
            Explore my professional experience,
            technical skills, projects,
            and achievements through my latest resume.
          </p>

        </div>

        {/* Resume Card */}

        <div className="mt-12 rounded-3xl border border-white/10 bg-[#0B1220] p-6 text-center transition-all duration-300 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10 sm:p-8 lg:p-10">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10 text-red-500 sm:h-24 sm:w-24">
            <FaFilePdf className="text-4xl sm:text-5xl" />
          </div>

          <h3 className="mt-6 break-all text-xl font-semibold text-white sm:text-2xl">
            Vivek_Kadiyan_Full_Stack_Developer_Resume.pdf
          </h3>

          <p className="mt-3 text-sm text-gray-400 sm:text-base">
            Updated July 2026
          </p>

          <a
            href="/Vivek_Kadiyan_Full_Stack_Developer_Resume.pdf"
            download
            className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-blue-700 sm:w-auto sm:px-8"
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