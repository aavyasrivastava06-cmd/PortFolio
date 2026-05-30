import {
  FaPaperPlane,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function ContactSection() {

  return (
    <section
      id="contact"
      className="
        relative
        z-10
        px-6
        lg:px-16
        py-24
      "
    >

      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="text-center mb-16">

          <p className="text-violet-400 tracking-[4px] uppercase text-sm mb-4">
            Get In Touch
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
            Contact{" "}

            <span
              className="
                bg-gradient-to-r
                from-violet-500
                to-cyan-400
                bg-clip-text
                text-transparent
              "
            >
              Me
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
            Let’s connect and build something amazing together.
            Whether it’s a project, opportunity or collaboration,
            feel free to reach out anytime.
          </p>

        </div>

        {/* MAIN GRID */}
        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-10
          "
        >

          {/* LEFT SIDE */}
          <div
            className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-white/5
              backdrop-blur-xl
              p-10
              shadow-[0_10px_50px_rgba(0,0,0,0.7)]
            "
          >

            {/* GLOW */}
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

            <div className="relative z-10">

              <h3
                className="
                  text-3xl
                  font-bold
                  text-white
                  mb-6
                "
              >
                Let’s Talk
              </h3>

              <p
                className="
                  text-zinc-400
                  leading-relaxed
                  mb-10
                "
              >
                I’m always open to discussing new opportunities,
                innovative ideas and exciting collaborations.
              </p>

              {/* CONTACT INFO */}
              <div className="space-y-6">

                <div className="flex items-center gap-4">

                  <div
                    className="
                      w-14
                      h-14
                      rounded-full
                      bg-gradient-to-r
                      from-violet-600
                      to-cyan-500
                      flex
                      items-center
                      justify-center
                      text-white
                      text-lg
                      shadow-[0_0_25px_rgba(139,92,246,0.5)]
                    "
                  >
                    <FaEnvelope />
                  </div>

                  <div>
                    <p className="text-zinc-400 text-sm">
                      Email
                    </p>

                    <h4 className="text-white font-medium">
                      aavyasrivastava06@gmail.com
                    </h4>
                  </div>

                </div>

                <div className="flex items-center gap-4">

                  <div
                    className="
                      w-14
                      h-14
                      rounded-full
                      bg-gradient-to-r
                      from-violet-600
                      to-cyan-500
                      flex
                      items-center
                      justify-center
                      text-white
                      text-lg
                      shadow-[0_0_25px_rgba(139,92,246,0.5)]
                    "
                  >
                    <FaPhoneAlt />
                  </div>

                  <div>
                    <p className="text-zinc-400 text-sm">
                      Contact
                    </p>

                    <h4 className="text-white font-medium">
                      +91 81020 38490
                    </h4>
                  </div>

                </div>

                <div className="flex items-center gap-4">

                  <div
                    className="
                      w-14
                      h-14
                      rounded-full
                      bg-gradient-to-r
                      from-violet-600
                      to-cyan-500
                      flex
                      items-center
                      justify-center
                      text-white
                      text-lg
                      shadow-[0_0_25px_rgba(139,92,246,0.5)]
                    "
                  >
                    <FaMapMarkerAlt />
                  </div>

                  <div>
                    <p className="text-zinc-400 text-sm">
                      Location
                    </p>

                    <h4 className="text-white font-medium">
                      Greater Noida, UP, India
                    </h4>
                  </div>

                </div>

              </div>

              {/* SOCIALS */}
              <div className="flex gap-5 mt-10">

                <a
                  href="#"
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
                    hover:shadow-[0_0_25px_rgba(6,182,212,0.5)]
                    transition-all
                    duration-300
                  "
                >
                  <FaGithub />
                </a>

                <a
                  href="#"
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
                    hover:shadow-[0_0_25px_rgba(6,182,212,0.5)]
                    transition-all
                    duration-300
                  "
                >
                  <FaLinkedin />
                </a>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE FORM */}
          <div
            className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-white/5
              backdrop-blur-xl
              p-10
              shadow-[0_10px_50px_rgba(0,0,0,0.7)]
            "
          >

            {/* GLOW */}
            <div
              className="
                absolute
                -bottom-20
                -left-20
                w-60
                h-60
                bg-cyan-500/20
                rounded-full
                blur-3xl
              "
            ></div>

            <form
              action="https://script.google.com/macros/s/AKfycbxtgVN1Z7PVqFkjtfK9j-qL3LD4WtB7R87A_aufsJm4qO0Su7ZJeADRcgUFh_2knOPtFQ/exec"
              method="POST"
              className="relative z-10 space-y-7"
            >

              {/* NAME */}
              <div>

                <label className="block text-white mb-3 font-medium">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  className="
                    w-full
                    h-14
                    px-5
                    rounded-2xl
                    border
                    border-white/10
                    bg-black/20
                    backdrop-blur-xl
                    text-white
                    outline-none
                    transition-all
                    duration-300
                    focus:border-cyan-400
                    focus:shadow-[0_0_25px_rgba(6,182,212,0.3)]
                  "
                />

              </div>

              {/* CONTACT */}
              <div>

                <label className="block text-white mb-3 font-medium">
                  Contact Number
                </label>

                <input
                  type="tel"
                  name="contact"
                  placeholder="Enter contact number"
                  className="
                    w-full
                    h-14
                    px-5
                    rounded-2xl
                    border
                    border-white/10
                    bg-black/20
                    backdrop-blur-xl
                    text-white
                    outline-none
                    transition-all
                    duration-300
                    focus:border-cyan-400
                    focus:shadow-[0_0_25px_rgba(6,182,212,0.3)]
                  "
                />

              </div>

              {/* EMAIL */}
              <div>

                <label className="block text-white mb-3 font-medium">
                  Email Id
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  className="
                    w-full
                    h-14
                    px-5
                    rounded-2xl
                    border
                    border-white/10
                    bg-black/20
                    backdrop-blur-xl
                    text-white
                    outline-none
                    transition-all
                    duration-300
                    focus:border-cyan-400
                    focus:shadow-[0_0_25px_rgba(6,182,212,0.3)]
                  "
                />

              </div>

              {/* MESSAGE */}
              <div>

                <label className="block text-white mb-3 font-medium">
                  Message
                </label>

                <textarea
                  rows="6"
                  name="message"
                  placeholder="Write your message..."
                  className="
                    w-full
                    px-5
                    py-4
                    rounded-2xl
                    border
                    border-white/10
                    bg-black/20
                    backdrop-blur-xl
                    text-white
                    outline-none
                    resize-none
                    transition-all
                    duration-300
                    focus:border-cyan-400
                    focus:shadow-[0_0_25px_rgba(6,182,212,0.3)]
                  "
                ></textarea>

              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="
                  w-full
                  h-14
                  rounded-2xl
                  bg-gradient-to-r
                  from-violet-600
                  to-cyan-500
                  text-white
                  font-semibold
                  text-lg
                  flex
                  items-center
                  justify-center
                  gap-3
                  hover:scale-[1.02]
                  hover:shadow-[0_0_40px_rgba(139,92,246,0.6)]
                  transition-all
                  duration-300
                "
              >

                <FaPaperPlane />

                Send Message

              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}

export default ContactSection;