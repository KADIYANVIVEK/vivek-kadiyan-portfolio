import { motion } from "framer-motion";
import profile from "../../assets/images/profile.png";
import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import { fadeRight, fadeUp } from "../../animations/variants";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#050816] pt-24 pb-24 md:pt-32 md:pb-32"
    >
      <HeroBackground />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:gap-24">

        {/* Image Section */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="order-1 relative flex items-center justify-center lg:order-2"
        >
          {/* Glow */}
          <div className="absolute h-56 w-56 rounded-full bg-blue-600/20 blur-3xl sm:h-72 sm:w-72 lg:h-96 lg:w-96"></div>

          <div className="absolute h-44 w-44 rounded-full bg-cyan-500/20 blur-3xl sm:h-56 sm:w-56 lg:h-72 lg:w-72"></div>

          {/* Profile Image */}
          <motion.img
            src={profile}
            alt="Profile"
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10 w-64 sm:w-72 md:w-80 lg:w-107.5 drop-shadow-[0_20px_60px_rgba(59,130,246,0.35)]"
          />

          {/* Stats Card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="absolute -bottom-12 z-20 w-[95%] rounded-3xl border border-white/10 bg-[#0B1220]/80 p-5 backdrop-blur-xl sm:w-full sm:max-w-xl"
          >
            <div className="grid grid-cols-2 gap-5 text-center md:grid-cols-4">

              <div>
                <h3 className="text-2xl font-bold text-white md:text-3xl">
                  5+
                </h3>

                <p className="mt-2 text-xs text-gray-400 sm:text-sm">
                  Years Experience
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white md:text-3xl">
                  08+
                </h3>

                <p className="mt-2 text-xs text-gray-400 sm:text-sm">
                  Projects
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white md:text-3xl">
                  10+
                </h3>

                <p className="mt-2 text-xs text-gray-400 sm:text-sm">
                  Technologies
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white md:text-3xl">
                  100%
                </h3>

                <p className="mt-2 text-xs text-gray-400 sm:text-sm">
                  Client Satisfaction
                </p>
              </div>

            </div>
          </motion.div>
        </motion.div>

        {/* Content */}
        <div className="order-2 lg:order-1">
          <HeroContent />
        </div>

      </div>
    </section>
  );
};

export default Hero;