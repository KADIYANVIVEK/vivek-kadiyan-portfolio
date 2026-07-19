import { experiences } from "../../data/experienceData";
import ExperienceCard from "./ExperienceCard";

const Experience = () => {
  return (
    <section id="experience" className="bg-[#050816] py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-16 text-center">
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm text-blue-400">
            Experience
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            My Professional Journey
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-gray-400">
            Over 4+ years of experience building enterprise-grade web
            applications using React.js, ASP.NET Core, SQL Server, Azure, and
            modern development practices.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mx-auto max-w-5xl">
          {/* Vertical Line */}
          <div className="absolute left-4 top-0 h-full w-1 rounded bg-blue-500/30 md:left-1/2 md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <div
                key={experience.id}
                className={`relative flex w-full ${
                  index % 2 === 0
                    ? "md:justify-start"
                    : "md:justify-end"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 top-8 z-10 h-4 w-4 rounded-full border-4 border-[#050816] bg-blue-500 md:left-1/2 md:-translate-x-1/2"></div>

                {/* Card */}
                <div className="ml-12 w-full md:ml-0 md:w-[46%]">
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