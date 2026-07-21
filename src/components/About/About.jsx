import profile from "../../assets/images/about.png";
import AboutCard from "./AboutCard";
import { aboutInfo } from "../../data/aboutData";

const About = () => {
  return (
    <section
      id="about"
      className="bg-[#050816] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-14 text-center md:mb-20">

          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-xs font-medium text-blue-400 sm:text-sm">
            About Me
          </span>

          <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Know Me Better
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-gray-400 sm:text-lg">
            Passionate Full Stack Developer with 4+ years of experience
            building scalable web applications using React, .NET and Azure.
          </p>

        </div>

        {/* Grid */}
        <div className="grid items-center gap-10 lg:grid-cols-3 lg:gap-14">

          {/* Left */}
          <div className="mx-auto w-full max-w-sm rounded-3xl border border-white/10 bg-[#0B1220] p-5">

            <img
              src={profile}
              alt="About"
              className="w-full rounded-2xl object-cover"
            />

          </div>

          {/* Center */}
          <div className="text-center lg:text-left">

            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Building Modern Digital Products
            </h3>

            <p className="mt-6 text-base leading-7 text-gray-400 sm:text-lg sm:leading-8">

              I specialize in React.js, ASP.NET Core,
              TypeScript, SQL Server and Azure.

              My goal is to create clean, scalable,
              user-friendly applications that solve
              real business problems.

            </p>

            <p className="mt-6 text-base leading-7 text-gray-400 sm:text-lg sm:leading-8">

              I love writing reusable code,
              improving performance and building
              beautiful user experiences.

            </p>

            <button className="mt-8 w-full rounded-xl bg-linear-to-r from-blue-600 to-blue-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/30 sm:w-auto">

              Download Resume

            </button>

          </div>

          {/* Right */}
          <div className="rounded-3xl border border-white/10 bg-[#0B1220] p-6 sm:p-8">

            {aboutInfo.map((item) => (
              <AboutCard
                key={item.id}
                icon={item.icon}
                title={item.title}
                value={item.value}
              />
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;