import {
  FaReact,
  FaNodeJs,
  FaGithub,
  FaJava,
  FaHtml5,
  FaCss3Alt
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiMongodb,
  SiMysql,
} from "react-icons/si";

function SkillsSection() {

  const skills = [
  {
    name: "HTML5",
    icon: <FaHtml5 className="text-[#E34F26]" />,
    progress: "95%",
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt className="text-[#1572B6]" />,
    progress: "90%",
  },
  {
    name: "React JS",
    icon: <FaReact className="text-[#61DBFB]" />,
    progress: "75%",
  },

  {
    name: "JavaScript",
    icon: <SiJavascript className="text-[#F7DF1E]" />,
    progress: "70%",
  },

  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss className="text-[#38BDF8]" />,
    progress: "90%",
  },

  {
    name: "Node JS",
    icon: <FaNodeJs className="text-[#68A063]" />,
    progress: "65%",
  },

  {
    name: "MongoDB",
    icon: <SiMongodb className="text-[#4DB33D]" />,
    progress: "62%",
  },

  {
    name: "Java",
    icon: <FaJava className="text-[#f89820]" />,
    progress: "85%",
  },

  {
    name: "MySQL",
    icon: <SiMysql className="text-[#00758F]" />,
    progress: "80%",
  },

  {
    name: "GitHub",
    icon: <FaGithub className="text-white" />,
    progress: "82%",
  },
];

  const softSkills = [
    "Problem Solving",
    "Leadership",
    "Team Work",
    "Communication",
    "Creativity",
    "Adaptability"
  ];

  return (
    <section
      id="skills"
      className="
        relative
        z-10
        min-h-screen
        flex
        items-center
        justify-center
        px-6
        lg:px-16
        py-24
      "
    >

      <div className="max-w-6xl w-full">

        {/* HEADING */}
        <div className="text-center mb-16">

          <p className="text-violet-400 tracking-[4px] uppercase text-sm mb-4">
            Technical Expertise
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
              Skills ?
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
            I specialize in modern web technologies and
            crafting visually engaging, responsive and
            high-performance digital experiences.
          </p>

        </div>

        {/* SKILL GRID */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-6
          "
        >

          {skills.map((skill, index) => (
            <div
              key={index}
              className="
                group
                relative
                overflow-hidden
                rounded-2xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                p-6
                hover:-translate-y-2
                hover:border-violet-500/40
                transition-all
                duration-500
                shadow-[0_10px_40px_rgba(0,0,0,0.6)]
              "
            >

              {/* Glow */}
              <div
                className="
                  absolute
                  inset-0
                  opacity-0
                  group-hover:opacity-100
                  bg-gradient-to-br
                  from-violet-500/10
                  to-cyan-400/10
                  transition-all
                  duration-500
                "
              ></div>

              {/* Icon */}
              <div
                className="
                  relative
                  text-5xl
                  text-cyan-400
                  mb-5
                  flex
                  justify-center
                  group-hover:scale-110
                  group-hover:rotate-6
                  transition-all
                  duration-500
                "
              >
                {skill.icon}
              </div>

              {/* Skill Name */}
              <h3
                className="
                  relative
                  text-white
                  text-lg
                  font-semibold
                  text-center
                  mb-5
                "
              >
                {skill.name}
              </h3>

              {/* Progress Bar */}
              <div className="relative">

                {/* Background */}
                <div
                  className="
                    w-full
                    h-3
                    rounded-full
                    bg-white/10
                    overflow-hidden
                  "
                >

                  {/* Progress */}
                  <div
                    className="
                      h-full
                      rounded-full
                      bg-gradient-to-r
                      from-violet-500
                      to-cyan-400
                      shadow-[0_0_20px_rgba(6,182,212,0.8)]
                      animate-pulse
                    "
                    style={{
                      width: skill.progress,
                    }}

                    /*
                      CHANGE PROGRESS VALUE HERE
                      Example:
                      progress: "90%"
                    */
                  ></div>

                </div>

                {/* Percentage */}
                <p
                  className="
                    text-right
                    text-sm
                    text-zinc-300
                    mt-2
                  "
                >
                  {skill.progress}
                </p>

              </div>

            </div>
          ))}

        </div>

        {/* SOFT SKILLS */}
<div
  className="
    mt-12
    flex
    flex-wrap
    items-center
    gap-4
  "
>

  {/* TITLE */}
  <div
    className="
      px-4
      py-3
      rounded-2xl
      bg-gradient-to-r
      from-violet-600
      to-cyan-500
      text-white
      font-semibold
      shadow-[0_0_25px_rgba(139,92,246,0.5)]
    "
  >
    Soft Skills :
  </div>

  {/* SKILLS */}
  {softSkills.map((skill, index) => (
    <div
      key={index}
      className="
        px-5
        py-3
        rounded-full
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
        text-zinc-300
        font-medium
        transition-all
        duration-300
        hover:scale-105
        hover:text-white
        hover:border-cyan-400/50
        hover:bg-gradient-to-r
        hover:from-violet-500/20
        hover:to-cyan-400/20
        hover:shadow-[0_0_25px_rgba(6,182,212,0.4)]
        cursor-pointer
      "
    >
      {skill}
    </div>
  ))}

</div>

      </div>

    </section>
  );
}

export default SkillsSection;