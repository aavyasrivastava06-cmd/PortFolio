import {
  FaLaptopCode,
  FaBriefcase,
  FaCode,
  FaShoppingBag,
  FaJava,
} from "react-icons/fa";

function ExperienceSection() {

  const experiences = [
    {
      icon: <FaLaptopCode />,
      title: "Full Stack Developer",
      subtitle: "Self Learning & Freelance",
      duration: "2024 - Present",

      description:
        "Passionately building modern responsive web applications and continuously improving frontend, backend and UI/UX development skills.",
    },

    {
      icon: <FaBriefcase />,
      title: "Internship",
      subtitle:
        "EduSkills | Java Full Stack Developer Virtual Internship",

      duration: "27 July, 2025 - 27 Sep, 2025",

      description:
        "Worked on Java Full Stack technologies, development workflows and practical implementation of modern web development concepts.",
    },

    {
      icon: <FaCode />,
      title: "Portfolio Website",

      subtitle: "Personal Branding Project",

      duration: "2025",

      description:
        "Built a premium cinematic developer portfolio using React, Tailwind CSS, animations and responsive modern UI design principles.",
    },

    {
      icon: <FaShoppingBag />,
      title: "E-commerce Project",

      subtitle: "Frontend + Full Stack UI",

      duration: "2025",

      description:
        "Designed and developed a modern ecommerce platform with responsive layouts, smooth interactions and engaging product showcase.",
    },

    {
      icon: <FaJava />,
      title: "DSA / Java Journey",

      subtitle: "Problem Solving & Core Concepts",

      duration: "Ongoing",

      description:
        "Actively strengthening programming fundamentals, logic building and data structure concepts using Java and problem solving.",
    },
  ];

  return (
    <section
      id="experience"
      className="
        relative
        z-10
        px-6
        lg:px-16
        py-20
      "
    >

      <div className="max-w-5xl mx-auto">

        {/* HEADING */}
        <div className="text-center mb-16">

          <p className="text-violet-400 tracking-[4px] uppercase text-sm mb-4">
            Career Journey
          </p>

          <h2
            className="
              text-4xl
              md:text-5xl
              font-black
              text-white
              mb-5
            "
          >
            My{" "}

            <span
              className="
                bg-gradient-to-r
                from-violet-500
                to-cyan-400
                bg-clip-text
                text-transparent
              "
            >
              Experience
            </span>
          </h2>

          <p
            className="
              text-zinc-400
              max-w-2xl
              mx-auto
              leading-relaxed
            "
          >
            My journey of learning, development and
            building modern digital experiences through
            projects, internships and continuous growth.
          </p>

        </div>

        {/* TIMELINE */}
        <div className="relative">

          {/* CENTER LINE */}
          <div
            className="
              absolute
              left-5
              top-0
              w-[3px]
              h-full
              bg-gradient-to-b
              from-violet-500
              via-cyan-400
              to-violet-500
              rounded-full
            "
          >

            {/* MOVING LIGHT */}
            <div
              className="
                absolute
                top-0
                left-0
                w-full
                h-24
                bg-white
                blur-md
                opacity-70
                animate-[timelineMove_3s_linear_infinite]
              "
            ></div>

          </div>

          {/* EXPERIENCE ITEMS */}
          <div className="space-y-12">

            {experiences.map((item, index) => (
              <div
                key={index}
                className="
                  relative
                  flex
                  items-start
                  gap-8
                  group
                "
              >

                {/* ICON */}
                <div
                  className="
                    relative
                    z-10
                    w-10
                    h-10
                    rounded-full
                    bg-gradient-to-r
                    from-violet-600
                    to-cyan-500
                    flex
                    items-center
                    justify-center
                    text-white
                    text-lg
                    shadow-[0_0_25px_rgba(139,92,246,0.7)]
                    group-hover:scale-110
                    group-hover:rotate-6
                    transition-all
                    duration-500
                  "
                >

                  {item.icon}

                  {/* PULSE */}
                  <div
                    className="
                      absolute
                      inset-0
                      rounded-full
                      border
                      border-cyan-400/40
                      animate-ping
                    "
                  ></div>

                </div>

                {/* CARD */}
                <div
                  className="
                    relative
                    flex-1
                    overflow-hidden
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/5
                    backdrop-blur-xl
                    p-6
                    shadow-[0_10px_40px_rgba(0,0,0,0.7)]
                    hover:border-violet-500/40
                    hover:-translate-y-1
                    transition-all
                    duration-500
                  "
                >

                  {/* GLOW */}
                  <div
                    className="
                      absolute
                      inset-0
                      opacity-0
                      group-hover:opacity-100
                      transition-all
                      duration-500
                      bg-gradient-to-br
                      from-violet-500/10
                      to-cyan-400/10
                    "
                  ></div>

                  <div className="relative z-10">

                    {/* DURATION */}
                    <p
                      className="
                        text-cyan-400
                        text-sm
                        font-medium
                        mb-2
                      "
                    >
                      {item.duration}
                    </p>

                    {/* TITLE */}
                    <h3
                      className="
                        text-2xl
                        font-bold
                        text-white
                        mb-2
                      "
                    >
                      {item.title}
                    </h3>

                    {/* SUBTITLE */}
                    <p
                      className="
                        text-violet-300
                        mb-4
                        font-medium
                      "
                    >
                      {item.subtitle}
                    </p>

                    {/* DESCRIPTION */}
                    <p
                      className="
                        text-zinc-400
                        leading-relaxed
                      "
                    >
                      {item.description}
                    </p>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

export default ExperienceSection;