const EducationCard = ({ education }) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#0B1220] p-8">

      <h3 className="text-2xl font-bold text-white">
        {education.degree}
      </h3>

      <p className="mt-2 text-blue-400">
        {education.specialization}
      </p>

      <p className="mt-5 text-gray-300">
        {education.institute}
      </p>

      <div className="mt-6 flex flex-wrap gap-4">

        <span className="rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
          {education.duration}
        </span>

        <span className="rounded-full bg-green-500/10 px-4 py-2 text-sm text-green-300">
          {education.grade}
        </span>

      </div>

      <p className="mt-6 text-gray-400">
        📍 {education.location}
      </p>

    </div>
  );
};

export default EducationCard;