const ProjectCard = ({ project }) => {
  return (
    <div className="group overflow-hidden rounded-3xl border border-white/10 bg-[#0B1220] transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/10">

      {/* Image */}

      <div className="overflow-hidden">

        <img
          src={project.image}
          alt={project.title}
          className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-60"
        />

      </div>

      <div className="p-5 sm:p-6">

        {/* Title */}

        <h3 className="text-xl font-bold text-white sm:text-2xl">
          {project.title}
        </h3>

        <p className="mt-2 text-base text-blue-400">
          {project.subtitle}
        </p>

        {/* Description */}

        <p className="mt-5 text-base leading-7 text-gray-400">
          {project.description}
        </p>

        {/* Technologies */}

        <div className="mt-6 flex flex-wrap gap-2">

          {project.technologies.map((tech) => (

            <span
              key={tech}
              className="rounded-full bg-blue-500/10 px-3 py-2 text-xs text-blue-300 sm:text-sm"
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
                className="flex items-start gap-2 text-sm text-gray-300 sm:text-base"
              >

                <span className="mt-1 text-blue-400">
                  ✔
                </span>

                <span>{feature}</span>

              </li>

            ))}

          </ul>

        </div>

        {/* Buttons */}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">

          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-xl bg-blue-600 px-5 py-3 text-center font-medium text-white transition-all duration-300 hover:bg-blue-700 sm:w-auto"
          >
            Live Demo
          </a>

          {/*<a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-xl border border-blue-500 px-5 py-3 text-center font-medium text-blue-400 transition-all duration-300 hover:bg-blue-500 hover:text-white sm:w-auto"
          >
            GitHub
          </a> */}
          
        </div>

      </div>

    </div>
  );
};

export default ProjectCard;