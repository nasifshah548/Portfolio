const Skills = () => {
  const skills = [
    { name: "React", percentage: 90, color: "#61DAFB" },
    { name: "JavaScript", percentage: 98, color: "#06B6D4" },
    { name: "Python", percentage: 80, color: "#4FC08D" },
    { name: "REST APIs", percentage: 75, color: "#F7DF1E" },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen flex items-center py-20 px-4 sm:px-6 overflow-hidden relative"
    >
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-red-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-5">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />

            <span className="text-sm font-medium dark:text-gray-300 text-gray-700">
              Expertise
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold dark:text-white text-gray-900">
            My <span className="text-red-500 dark:text-red-400">Skills</span>
          </h2>

          <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life and build
            meaningful digital experiences.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {skills.map((x, index) => {
            const radius = 60;
            const circumference = 2 * Math.PI * radius;

            const offset = circumference - (x.percentage / 100) * circumference;

            const size = 150;

            return (
              <div
                key={x.name}
                className="flex flex-col items-center"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                {/* Circular Progress Chart */}
                <div className="relative" style={{ width: size, height: size }}>
                  <svg
                    className="transform -rotate-90"
                    width={size}
                    height={size}
                  >
                    {/* Background Circle */}
                    <circle
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      fill="none"
                      stroke="#E5E7EB"
                      strokeWidth="10"
                      className="dark:stroke-gray-700"
                    />

                    {/* Progress Circle */}
                    <circle
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      fill="none"
                      stroke={x.color}
                      strokeWidth="10"
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                      strokeLinecap="round"
                      className="transition-all duration-1000 ease-out"
                      style={{
                        transition: "stroke-dashoffset 1.5s ease-in-out",
                      }}
                    />
                  </svg>

                  {/* Percentage Display */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <span className="text-3xl font-bold dark:text-white text-gray-900">
                        {x.percentage}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Skill Name */}
                <h3 className="mt-4 text-base font-medium text-center dark:text-gray-200 text-gray-900">
                  <strong>{x.name}</strong>
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
