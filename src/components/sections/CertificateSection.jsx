// =========================================
// FILE: src/components/sections/CertificateSection.jsx
// =========================================

import {
  FaDownload,
  FaAward,
} from "react-icons/fa";

// CERTIFICATE IMAGES
import designImage from "../../assets/images/certificates/designthinking.png";
import oracleImage from "../../assets/images/certificates/oracle.png";
import javafullstackImage from "../../assets/images/certificates/javafullstack.png";
import internshipImage from "../../assets/images/certificates/internship.png";
// import dsaImage from "../../assets/images/certificates/dsa-cert.png";

// CERTIFICATE PDFs
import designPdf from "../../assets/pdfs/certificates/designthinking.pdf";
import oraclePdf from "../../assets/pdfs/certificates/oracle.pdf";
import javafullstackPdf from "../../assets/pdfs/certificates/JavaFullStack.pdf";
import internshipPdf from "../../assets/pdfs/certificates/Internship.pdf";
// import dsaPdf from "../../assets/pdfs/certificates/dsa-cert.pdf";

function CertificateSection() {

  const certificates = [
    {
      title: "Design Thinking Certificate",

      issuer: "Nptel",

      image: designImage,

      pdf: designPdf,
    },

    {
      title: "Oracle Certified",

      issuer: "Oracle Academy",

      image: oracleImage,

      pdf: oraclePdf,
    },
    {
      title: "Java Full Stack Developer",

      issuer: "EduSkills",

      image: javafullstackImage,

      pdf: javafullstackPdf,
    },
    {
      title: "Internship Certificate",

      issuer: "EduSkills",

      image: internshipImage,

      pdf: internshipPdf,
    },

    // {
    //   title: "DSA & Java Journey",

    //   issuer: "Programming Practice",

    //   image: dsaImage,

    //   pdf: dsaPdf,
    //  },
  ];

  return (
    <section
      id="certificates"
      className="
        relative
        z-10
        px-6
        lg:px-16
        py-20
      "
    >

      <div className="max-w-6xl mx-auto">

        {/* HEADING */}
        <div className="text-center mb-14">

          <p className="text-violet-400 tracking-[4px] uppercase text-sm mb-4">
            Achievements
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
              Certificates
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
            Certifications and achievements representing
            continuous learning, technical growth and
            hands-on development experience.
          </p>

        </div>

        {/* CERTIFICATE ROW */}
        <div
          className="
            flex
            gap-7
            overflow-x-auto
            pb-4
            scrollbar-hide
          "
        >

          {certificates.map((certificate, index) => (
            <div
              key={index}
              className="
                group
                min-w-[320px]
                max-w-[320px]
                relative
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                shadow-[0_10px_40px_rgba(0,0,0,0.7)]
                hover:border-violet-500/40
                hover:-translate-y-2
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

              {/* IMAGE */}
              <div className="overflow-hidden relative">

                <img
                  src={certificate.image}
                  alt={certificate.title}
                  className="
                    w-full
                    h-[220px]
                    object-cover
                    group-hover:scale-105
                    transition-all
                    duration-700
                  "
                />

                {/* TOP ICON */}
                <div
                  className="
                    absolute
                    top-4
                    right-4
                    w-12
                    h-12
                    rounded-full
                    bg-black/50
                    backdrop-blur-xl
                    flex
                    items-center
                    justify-center
                    text-cyan-400
                    text-lg
                    border
                    border-white/10
                    shadow-[0_0_20px_rgba(6,182,212,0.5)]
                  "
                >
                  <FaAward />
                </div>

              </div>

              {/* CONTENT */}
              <div className="p-5 relative z-10">

                {/* TITLE */}
                <h3
                  className="
                    text-xl
                    font-bold
                    text-white
                    mb-2
                  "
                >
                  {certificate.title}
                </h3>

                {/* ISSUER */}
                <p
                  className="
                    text-cyan-300
                    mb-5
                    text-sm
                  "
                >
                  {certificate.issuer}
                </p>

                {/* DOWNLOAD BUTTON */}
                <a
                  href={certificate.pdf}
                  download
                  className="
                    inline-flex
                    items-center
                    gap-2
                    px-5
                    py-2.5
                    rounded-full
                    bg-gradient-to-r
                    from-violet-600
                    to-cyan-500
                    text-white
                    text-sm
                    font-medium
                    hover:scale-105
                    hover:shadow-[0_0_30px_rgba(139,92,246,0.6)]
                    transition-all
                    duration-300
                  "
                >
                  <FaDownload />
                  Get Certificate
                </a>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default CertificateSection;