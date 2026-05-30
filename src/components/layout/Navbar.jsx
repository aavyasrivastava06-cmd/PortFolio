import {
  FaHome,
  FaFolderOpen,
  FaUserAstronaut,
  FaEnvelope,
} from "react-icons/fa";

import { HiOutlineDownload } from "react-icons/hi";
import { Link } from "react-router-dom";

const navItems = [
  {
    name: "Home",
    icon: <FaHome />,
    link: "/",
  },
  {
    name: "Projects",
    icon: <FaFolderOpen />,
    link: "/projects",
  },
  {
    name: "My Story",
    icon: <FaUserAstronaut />,
    link: "/mystory",
  },
  {
    name: "Contact Me",
    icon: <FaEnvelope />,
    link: "/contact",
  },
];

function Navbar() {
  return (
    <header
      className="
        fixed
        top-0
        left-0
        w-full
        z-50
        bg-black/70
        backdrop-blur-xl
        border-b
        border-white/10
        shadow-[0_10px_40px_rgba(0,0,0,0.7)]
      "
    >
      <nav
        className="
          max-w-7xl
          mx-auto
          px-6
          lg:px-10
          h-20
          flex
          items-center
          justify-between
        "
      >
        {/* LEFT LOGO */}
        <div className="text-2xl font-bold tracking-wide">
          <span
            className="
              bg-gradient-to-r
              from-violet-500
              to-cyan-500
              bg-clip-text
              text-transparent
            "
          >
            Portfolio
          </span>
        </div>

        {/* CENTER MENU */}
        <ul
          className="
            flex
            items-center
            gap-8
            lg:gap-10
          "
        >
          {navItems.map((item, index) => (
            <li key={index}>
             <Link
                 to={item.link}
                className="
                  group
                  relative
                  flex
                  items-center
                  gap-2
                  text-zinc-300
                  hover:text-white
                  transition-all
                  duration-300
                  text-sm
                  lg:text-base
                  font-medium
                "
              >
                {/* Glow Effect */}
                <span
                  className="
                    absolute
                    inset-0
                    rounded-full
                    scale-0
                    group-hover:scale-100
                    bg-white/5
                    blur-md
                    transition-all
                    duration-300
                  "
                ></span>

                {/* Icon */}
                <span
                  className="
                    relative
                    text-violet-400
                    opacity-0
                    -translate-x-2
                    group-hover:opacity-100
                    group-hover:translate-x-0
                    transition-all
                    duration-300
                  "
                >
                  {item.icon}
                </span>

                {/* Text */}
                <span className="relative">
                  {item.name}
                </span>
                </Link>
            </li>
          ))}
        </ul>

        {/* RIGHT BUTTON */}
        <a
          href="/resume.pdf"
          download
          className="
            flex
            items-center
            gap-2
            px-5
            py-2.5
            rounded-full
            bg-gradient-to-r
            from-violet-600
            to-cyan-500
            text-white
            font-medium
            shadow-[0_0_25px_rgba(139,92,246,0.5)]
            hover:scale-105
            hover:shadow-[0_0_35px_rgba(6,182,212,0.6)]
            transition-all
            duration-300
          "
        >
          Resume
          <HiOutlineDownload size={18} />
        </a>
      </nav>
    </header>
  );
}

export default Navbar;