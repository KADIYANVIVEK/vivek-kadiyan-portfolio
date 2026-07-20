import HeroTech from "./HeroTech";

const HeroContent = () => {
  return (
    <div className="text-center lg:text-left">
      {/* Badge */}
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-medium text-blue-300 sm:text-sm">
        👋 Hi, I'm
      </div>

      {/* Main Heading */}
      <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-7xl">
        Vivek Kadiyan
      </h1>

      {/* Job Title */}
      <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-6xl">
        <span className="bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          React.js
        </span>
        <span className="text-white"> Developer</span>
      </h2>

      <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-6xl">
        & Software Engineer
      </h2>

      {/* Description */}
      <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-gray-400 sm:text-lg sm:leading-8 lg:mx-0">
        4+ years of experience in building scalable web applications using
        React.js, TypeScript, ASP.NET Core and modern cloud technologies.
      </p>

      {/* Buttons */}
      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
        <button className="w-full rounded-xl bg-linear-to-r from-blue-600 to-blue-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/30 sm:w-auto">
          View My Work →
        </button>

        <button className="w-full rounded-xl border border-white/20 px-8 py-4 font-semibold text-white transition-all duration-300 hover:border-blue-500 hover:bg-blue-500/10 sm:w-auto">
          Resume
        </button>
      </div>

      {/* Tech Stack */}
      <div className="mt-12 flex justify-center lg:justify-start">
        <HeroTech />
      </div>
    </div>
  );
};

export default HeroContent;