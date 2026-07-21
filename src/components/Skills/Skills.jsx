import { skillCategories } from "../../data/skillsData";
import SkillCard from "./SkillCard";

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-[#050816] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-14 text-center md:mb-16">

          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-xs font-medium text-blue-400 sm:text-sm">
            My Skills
          </span>

          <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Technologies I Work With
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-gray-400 sm:text-lg">
            Here are the technologies, frameworks, and tools I use to build
            scalable, modern, and high-performance web applications.
          </p>

        </div>

        {/* Categories */}

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">

          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="rounded-3xl border border-white/10 bg-[#0B1220] p-6 transition-all duration-300 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10 sm:p-8"
            >
              <h3 className="mb-6 text-xl font-bold text-blue-400 sm:text-2xl">
                {category.title}
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                {category.skills.map((skill) => (
                  <SkillCard
                    key={skill.name}
                    icon={skill.icon}
                    name={skill.name}
                  />
                ))}

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;