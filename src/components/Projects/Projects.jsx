import { projects } from "../../data/projectsData";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  return (
    <section id="projects" className="bg-[#050816] py-28">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="mb-16 text-center">

          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm text-blue-400">
            Featured Projects
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Some Things I've Built
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-gray-400">
            A collection of enterprise applications, travel platforms,
            dashboards, and full-stack solutions built using modern web
            technologies.
          </p>

        </div>

        {/* Projects Grid */}

        <div className="grid gap-10 lg:grid-cols-2">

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