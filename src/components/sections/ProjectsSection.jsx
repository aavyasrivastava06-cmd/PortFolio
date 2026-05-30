import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

import ecommerceImage from "../../assets/images/projects/ecommerce.png";
import portfolioImage from "../../assets/images/projects/portfolio.png";

function ProjectsSection() {

  const projects = [
    {
      title: "E-commerce Website for Girlish Accessories",

      image: ecommerceImage,

      description:
        "A modern and responsive e-commerce platform designed for girlish accessories with premium UI, smooth shopping experience, product showcase, cart functionality and engaging user interactions.",

      tech: [
        "React",
        "Tailwind",
        "JavaScript",
        "Node.js",
        "MongoDB",
      ],

      github: "https://github.com/aavyasrivastava06-cmd/BerryBlush-Ecommerce",

      live: "https://yourwebsite.com",
    },
    // Add more projects here
//     {
//   title: "",
//   image: ,
//   description: "",
//   tech: [],
//   github: "",
//   live: "",
// },

    {
      title: "Personal Portfolio Website",

      image: portfolioImage,


      description:
        "A premium cinematic developer portfolio website built with modern UI/UX principles, glowing gradients, animations and responsive layouts to showcase projects, skills and professional journey.",

      tech: [
        "React",
        "Vite",
        "Tailwind CSS",
        "JavaScript",
      ],
// Change the links below to your actual GitHub repository and live demo URLs
      github: "https://github.com/",

      live: "https://yourwebsite.com",
    },
  ];

  return (
    <section
      id="projects"
      className="
        relative
        z-10
        min-h-screen
        px-6
        lg:px-16
        py-16
      "
    >

      <div className="max-w-5xl mx-auto">

        {/* HEADING */}
        <div className="text-center mb-14">

          <p className="text-violet-400 tracking-[4px] uppercase text-sm mb-4">
            My Work
          </p>

          <h2
            className="
              text-4xl
              md:text-5xl
              font-black
              text-white
              mb-6
            "
          >
            Featured{" "}

            <span
              className="
                bg-gradient-to-r
                from-violet-500
                to-cyan-400
                bg-clip-text
                text-transparent
              "
            >
              Projects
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
            Here are some of my featured projects showcasing
            modern UI design, responsive development and
            full stack web experiences.
          </p>

        </div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">

          {projects.map((project, index) => (
            <div
              key={index}
              className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                hover:border-violet-500/40
                transition-all
                duration-500
                hover:-translate-y-2
                shadow-[0_10px_50px_rgba(0,0,0,0.7)]
              "
            >

              {/* Glow */}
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

              {/* IMAGE */}
              <div className="overflow-hidden">

                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    w-full
                    h-[170px]
                    object-cover
                    group-hover:scale-105
                    transition-all
                    duration-700
                  "
                />

              </div>

              {/* CONTENT */}
              <div className="p-5 relative z-10">

                {/* TITLE */}
                <h3
                  className="
                    text-xl
                    font-bold
                    text-white
                    mb-4
                  "
                >
                  {project.title}
                </h3>

                {/* DESCRIPTION */}
                <p
                  className="
                    text-zinc-400
                    text-sm
                    leading-relaxed
                    mb-4
                  "
                >
                  {project.description}
                </p>

                {/* TECH STACK */}
                <div className="flex flex-wrap gap-3 mb-6">

                  {project.tech.map((tech, techIndex) => (
                    <div
                      key={techIndex}
                      className="
                        px-3
                        py-1.5
                        rounded-full
                        text-sm
                        border
                        border-cyan-400/20
                        bg-gradient-to-r
                        from-violet-500/10
                        to-cyan-400/10
                        text-cyan-300
                        backdrop-blur-xl
                        hover:scale-105
                        transition-all
                        duration-300
                      "
                    >
                      {tech}
                    </div>
                  ))}

                </div>

                {/* BUTTONS */}
                <div className="flex items-center gap-3">

                  {/* GITHUB */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex
                      items-center
                      gap-2
                      px-4
                      py-2.5
                      text-sm
                      rounded-full
                      border
                      border-white/10
                      bg-white/5
                      text-white
                      hover:bg-white/10
                      hover:scale-105
                      transition-all
                      duration-300
                    "
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  {/* LIVE DEMO */}
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex
                      items-center
                      gap-2
                      px-4
                      py-2.5
                      text-sm
                      rounded-full
                      bg-gradient-to-r
                      from-violet-600
                      to-cyan-500
                      text-white
                      font-medium
                      hover:scale-105
                      hover:shadow-[0_0_30px_rgba(139,92,246,0.6)]
                      transition-all
                      duration-300
                    "
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default ProjectsSection;