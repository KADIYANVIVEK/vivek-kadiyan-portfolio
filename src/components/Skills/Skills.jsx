import { skillCategories } from "../../data/skillsData";
import SkillCard from "./SkillCard";

const Skills = () => {
  return (
    <section id="skills" className="bg-[#050816] py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-16 text-center">
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm text-blue-400">
            My Skills
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Technologies I Work With
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-gray-400">
            Here are the technologies, frameworks, and tools I use to build
            scalable, modern, and high-performance web applications.
          </p>
        </div>

        {/* Categories */}
        <div className="grid gap-8 md:grid-cols-2">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="rounded-3xl border border-white/10 bg-[#0B1220] p-8"
            >
              <h3 className="mb-6 text-2xl font-bold text-blue-400">
                {category.title}
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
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