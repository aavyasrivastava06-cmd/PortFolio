import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";

import { Link } from "react-router-dom";

function Footer() {

  return (
    <footer
      className="
        relative
        z-10
        mt-20
        border-t
        border-white/10
        bg-white/5
        backdrop-blur-xl
        overflow-hidden
      "
    >

      {/* TOP GLOW */}
      <div
        className="
          absolute
          top-0
          left-1/2
          -translate-x-1/2
          w-[500px]
          h-[200px]
          bg-violet-600/10
          blur-3xl
        "
      ></div>

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          lg:px-16
          py-16
          grid
          grid-cols-1
          md:grid-cols-3
          gap-12
          relative
          z-10
        "
      >

        {/* LEFT SIDE */}
        <div>

          <h3
            className="
              text-2xl
              font-bold
              text-white
              mb-6
            "
          >
            Aavya Portfolio
          </h3>

          <div className="flex items-start gap-4">

            <div
              className="
                w-12
                h-12
                rounded-full
                bg-gradient-to-r
                from-violet-600
                to-cyan-500
                flex
                items-center
                justify-center
                text-white
                shadow-[0_0_25px_rgba(139,92,246,0.5)]
              "
            >
              <FaMapMarkerAlt />
            </div>

            <div>

              <p className="text-zinc-400 text-sm mb-1">
                Address
              </p>

              <h4
                className="
                  text-white
                  leading-relaxed
                "
              >
                Greater Noida, UP, India
              </h4>

            </div>

          </div>

        </div>

        {/* CENTER MENU */}
        <div className="md:mx-auto">

          <h3
            className="
              text-2xl
              font-bold
              text-white
              mb-6
            "
          >
            Quick Links
          </h3>

          <div className="flex flex-col gap-4">

            <Link
              to="/"
              className="
                text-zinc-400
                hover:text-cyan-400
                hover:translate-x-2
                transition-all
                duration-300
              "
            >
              Home
            </Link>

            <a
              href="#projects"
              className="
                text-zinc-400
                hover:text-cyan-400
                hover:translate-x-2
                transition-all
                duration-300
              "
            >
              Projects
            </a>

            <a
              href="#story"
              className="
                text-zinc-400
                hover:text-cyan-400
                hover:translate-x-2
                transition-all
                duration-300
              "
            >
              My Story
            </a>

            <a
              href="#contact"
              className="
                text-zinc-400
                hover:text-cyan-400
                hover:translate-x-2
                transition-all
                duration-300
              "
            >
              Contact Me
            </a>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="md:ml-auto">

          <h3
            className="
              text-2xl
              font-bold
              text-white
              mb-6
            "
          >
            Connect
          </h3>

          {/* EMAIL */}
          <div className="flex items-center gap-4 mb-6">

            <div
              className="
                w-12
                h-12
                rounded-full
                bg-gradient-to-r
                from-violet-600
                to-cyan-500
                flex
                items-center
                justify-center
                text-white
                shadow-[0_0_25px_rgba(139,92,246,0.5)]
              "
            >
              <FaEnvelope />
            </div>

            <div>

              <p className="text-zinc-400 text-sm">
                Email
              </p>

              <h4 className="text-white">
                aavyasrivastava06@gmail.com
              </h4>

            </div>

          </div>

          {/* SOCIALS */}
          <div className="flex gap-4">

            {/* GITHUB */}
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="
                w-14
                h-14
                rounded-full
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                flex
                items-center
                justify-center
                text-white
                text-xl
                hover:scale-110
                hover:border-cyan-400/40
                hover:text-cyan-400
                hover:shadow-[0_0_25px_rgba(6,182,212,0.5)]
                transition-all
                duration-300
              "
            >
              <FaGithub />
            </a>

            {/* LINKEDIN */}
            <a
              href="https://leetcode.com/u/aavyasri/"
              target="_blank"
              rel="noreferrer"
              className="
                w-14
                h-14
                rounded-full
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                flex
                items-center
                justify-center
                text-white
                text-xl
                hover:scale-110
                hover:border-cyan-400/40
                hover:text-cyan-400
                hover:shadow-[0_0_25px_rgba(6,182,212,0.5)]
                transition-all
                duration-300
              "
            >
              <FaLinkedin />
            </a>

            {/* LEETCODE */}
            <a
              href="https://leetcode.com/u/aavyasri/"
              target="_blank"
              rel="noreferrer"
              className="
                w-14
                h-14
                rounded-full
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                flex
                items-center
                justify-center
                text-white
                text-xl
                hover:scale-110
                hover:border-yellow-400/40
                hover:text-yellow-400
                hover:shadow-[0_0_25px_rgba(250,204,21,0.5)]
                transition-all
                duration-300
              "
            >
              <SiLeetcode />
            </a>

          </div>

        </div>

      </div>

      {/* BOTTOM BAR */}
      <div
        className="
          border-t
          border-white/10
          py-5
          text-center
          text-zinc-500
          text-sm
          relative
          z-10
        "
      >
        © 2026 Aavya Portfolio. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;