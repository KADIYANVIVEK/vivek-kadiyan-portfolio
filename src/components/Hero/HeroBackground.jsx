const HeroBackground = () => {
  return (
    <>
      {/* Blue Glow */}

      <div className="absolute right-0 top-10 h-[550px] w-[550px] rounded-full bg-blue-600/10 blur-[140px]" />

      {/* Cyan Glow */}

      <div className="absolute right-24 top-40 h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-[120px]" />

      {/* Grid */}

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(to right,#ffffff 1px,transparent 1px),
            linear-gradient(to bottom,#ffffff 1px,transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
    </>
  );
};

export default HeroBackground;