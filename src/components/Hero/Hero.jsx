import { motion } from "framer-motion";
import profile from "../../assets/images/profile.png";
import { technologies } from "../../data/heroData";
import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#050816] pt-32 pb-36"
    >
      <HeroBackground />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        {/* Left Side */}

        <HeroContent />

        {/* Right Side */}

        <div className="relative flex items-center justify-center">
          {/* Glow */}

          <div className="absolute h-96 w-96 rounded-full bg-blue-600/20 blur-3xl"></div>

          <div className="absolute h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl"></div>

          {/* Image */}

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
            className="relative z-10 w-[430px] drop-shadow-[0_20px_60px_rgba(59,130,246,0.35)]"
          />

          {/* Stats Card */}

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            className="absolute -bottom-14 z-20 w-full max-w-xl rounded-3xl border border-white/10 bg-[#0B1220]/80 p-6 backdrop-blur-xl"
          >
            <div className="grid grid-cols-4 gap-6 text-center">
              <div>
                <h3 className="text-3xl font-bold text-white">4+</h3>

                <p className="mt-2 text-sm text-gray-400">Years Experience</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">08+</h3>

                <p className="mt-2 text-sm text-gray-400">Projects</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">10+</h3>

                <p className="mt-2 text-sm text-gray-400">Technologies</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">100%</h3>

                <p className="mt-2 text-sm text-gray-400">
                  Client Satisfaction
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
