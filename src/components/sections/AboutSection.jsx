import doodleImage from "../../assets/images/profile/doodle.png";
import {
    FaBaby,
    FaSchool,
    FaGraduationCap,
    FaLaptopCode,
    FaRocket,
} from "react-icons/fa";

function AboutSection() {


    const lifeFlow = [
        {
            title: "Born  06/10/2004",
            icon: <FaBaby />,
        },

        {
            title: "10th Bihar Vikas Vidyalaya, Gopalganj -2021",
            icon: <FaSchool />,
        },

        {
            title: "12th Bihar Vikas Vidyalaya, Gopalganj - 2023",
            icon: <FaGraduationCap />,
        },

        {
            title: "Galgotias University, Greater Noida - 2023-Present",
            icon: <FaLaptopCode />,
        },

        {
            title: "Entering in Developer Era",
            icon: <FaRocket />,
        },
    ];

    return (
        <section
            id="story"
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
                <div className="mb-14">

                    <p className="text-violet-400 tracking-[4px] uppercase text-sm mb-4">
                        My Story
                    </p>

                    <h2
                        className="
              text-4xl
              md:text-5xl
              font-black
              text-white
            "
                    >
                        Who Am I..?
                    </h2>

                </div>

                {/* ABOUT BOX */}
                <div
                    className="
            relative
            overflow-hidden
            rounded-3xl
            border
            border-white/10
            bg-white/5
            backdrop-blur-xl
            shadow-[0_20px_80px_rgba(0,0,0,0.7)]
            p-8
            md:p-12
            transition-all
            duration-500
            hover:border-violet-500/40
            hover:shadow-[0_0_50px_rgba(139,92,246,0.2)]
          "
                >

                    {/* Glow Effect */}
                    <div
                        className="
              absolute
              -top-20
              -right-20
              w-60
              h-60
              bg-violet-600/20
              rounded-full
              blur-3xl
            "
                    ></div>

                    <div
                        className="
              flex
              flex-col
              md:flex-row
              items-center
              gap-10
              relative
              z-10
            "
                    >

                        {/* DOODLE IMAGE */}
                        <div className="flex-shrink-0">

                            <img
                                src={doodleImage}
                                alt="Doodle"
                                className="
                  w-44
                  md:w-52
                  drop-shadow-[0_0_30px_rgba(139,92,246,0.5)]
                  animate-[float_4s_ease-in-out_infinite]
                "
                            />

                        </div>

                        {/* PARAGRAPH */}
                        <div>

                            <p
                                className="
                  text-zinc-300
                  text-lg
                  leading-relaxed
                "
                            >
                                I am a{" "}

                                <span className="text-violet-400 font-semibold">
                                    passionate Full Stack Developer
                                </span>

                                {" "}who loves crafting{" "}

                                <span className="text-cyan-400 font-semibold">
                                    modern, interactive and visually engaging
                                </span>

                                {" "}digital experiences. My journey started with curiosity
                                for technology and evolved into a deep passion for creating
                                scalable, responsive and user-friendly applications using{" "}

                                <span className="text-violet-400 font-semibold">
                                    React, JavaScript and modern web technologies.
                                </span>

                                {" "}I enjoy transforming creative ideas into real-world
                                digital products with clean UI, smooth animations and
                                impactful user experiences.
                            </p>

                        </div>

                    </div>

                </div>

                {/* LIFE FLOW */}
                <div className="mt-24">

                    {/* Heading */}
                    <h3
                        className="
              text-3xl
              font-bold
              text-white
              mb-14
            "
                    >
                        MyLifeFlow
                    </h3>

                    {/* Timeline */}
                    <div
                        className="
    relative
    flex
    flex-wrap
    md:flex-nowrap
    justify-center
    items-start
    gap-16
  "
                    >

                        {lifeFlow.map((item, index) => (
                            <div
                                key={index}
                                className="
        relative
        flex
        flex-col
        items-center
        text-center
        flex-1
      "
                            >

                                {/* CONNECTING ARROW */}
                               {index !== lifeFlow.length - 1 && (
  <div
    className="
      absolute
      top-7
      left-[60%]
      w-[80%]
      flex
      items-center
      z-0
    "
  >

    {/* LINE */}
    <div
      className="
        relative
        flex-1
        h-[3px]
        bg-gradient-to-r
        from-violet-500
        to-cyan-400
        overflow-hidden
      "
    >

      {/* MOVING LIGHT */}
      <div
        className="
          absolute
          top-0
          left-[-30%]
          h-full
          w-14
          bg-white
          blur-sm
          opacity-90
          animate-[travel_1.5s_linear_infinite]
        "
      ></div>

    </div>

    {/* ANIMATED ARROW */}
<div
  className="
    relative
    flex
    items-center
    justify-center
    animate-[arrowMove_2s_linear_infinite]
  "
>

  {/* Arrow Head */}
  <div
    className="
      w-0
      h-0
      border-t-[7px]
      border-t-transparent
      border-b-[7px]
      border-b-transparent
      border-l-[14px]
      border-l-cyan-400
      animate-[glowPulse_2s_ease-in-out_infinite]
    "
  ></div>

</div>

  </div>
)}
                                {/* ICON CIRCLE */}
                                <div
                                    className="
          relative
          w-16
          h-16
          rounded-full
          bg-gradient-to-r
          from-violet-600
          to-cyan-500
          p-[3px]
          z-10
          group
          hover:scale-110
          transition-all
          duration-500
          shadow-[0_0_30px_rgba(139,92,246,0.7)]
          hover:shadow-[0_0_50px_rgba(6,182,212,0.9)]
        "
                                >

                                    {/* INNER CIRCLE */}
                                    <div
                                        className="
            w-full
            h-full
            rounded-full
            bg-[#050505]
            flex
            items-center
            justify-center
            text-2xl
            text-white
            group-hover:text-cyan-400
            transition-all
            duration-500
          "
                                    >
                                        {item.icon}
                                    </div>

                                    {/* PULSE RING */}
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

                                {/* TEXT */}
                                <p
                                    className="
          mt-5
          text-sm
          text-zinc-300
          leading-relaxed
          max-w-[120px]
        "
                                >
                                    {item.title}
                                </p>

                            </div>
                        ))}

                    </div>

                </div>

            </div>

    </section >
  );
}

export default AboutSection;