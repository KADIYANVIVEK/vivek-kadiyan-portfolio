const SkillCard = ({ icon: Icon, name }) => {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#0B1220] p-4 transition duration-300 hover:-translate-y-1 hover:border-blue-500">
      <Icon className="text-3xl text-blue-500" />

      <h4 className="text-lg font-medium text-white">
        {name}
      </h4>
    </div>
  );
};

export default SkillCard;