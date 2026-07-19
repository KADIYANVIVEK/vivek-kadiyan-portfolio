const ExperienceCard = ({ experience }) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#0B1220] p-8">

      <div className="flex items-center justify-between">

        <div>

          <h3 className="text-2xl font-bold text-white">
            {experience.role}
          </h3>

          <p className="mt-2 text-blue-400">
            {experience.company}
          </p>

        </div>

        <span className="rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
          {experience.duration}
        </span>

      </div>

      <p className="mt-4 text-gray-400">
        📍 {experience.location}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        {experience.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-300"
          >
            {tech}
          </span>
        ))}
      </div>

      <ul className="mt-6 space-y-3 text-gray-300">
        {experience.achievements.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="text-blue-400">✔</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

    </div>
  );
};

export default ExperienceCard;