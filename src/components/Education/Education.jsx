import { education, certifications } from "../../data/educationData";
import EducationCard from "./EducationCard";

const Education = () => {
  return (
    <section id="education" className="bg-[#050816] py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-16 text-center">
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm text-blue-400">
            Education & Certifications
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Learning Never Stops
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-gray-400">
            My academic background and professional certifications that
            strengthen my expertise in modern software development.
          </p>
        </div>

        {/* Content */}
        <div className="grid gap-10 lg:grid-cols-2">

          {/* Education */}
          <div>
            <h3 className="mb-6 text-3xl font-bold text-white">
              🎓 Education
            </h3>

            {education.map((item) => (
              <EducationCard
                key={item.id}
                education={item}
              />
            ))}
          </div>

          {/* Certifications */}
          <div>
            <h3 className="mb-6 text-3xl font-bold text-white">
              🏆 Certifications
            </h3>

            <div className="rounded-3xl border border-white/10 bg-[#0B1220] p-8">
              <div className="space-y-5">
                {certifications.map((certificate) => (
                  <div
                    key={certificate.id}
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#101827] p-4"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-xl text-blue-400">
                      ✓
                    </div>

                    <h4 className="text-lg font-medium text-white">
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