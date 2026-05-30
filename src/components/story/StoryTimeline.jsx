import { useState } from "react";

import {
  FaUser,
  FaSchool,
  FaUniversity,
  FaFlask,
  FaLaptopCode,
  FaBriefcase,
  FaChevronDown,
} from "react-icons/fa";

import img1 from "../../assets/images/exhibition/img1.jpg";
import img2 from "../../assets/images/exhibition/img2.jpg";
import img3 from "../../assets/images/exhibition/img3.jpg";

function StoryTimeline() {

  const [showPhotos, setShowPhotos] = useState(false);

  const [selectedImage, setSelectedImage] = useState(null);

  /*
  =========================================
  ADD NEW TIMELINE ITEMS HERE LATER
  =========================================

  position:
  "left" OR "right"

  */

  const timeline = [
    {
      position: "left",

      icon: <FaUser />,

      title: "About Me",

      year: "Beginning",

      description:
        "I am a passionate Full Stack Developer who loves building visually engaging and modern digital experiences. My journey started with curiosity for technology and gradually transformed into a deep passion for web development, problem solving and creative UI design.",
    },

    {
      position: "right",

      icon: <FaSchool />,

      title: "10th Schooling",

      year: "2019",

      subtitle: "Percentage: 87%",

      description:
        "Completed my 10th education with strong academic performance while developing interest in computers, creativity and technology related activities.",
    },

    {
      position: "left",

      icon: <FaSchool />,

      title: "12th Schooling",

      year: "2021",

      subtitle: "Science Stream",

      description:
        "Completed higher secondary education with science stream, improving analytical thinking, logic building and technical understanding.",
    },

    {
      position: "right",

      icon: <FaUniversity />,

      title: "Joined Galgotias University",

      year: "2022",

      subtitle: "B.Tech CSE",

      description:
        "Started my Computer Science Engineering journey at Galgotias University where I explored development, programming and modern technologies.",
    },

    {
      position: "left",

      icon: <FaFlask />,

      title: "Science Exhibition Competition",

      year: "2023",

      subtitle: "Innovation & Presentation",

      description:
        "Participated in science exhibition competitions where I presented innovative ideas, teamwork and technical creativity.",

      photos: true,
    },

    {
      position: "right",

      icon: <FaLaptopCode />,

      title: "First Class Project",

      year: "2023",

      subtitle: "Frontend Development",

      description:
        "Built my first proper development project which helped me understand responsive UI design, coding structure and modern frontend concepts.",
    },

    {
      position: "left",

      icon: <FaBriefcase />,

      title: "Java Full Stack Internship",

      year: "2025",

      subtitle: "EduSkills",

      description:
        "Worked on Java Full Stack technologies, project workflows and practical web development concepts during virtual internship training.",
    },
  ];

  return (
    <section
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
          w-72
          h-72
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
          w-72
          h-72
          bg-cyan-500/20
          rounded-full
          blur-[140px]
        "
      ></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* HEADING */}
        <div className="text-center mb-24">

          <p className="text-violet-400 tracking-[4px] uppercase text-sm mb-4">
            My Journey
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
              Story
            </span>
          </h1>

          <p
            className="
              max-w-3xl
              mx-auto
              text-zinc-400
              leading-relaxed
              text-lg
            "
          >
            A timeline of my learning, growth, achievements,
            experiences and the journey that shaped me into
            a passionate developer and technology enthusiast.
          </p>

        </div>

        {/* TIMELINE */}
        <div className="relative z-10 min-h-full">

          {/* CENTER VERTICAL LINE */}
<div
  className="
    hidden
    md:block
    absolute
    left-1/2
    top-0
    bottom-0
    -translate-x-1/2
    w-[4px]
    z-0
  "
>

  {/* MAIN LINE */}
  <div
    className="
      relative
      w-full
      h-full
      rounded-full
      overflow-hidden
      bg-gradient-to-b
      from-violet-500
      via-cyan-400
      to-violet-500
      shadow-[0_0_30px_rgba(139,92,246,0.7)]
    "
  >

    {/* MOVING LIGHT */}
    <div
      className="
        absolute
        top-0
        left-0
        w-full
        h-32
        bg-white
        opacity-90
        blur-md
        animate-[timelineMove_3s_linear_infinite]
      "
    ></div>

  </div>

</div>

          {/* TIMELINE ITEMS */}
          <div className="space-y-24 relative z-20">

            {timeline.map((item, index) => (

              <div
                key={index}
                className={`
                  relative
                  flex
                  flex-col
                  md:flex-row
                  items-center
                  ${
                    item.position === "left"
                      ? "md:justify-start"
                      : "md:justify-end"
                  }
                `}
              >

                {/* CARD */}
                <div
                  className="
                    relative
                    w-full
                    md:w-[45%]
                    group
                  "
                >

                  {/* CONNECTOR LINE */}
                  <div
                    className={`
                      hidden
                      md:block
                      absolute
                      top-14
                      h-[3px]
                      bg-gradient-to-r
                      from-violet-500
                      to-cyan-400
                      z-0

                      ${
                        item.position === "left"
                          ? "right-[-52px] w-[52px]"
                          : "left-[-52px] w-[52px]"
                      }
                    `}
                  >

                    {/* MOVING LIGHT */}
                    <div
                      className="
                        absolute
                        top-0
                        left-0
                        h-full
                        w-10
                        bg-white
                        blur-sm
                        opacity-80
                        animate-[travelLine_2s_linear_infinite]
                      "
                    ></div>

                  </div>

                  {/* ICON */}
                  <div
                    className="
                      hidden
                      md:flex
                      absolute
                      top-10
                      z-20
                      w-14
                      h-14
                      rounded-full
                      bg-gradient-to-r
                      from-violet-600
                      to-cyan-500
                      items-center
                      justify-center
                      text-white
                      text-xl
                      shadow-[0_0_35px_rgba(139,92,246,0.7)]
                      animate-pulse
                    "
                    style={{
                      right:
                        item.position === "left"
                          ? "-95px"
                          : "auto",

                      left:
                        item.position === "right"
                          ? "-95px"
                          : "auto",
                    }}
                  >
                    {item.icon}
                  </div>

                  {/* BOX */}
                  <div
                    className="
                      relative
                      z-10
                      overflow-hidden
                      rounded-3xl
                      border
                      border-white/10
                      bg-white/5
                      backdrop-blur-xl
                      p-8
                      shadow-[0_10px_40px_rgba(0,0,0,0.7)]
                      hover:border-violet-500/40
                      hover:-translate-y-2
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

                    <div className="relative z-10">

                      {/* YEAR */}
                      <p
                        className="
                          text-cyan-400
                          text-sm
                          font-medium
                          mb-2
                        "
                      >
                        {item.year}
                      </p>

                      {/* TITLE */}
                      <h2
                        className="
                          text-3xl
                          font-bold
                          text-white
                          mb-3
                        "
                      >
                        {item.title}
                      </h2>

                      {/* SUBTITLE */}
                      {item.subtitle && (
                        <p
                          className="
                            text-violet-300
                            font-medium
                            mb-5
                          "
                        >
                          {item.subtitle}
                        </p>
                      )}

                      {/* DESCRIPTION */}
                      <p
                        className="
                          text-zinc-400
                          leading-relaxed
                        "
                      >
                        {item.description}
                      </p>

                      {/* PHOTO SECTION */}
                      {item.photos && (

                        <div className="mt-8">

                          {/* BUTTON */}
                          <button
                            onClick={() =>
                              setShowPhotos(!showPhotos)
                            }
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
                              hover:shadow-[0_0_30px_rgba(139,92,246,0.6)]
                              transition-all
                              duration-300
                            "
                          >

                            See Photos

                            <FaChevronDown
                              className={`
                                transition-all
                                duration-300
                                ${
                                  showPhotos
                                    ? "rotate-180"
                                    : ""
                                }
                              `}
                            />

                          </button>

                          {/* GALLERY */}
                          <div
                            className={`
                              overflow-hidden
                              transition-all
                              duration-700
                              ${
                                showPhotos
                                  ? "max-h-[600px] mt-8"
                                  : "max-h-0"
                              }
                            `}
                          >

                            <div className="grid grid-cols-2 gap-4">

                              {[img1, img2, img3].map(
                                (img, i) => (

                                  <img
                                    key={i}
                                    src={img}
                                    alt=""
                                    onClick={() =>
                                      setSelectedImage(img)
                                    }
                                    className="
                                      h-36
                                      w-full
                                      object-cover
                                      rounded-2xl
                                      cursor-pointer
                                      hover:scale-105
                                      transition-all
                                      duration-300
                                      border
                                      border-white/10
                                    "
                                  />
                                )
                              )}

                            </div>

                          </div>

                        </div>
                      )}

                    </div>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

      {/* IMAGE MODAL */}
      {selectedImage && (

        <div
          onClick={() => setSelectedImage(null)}
          className="
            fixed
            inset-0
            bg-black/80
            backdrop-blur-md
            flex
            items-center
            justify-center
            z-50
            p-6
          "
        >

          <img
            src={selectedImage}
            alt=""
            className="
              max-w-4xl
              w-full
              rounded-3xl
              border
              border-white/10
              shadow-[0_0_50px_rgba(139,92,246,0.5)]
            "
          />

        </div>
      )}

    </section>
  );
}

export default StoryTimeline;