const SkillCard = ({ icon: Icon, name }) => {
  return (
    <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111827] p-4 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20">

      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 transition-all duration-300 group-hover:bg-blue-500/20">

        <Icon className="text-2xl text-blue-500 transition-transform duration-300 group-hover:scale-110" />

      </div>

      <h4 className="text-base font-medium text-white sm:text-lg">
        {name}
      </h4>

    </div>
  );
};

export default SkillCard;