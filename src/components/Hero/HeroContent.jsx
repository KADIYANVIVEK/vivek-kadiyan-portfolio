import HeroTech from "./HeroTech";

const HeroContent = () => {
  return (
    <div>
      {/* Badge */}
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
        👋 Hi, I'm
      </div>

      {/* Heading */}
      <h1 className="text-5xl font-extrabold leading-tight text-white lg:text-7xl">
        Vivek Kadiyan
      </h1>

      <h2 className="mt-3 text-4xl font-bold lg:text-6xl">
        <span className="bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          React.js
        </span>
        <span className="text-white"> Developer</span>
      </h2>

      <h2 className="text-4xl font-bold text-white lg:text-6xl">
        & Software Engineer
      </h2>

      {/* Description */}
      <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
        4+ years of experience in building scalable web applications using
        React.js, TypeScript, ASP.NET Core and modern cloud technologies.
      </p>

      {/* Buttons */}
      <div className="mt-10 flex flex-wrap gap-5">
        <button className="rounded-xl bg-linear-to-r from-blue-600 to-blue-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/30">
          View My Work →
        </button>

        <button className="rounded-xl border border-white/20 px-8 py-4 font-semibold text-white transition-all duration-300 hover:border-blue-500 hover:bg-blue-500/10">
          Download Resume
        </button>
      </div>

      {/* Tech Stack */}
      <HeroTech />
    </div>
  );
};

export default HeroContent;