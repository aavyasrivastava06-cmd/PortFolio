import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { HiArrowRight } from "react-icons/hi";
import { useNavigate } from "react-router-dom";

import profileImage from "../../assets/images/profile/profile.jpg";

function HeroSection() {

  const navigate = useNavigate();
  return (
    <section
      id="home"
      className="
        relative
        z-10
        min-h-screen
        flex
        items-center
        justify-center
        px-6
        lg:px-16
        pt-24
      "
    >
      <div
        className="
          max-w-6xl
          w-full
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-10
          items-center
        "
      >

        {/* LEFT CONTENT */}
        <div className="space-y-6">

          {/* Tagline */}
          <p
            className="
              text-violet-400
              text-sm
              tracking-[3px]
              uppercase
              font-medium
              animate-pulse
            "
          >
            Hey, Meet Me I Am...
          </p>

          {/* Main Heading */}
          <h1
            className="
              text-4xl
              sm:text-5xl
              lg:text-6xl
              font-black
              leading-tight
            "
          >
            <span className="text-white">
              Aavya
            </span>

            <br />

            <span
              className="
                bg-gradient-to-r
                from-violet-500
                via-cyan-400
                to-blue-500
                bg-clip-text
                text-transparent
              "
            >
              Srivastava
            </span>
          </h1>

          {/* Subtitle */}
          <h2
            className="
              text-lg
              md:text-xl
              text-zinc-300
              leading-relaxed
              max-w-xl
            "
          >
            Passionate Full Stack Developer creating
            modern, responsive and visually engaging
            digital experiences with React & JavaScript.
          </h2>

          {/* Social Icons */}
          <div className="flex items-center gap-4">

            {/* GitHub */}
            <a
              href="https://github.com/aavyasrivastava06-cmd"
              target="_blank"
              rel="noreferrer"
              className="
                w-12
                h-12
                rounded-full
                border
                border-white/10
                bg-white/5
                backdrop-blur-lg
                flex
                items-center
                justify-center
                text-xl
                text-white
                hover:text-violet-400
                hover:scale-110
                hover:rotate-6
                hover:shadow-[0_0_30px_rgba(139,92,246,0.7)]
                transition-all
                duration-300
              "
            >
              <FaGithub />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/aavya-srivastava-6a6763386/"
              target="_blank"
              rel="noreferrer"
              className="
                w-12
                h-12
                rounded-full
                border
                border-white/10
                bg-white/5
                backdrop-blur-lg
                flex
                items-center
                justify-center
                text-xl
                text-white
                hover:text-cyan-400
                hover:scale-110
                hover:-rotate-6
                hover:shadow-[0_0_30px_rgba(6,182,212,0.7)]
                transition-all
                duration-300
              "
            >
              <FaLinkedin />
            </a>
            <a
              href="https://leetcode.com/u/aavyasri/"
              target="_blank"
              rel="noreferrer"
              className="
                w-12
                h-12
                rounded-full
                border
                border-white/10
                bg-white/5
                backdrop-blur-lg
                flex
                items-center
                justify-center
                text-xl
                text-white
                hover:text-orange-400
                hover:scale-110
                hover:-rotate-6
                hover:shadow-[0_0_30px_rgba(6,182,212,0.7)]
                transition-all
                duration-300
              "
            >
              <SiLeetcode />
            </a>

          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">

            {/* Main Button */}
           <button
  onClick={() => navigate("/projects")}
  className="
    px-7
    py-3.5
    rounded-full
    bg-gradient-to-r
    from-violet-600
    to-cyan-500
    text-white
    font-semibold
    flex
    items-center
    gap-2
    hover:scale-105
    hover:shadow-[0_0_40px_rgba(139,92,246,0.7)]
    transition-all
    duration-300
  "
>
  Explore Projects
  <HiArrowRight />
</button>

            {/* Secondary Button */}
            <button
  onClick={() => navigate("/contact")}
  className="
    px-7
    py-3.5
    rounded-full
    border
    border-white/10
    bg-white/5
    backdrop-blur-lg
    text-white
    font-semibold
    hover:bg-white/10
    hover:scale-105
    transition-all
    duration-300
  "
>
  Contact Me
</button>

          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center lg:justify-end">

          <div className="relative group animate-[float_4s_ease-in-out_infinite]">

            {/* Glow */}
            <div
              className="
                absolute
                inset-0
                rounded-3xl
                bg-gradient-to-r
                from-violet-600
                to-cyan-500
                blur-3xl
                opacity-30
                group-hover:opacity-50
                transition-all
                duration-500
              "
            ></div>

            {/* Image */}
            <img
              src={profileImage}
              alt="Profile"
              className="
                relative
                w-[260px]
                sm:w-[320px]
                lg:w-[360px]
                rounded-3xl
                border
                border-white/10
                object-cover
                shadow-[0_20px_80px_rgba(0,0,0,0.8)]
                hover:scale-[1.03]
                transition-all
                duration-500
              "
            />

          </div>

        </div>

      </div>
    </section>
  );
}

export default HeroSection;