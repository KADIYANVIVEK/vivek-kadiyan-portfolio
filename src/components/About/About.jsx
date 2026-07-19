import profile from "../../assets/images/about.png";
import AboutCard from "./AboutCard";
import { aboutInfo } from "../../data/aboutData";

const About = () => {
  return (
    <section
      id="about"
      className="bg-[#050816] py-28"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mb-20 text-center">

          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm text-blue-400">

            About Me

          </span>

          <h2 className="mt-6 text-5xl font-bold">

            Know Me Better

          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-gray-400">

            Passionate Full Stack Developer with 4+ years of experience
            building scalable web applications using React, .NET and Azure.

          </p>

        </div>

        {/* Grid */}

        <div className="grid gap-12 lg:grid-cols-3">

          {/* Left */}

          <div className="rounded-3xl border border-white/10 bg-[#0B1220] p-6">

            <img
              src={profile}
              alt="About"
              className="rounded-2xl"
            />

          </div>

          {/* Center */}

          <div>

            <h3 className="text-3xl font-bold">

              Building Modern Digital Products

            </h3>

            <p className="mt-8 leading-8 text-gray-400">

              I specialize in React.js, ASP.NET Core,
              TypeScript, SQL Server and Azure.

              My goal is to create clean, scalable,
              user-friendly applications that solve
              real business problems.

            </p>

            <p className="mt-6 leading-8 text-gray-400">

              I love writing reusable code,
              improving performance and building
              beautiful user experiences.

            </p>

            <button className="mt-10 rounded-xl bg-linear-to-r from-blue-600 to-blue-500 px-8 py-4 font-semibold transition hover:scale-105">

              Download Resume

            </button>

          </div>

          {/* Right */}

          <div className="rounded-3xl border border-white/10 bg-[#0B1220] p-8">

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