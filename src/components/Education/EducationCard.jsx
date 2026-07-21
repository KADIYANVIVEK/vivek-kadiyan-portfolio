const EducationCard = ({ education }) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#0B1220] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10 sm:p-8">

      <h3 className="text-xl font-bold text-white sm:text-2xl">
        {education.degree}
      </h3>

      <p className="mt-2 text-base text-blue-400">
        {education.specialization}
      </p>

      <p className="mt-5 text-gray-300">
        {education.institute}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">

        <span className="rounded-full bg-blue-500/10 px-4 py-2 text-xs text-blue-300 sm:text-sm">
          {education.duration}
        </span>

        <span className="rounded-full bg-green-500/10 px-4 py-2 text-xs text-green-300 sm:text-sm">
          {education.grade}
        </span>

      </div>

      <p className="mt-6 text-sm text-gray-400 sm:text-base">
        📍 {education.location}
      </p>

    </div>
  );
};

export default EducationCard;