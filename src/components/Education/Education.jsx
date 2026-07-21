import { education, certifications } from "../../data/educationData";
import EducationCard from "./EducationCard";

const Education = () => {
  return (
    <section
      id="education"
      className="bg-[#050816] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}

        <div className="mb-14 text-center md:mb-16">

          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-xs font-medium text-blue-400 sm:text-sm">
            Education & Certifications
          </span>

          <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Learning Never Stops
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-gray-400 sm:text-lg">
            My academic background and professional certifications
            that strengthen my expertise in modern software development.
          </p>

        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">

          {/* Education */}

          <div>

            <h3 className="mb-6 text-2xl font-bold text-white sm:text-3xl">
              🎓 Education
            </h3>

            <div className="space-y-6">
              {education.map((item) => (
                <EducationCard
                  key={item.id}
                  education={item}
                />
              ))}
            </div>

          </div>

          {/* Certifications */}

          <div>

            <h3 className="mb-6 text-2xl font-bold text-white sm:text-3xl">
              🏆 Certifications
            </h3>

            <div className="rounded-3xl border border-white/10 bg-[#0B1220] p-6 transition-all duration-300 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10 sm:p-8">

              <div className="space-y-4 sm:space-y-5">

                {certifications.map((certificate) => (

                  <div
                    key={certificate.id}
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#101827] p-4 transition-all duration-300 hover:border-blue-500/40"
                  >

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-lg text-blue-400 sm:h-12 sm:w-12 sm:text-xl">
                      ✓
                    </div>

                    <h4 className="text-base font-medium text-white sm:text-lg">
                      {certificate.title}
                    </h4>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Education;