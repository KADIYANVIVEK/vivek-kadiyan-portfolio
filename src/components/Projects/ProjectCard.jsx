const ProjectCard = ({ project }) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0B1220] transition duration-300 hover:-translate-y-2 hover:border-blue-500">

      {/* Project Image */}
      <img
        src={project.image}
        alt={project.title}
        className="h-60 w-full object-cover"
      />

      <div className="p-6">
        {/* Title */}
        <h3 className="text-2xl font-bold text-white">
          {project.title}
        </h3>

        <p className="mt-2 text-blue-400">
          {project.subtitle}
        </p>

        {/* Description */}
        <p className="mt-5 leading-7 text-gray-400">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Features */}
        <div className="mt-6">
          <h4 className="mb-3 font-semibold text-white">
            Key Features
          </h4>

          <ul className="space-y-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 text-gray-300"
              >
                <span className="text-blue-400">✔</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex gap-4">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Live Demo
          </a>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-blue-500 px-5 py-3 font-medium text-blue-400 transition hover:bg-blue-500 hover:text-white"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;