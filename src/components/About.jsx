import {
  FaFacebook,
  FaYoutube,
  FaGithub,
  FaTiktok,
  FaInstagram,
} from "react-icons/fa";
import { ArrowRight } from "lucide-react";
import about from "../assets/about.png";

const About = () => {
  const socialLinks = [
    {
      icon: FaInstagram,
      label: "Instagram",
      color: "hover:text-pink-500 hover:border-pink-500/40",
    },
    {
      icon: FaTiktok,
      label: "TikTok",
      color: "hover:text-purple-500 hover:border-purple-500/40",
    },
    {
      icon: FaGithub,
      label: "GitHub",
      color: "hover:text-green-500 hover:border-green-500/40",
    },
    {
      icon: FaYoutube,
      label: "YouTube",
      color: "hover:text-red-500 hover:border-red-500/40",
    },
    {
      icon: FaFacebook,
      label: "Facebook",
      color: "hover:text-blue-500 hover:border-blue-500/40",
    },
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center py-20 px-4 sm:px-6 overflow-hidden relative"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        {/* ABOUT IMAGE - RIGHT ON DESKTOP, TOP ON MOBILE */}
        <div
          className="relative order-1 lg:order-2 flex justify-center"
          data-aos="fade-left"
        >
          <div
            className="absolute inset-0 bg-linear-to-r
            from-red-600 to-red-800
            rounded-[40%_60%_60%/40%_60%_70%]
            blur-xl opacity-40 animate-pulse"
          />

          <div
            className="absolute inset-0 bg-linear-to-r
            from-red-600 to-red-800
            rounded-[40%_60%_60%/40%_60%_70%]
            rotate-3 scale-105"
          />

          <img
            src={about}
            alt="About Nasif"
            className="relative z-10 rounded-[40%_60%_60%/40%_60%_70%]
            shadow-2xl w-full max-w-md h-auto object-cover
            border-2 border-red-500/30 backdrop-blur-sm"
          />
        </div>

        {/* ABOUT ME CONTENT - LEFT ON DESKTOP, BELOW IMAGE ON MOBILE */}
        <div
          className="order-2 lg:order-1 flex flex-col
          items-center lg:items-start
          text-center lg:text-left"
          data-aos="fade-right"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5
          rounded-full bg-red-500/10 border border-red-500/20 mb-4"
          >
            <span
              className="w-2 h-2 rounded-full
            bg-red-500 animate-pulse"
            />

            <span
              className="text-xs sm:text-sm font-semibold
            tracking-wider uppercase dark:text-red-300 text-red-600"
            >
              About Me
            </span>
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl
          font-bold mb-6 dark:text-white text-gray-900 leading-tight"
          >
            Turning Dreams Into
            <span className="text-red-600 dark:text-red-400 block">
              Digital Reality
            </span>
          </h2>
          <div className="max-w-xl space-y-5 mb-8">
            <p className="text-base lg:text-lg leading-8 dark:text-gray-300 text-gray-700">
              I'm a Computer Science graduate and a Web Developer, passionate
              about transforming ideas into meaningful digital experiences. With
              professional experience at{" "}
              <strong className="text-red-600 dark:text-red-400">IBM</strong>,
              I've had the opportunity to work on customer-facing applications,
              build responsive user interfaces, and collaborate on
              technology-driven solutions.
            </p>

            <p className="text-base lg:text-lg leading-8 dark:text-gray-300 text-gray-700">
              My technical journey spans{" "}
              <strong>React, JavaScript, Redux, Python, REST APIs</strong>, and
              modern web technologies. I enjoy exploring new tools, solving
              problems, and continuously refining my skills through hands-on
              projects and experimentation.
            </p>

            <p className="text-base lg:text-lg leading-8 dark:text-gray-300 text-gray-700">
              Beyond writing code, I believe great development is about
              understanding people, solving real-world problems, and creating
              digital experiences that are both functional and enjoyable. I'm
              always looking for opportunities to learn, grow, collaborate, and
              turn ambitious ideas into reality.
            </p>
          </div>
          {/* SOCIAL LINKS */}
          <div className="flex gap-4 mb-8 flex-wrap justify-center lg:justify-start">
            {socialLinks.map((x, index) => {
              const IconComponent = x.icon;

              return (
                <a
                  key={index}
                  href="#"
                  aria-label={x.label}
                  data-aos="zoom-in"
                  data-aos-delay={index * 100}
                  className={`w-12 h-12 rounded-full flex items-center
                  justify-center text-xl border border-gray-200
                  dark:border-gray-800 bg-white/50 dark:bg-gray-900/50
                  backdrop-blur-sm dark:text-gray-300 text-gray-700
                  transition-all duration-300 hover:scale-110
                  hover:shadow-lg ${x.color}`}
                >
                  <IconComponent />
                </a>
              );
            })}
          </div>

          {/* LET'S TALK BUTTON */}
          <a
            href="#contact"
            data-aos="fade-up"
            data-aos-delay="300"
            className="group inline-flex items-center justify-center gap-2
            px-8 py-3 rounded-full text-white font-semibold
            bg-linear-to-r from-red-600 to-red-800
            hover:shadow-[0_0_40px_rgba(220,38,38,0.7)]
            transition-all duration-300 transform hover:scale-105"
          >
            Let's Talk
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
