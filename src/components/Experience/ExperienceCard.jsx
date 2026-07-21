const ExperienceCard = ({ experience }) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#0B1220] p-5 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10 sm:p-8">

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

        <div>

          <h3 className="text-xl font-bold text-white sm:text-2xl">
            {experience.role}
          </h3>

          <p className="mt-2 text-base text-blue-400">
            {experience.company}
          </p>

        </div>

        <span className="w-fit rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
          {experience.duration}
        </span>

      </div>

      <p className="mt-4 text-sm text-gray-400 sm:text-base">
        📍 {experience.location}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">

        {experience.technologies.map((tech) => (

          <span
            key={tech}
            className="rounded-full bg-blue-500/10 px-3 py-2 text-xs text-blue-300 sm:px-4 sm:text-sm"
          >
            {tech}
          </span>

        ))}

      </div>

      <ul className="mt-6 space-y-3">

        {experience.achievements.map((item) => (

          <li
            key={item}
            className="flex items-start gap-3 text-sm text-gray-300 sm:text-base"
          >

            <span className="mt-1 text-blue-400">✔</span>

            <span>{item}</span>

          </li>

        ))}

      </ul>

    </div>
  );
};

export default ExperienceCard;