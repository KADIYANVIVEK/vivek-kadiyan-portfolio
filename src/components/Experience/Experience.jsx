import { experiences } from "../../data/experienceData";
import ExperienceCard from "./ExperienceCard";

const Experience = () => {
  return (
    <section
      id="experience"
      className="bg-[#050816] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-14 text-center md:mb-16">

          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-xs font-medium text-blue-400 sm:text-sm">
            Experience
          </span>

          <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            My Professional Journey
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-gray-400 sm:text-lg">
            Over 4+ years of experience building enterprise-grade web
            applications using React.js, ASP.NET Core, SQL Server, Azure,
            and modern development practices.
          </p>

        </div>

        {/* Timeline */}

        <div className="relative mx-auto max-w-6xl">

          {/* Line */}

          <div className="absolute left-5 top-0 h-full w-1 rounded-full bg-blue-500/30 lg:left-1/2 lg:-translate-x-1/2"></div>

          <div className="space-y-10 md:space-y-12">

            {experiences.map((experience, index) => (

              <div
                key={experience.id}
                className={`relative flex w-full ${
                  index % 2 === 0
                    ? "lg:justify-start"
                    : "lg:justify-end"
                }`}
              >

                {/* Dot */}

                <div className="absolute left-3 top-8 z-10 h-5 w-5 rounded-full border-4 border-[#050816] bg-blue-500 lg:left-1/2 lg:-translate-x-1/2"></div>

                {/* Card */}

                <div className="ml-12 w-full lg:ml-0 lg:w-[46%]">

                  <ExperienceCard experience={experience} />

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;