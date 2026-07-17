import { technologies } from "../../data/heroData";

const HeroTech = () => {
  return (
    <div className="mt-12 flex flex-wrap items-center gap-5">
      {technologies.map((tech) => {
        const Icon = tech.icon;

        return (
          <div
            key={tech.id}
            className="group flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-[#0B1220] transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/30"
          >
            <Icon
              className={`text-3xl ${tech.color} transition-transform duration-300 group-hover:scale-125`}
            />
          </div>
        );
      })}
    </div>
  );
};

export default HeroTech;