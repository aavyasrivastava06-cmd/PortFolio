// src/pages/Projects.jsx

import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

import ecommerceImg from "../assets/images/projects/ecommerce.png";
import portfolioImg from "../assets/images/projects/portfolio.png";

function Projects() {

  /*
  ==========================================
  ADD NEW PROJECTS HERE LATER
  ==========================================

  image: project image
  title: project title
  description: project description
  tech: tech stack array

  */

  const projects = [

    {
      image: ecommerceImg,

      title: "E-Commerce Website",

      description:
        "Modern responsive ecommerce website for girlish accessories with product showcase, responsive UI, smooth animations and attractive shopping experience.",

      tech: [
        "React",
        "Tailwind",
        "JavaScript",
        "Responsive UI",
      ],

      github: "#",

      live: "#",
    },

    {
      image: portfolioImg,

      title: "Developer Portfolio Website",

      description:
        "Premium modern developer portfolio built using React and Tailwind with advanced UI design, animations, gradients and responsive sections.",

      tech: [
        "React",
        "Tailwind",
        "Vite",
        "Animations",
      ],

      github: "#",

      live: "#",
    },

  ];

  return (

    <section
      id="projects"
      className="
        relative
        z-10
        px-6
        lg:px-16
        py-24
        overflow-hidden
      "
    >

      {/* BACKGROUND GLOW */}
      <div
        className="
          absolute
          top-0
          left-0
          w-80
          h-80
          bg-violet-600/20
          rounded-full
          blur-[140px]
        "
      ></div>

      <div
        className="
          absolute
          bottom-0
          right-0
          w-80
          h-80
          bg-cyan-500/20
          rounded-full
          blur-[140px]
        "
      ></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* HEADING */}
        <div className="text-center mb-20">

          <p
            className="
              text-violet-400
              tracking-[4px]
              uppercase
              text-sm
              mb-4
            "
          >
            My Work
          </p>

          <h1
            className="
              text-4xl
              md:text-6xl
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
          </h1>

          <p
            className="
              max-w-3xl
              mx-auto
              text-zinc-400
              text-lg
              leading-relaxed
            "
          >
            A collection of modern web projects focused on
            responsive design, smooth user experience,
            performance and clean development structure.
          </p>

        </div>

        {/* PROJECTS */}
        <div className="space-y-16">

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
                shadow-[0_10px_50px_rgba(0,0,0,0.7)]
                hover:border-violet-500/40
                hover:shadow-[0_0_60px_rgba(139,92,246,0.25)]
                transition-all
                duration-500
              "
            >

              {/* HOVER GLOW */}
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

              <div
                className="
                  flex
                  flex-col
                  lg:flex-row
                  relative
                  z-10
                "
              >

                {/* IMAGE */}
                <div
                  className="
                    lg:w-[45%]
                    overflow-hidden
                  "
                >

                  <img
                    src={project.image}
                    alt={project.title}
                    className="
                      w-full
                      h-full
                      object-cover
                      transition-all
                      duration-700
                      group-hover:scale-105
                    "
                  />

                </div>

                {/* CONTENT */}
                <div
                  className="
                    lg:w-[55%]
                    p-8
                    md:p-10
                    flex
                    flex-col
                    justify-center
                  "
                >

                  {/* PROJECT NUMBER */}
                  <p
                    className="
                      text-cyan-400
                      text-sm
                      tracking-[3px]
                      uppercase
                      mb-3
                    "
                  >
                    Project 0{index + 1}
                  </p>

                  {/* TITLE */}
                  <h2
                    className="
                      text-3xl
                      md:text-4xl
                      font-black
                      text-white
                      mb-5
                    "
                  >
                    {project.title}
                  </h2>

                  {/* DESCRIPTION */}
                  <p
                    className="
                      text-zinc-400
                      leading-relaxed
                      text-lg
                      mb-8
                    "
                  >
                    {project.description}
                  </p>

                  {/* TECH STACK */}
                  <div
                    className="
                      flex
                      flex-wrap
                      gap-3
                      mb-8
                    "
                  >

                    {project.tech.map((tech, i) => (

                      <span
                        key={i}
                        className="
                          px-4
                          py-2
                          rounded-full
                          text-sm
                          border
                          border-violet-500/30
                          bg-violet-500/10
                          text-violet-300
                          hover:bg-violet-500/20
                          hover:scale-105
                          transition-all
                          duration-300
                        "
                      >
                        {tech}
                      </span>

                    ))}

                  </div>

                  {/* BUTTONS */}
                  <div className="flex flex-wrap gap-4">

                    {/* GITHUB */}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="
                        inline-flex
                        items-center
                        gap-3
                        px-6
                        py-3
                        rounded-full
                        border
                        border-white/10
                        bg-white/5
                        text-white
                        hover:border-violet-500/40
                        hover:bg-violet-500/10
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
                        inline-flex
                        items-center
                        gap-3
                        px-6
                        py-3
                        rounded-full
                        bg-gradient-to-r
                        from-violet-600
                        to-cyan-500
                        text-white
                        font-medium
                        hover:scale-105
                        hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]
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

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;