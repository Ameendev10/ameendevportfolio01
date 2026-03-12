import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaNextJs } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

const Hero = () => {
  return (
    <section
      id="home"
      className="pt-16 min-h-screen flex items-center bg-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 sm:py-24 md:py-32">

        {/* CONTENT WRAPPER */}
        <div className="space-y-8 max-w-3xl">

          {/* Availability */}
          <p className="text-emerald-600 font-semibold tracking-wide text-sm sm:text-base">
            AVAILABLE FOR FREELANCE OR FULL-TIME PROJECTS
          </p>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight break-words">
            Engineering Web Applications That Deliver{" "}
            <span className="text-emerald-600">
              Real Business Impact
            </span>
          </h1>

          {/* Description */}
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
            I am{" "}
            <span className="font-semibold text-gray-900">
              Ameendev 👨‍💻
            </span>
            , a professional web developer focused on building scalable,
            efficient, and user-centered digital solutions that drive measurable
            growth for businesses.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">

            {/* View Work */}
            <a
              href="#projects"
              className="text-center bg-emerald-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium
              hover:bg-white hover:text-emerald-600 border border-emerald-600
              shadow-lg shadow-emerald-200
              transform hover:-translate-y-1 transition duration-300"
            >
              View My Work 🚀
            </a>

            {/* Get In Touch */}
            <a
              href="#contact"
              className="text-center border border-gray-300 text-emerald-600 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium
              hover:bg-emerald-600 hover:text-white
              transform hover:-translate-y-1 transition duration-300"
            >
              Get In Touch ✉️
            </a>

          </div>
        </div>

        {/* TECH STACK */}
        <div className="pt-16 w-full">
          <p className="text-sm text-gray-500 mb-6">
            Tech Stack:
          </p>

          <div className="flex flex-wrap justify-center sm:justify-between items-center gap-8 text-3xl sm:text-4xl text-gray-700">

            <FaHtml5 className="cursor-pointer hover:text-emerald-600 hover:-translate-y-2 transition duration-300" />
            <FaCss3Alt className="cursor-pointer hover:text-emerald-600 hover:-translate-y-2 transition duration-300" />
            <FaJs className="cursor-pointer hover:text-emerald-600 hover:-translate-y-2 transition duration-300" />
            <FaReact className="cursor-pointer hover:text-emerald-600 hover:-translate-y-2 transition duration-300" />
            <SiTailwindcss className="cursor-pointer hover:text-emerald-600 hover:-translate-y-2 transition duration-300" />
            <FaNodeJs className="cursor-pointer hover:text-emerald-600 hover:-translate-y-2 transition duration-300" />
            <FaNextJs className="cursor-pointer hover:text-emerald-600 hover:-translate-y-2 transition duration-300" />

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
