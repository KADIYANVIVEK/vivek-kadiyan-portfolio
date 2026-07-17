const AboutCard = ({ icon: Icon, title, value }) => {
  return (
    <div className="flex items-center gap-4 border-b border-white/10 py-5">

      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#101827] text-blue-500">

        <Icon className="text-xl" />

      </div>

      <div>

        <p className="text-sm text-gray-400">

          {title}

        </p>

        <h4 className="font-medium text-white">

          {value}

        </h4>

      </div>

    </div>
  );
};

export default AboutCard;