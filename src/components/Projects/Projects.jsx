import { projects } from "../../data/projectsData";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-[#050816] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}

        <div className="mb-14 text-center md:mb-16">

          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-xs font-medium text-blue-400 sm:text-sm">
            Featured Projects
          </span>

          <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Some Things I've Built
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-gray-400 sm:text-lg">
            A collection of enterprise applications,
            travel platforms, dashboards,
            and full-stack solutions built using
            modern web technologies.
          </p>

        </div>

        {/* Grid */}

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">

          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;