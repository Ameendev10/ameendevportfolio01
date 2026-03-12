import { motion } from "framer-motion";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiTailwindcss } from "react-icons/si";

const projects = [
  {
    title: "Elite E-Commerce Platform",
    description:
      "Modern e-commerce dashboard with product management and secure payment system. High-performance and scalable architecture.",
    image: "/ecommerce.png",
    tech: [FaReact, FaNodeJs, SiMongodb, SiTailwindcss],
    live: "#",
    github: "#",
  },
  {
    title: "Professional School Website",
    description:
      "Clean, fully responsive professional school website designed to showcase activities and modern environment.",
    image: "/portfolio.png",
    tech: [FaReact, SiTailwindcss],
    live: "#",
    github: "#",
  },
  {
    title: "Blog CMS Platform",
    description:
      "Content management system with admin dashboard, authentication, and content publishing workflow.",
    image: "/blog.png",
    tech: [FaReact, FaNodeJs, SiMongodb, SiTailwindcss],
    live: "#",
    github: "#",
  },
  {
    title: "TaskFlow Management App",
    description:
      "Productivity dashboard with task boards, drag-and-drop functionality, and team collaboration tools.",
    image: "/taskflow.png",
    tech: [FaReact, FaNodeJs, SiMongodb, SiTailwindcss],
    live: "#",
    github: "#",
  },
  {
    title: "ConnectChat – Real-Time Chat App",
    description:
      "Real-time messaging application with live chat rooms and instant updates.",
    image: "/chatapp.png",
    tech: [FaReact, FaNodeJs, SiMongodb, SiTailwindcss],
    live: "#",
    github: "#",
  },
  {
    title: "EventPro – Event Management Platform",
    description:
      "Event discovery, ticket booking, and administrative event management dashboard.",
    image: "/eventpro.png",
    tech: [FaReact, FaNodeJs, SiMongodb, SiTailwindcss],
    live: "#",
    github: "#",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-20 sm:py-24 md:py-28 bg-gray-50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="text-center mb-14">
          <p className="text-emerald-600 font-semibold tracking-wide mb-2 text-sm">
            MY WORK
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900">
            Projects I’ve Built
          </h2>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 flex flex-col"
            >
              {/* IMAGE */}
              <div className="w-full">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-52 object-cover rounded-t-2xl"
                />
              </div>

              {/* CONTENT */}
              <div className="p-6 flex flex-col flex-grow">
                {/* TOP CONTENT */}
                <div className="flex-grow">
                  <h3 className="font-bold text-lg sm:text-xl mb-3 text-gray-900">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 text-sm sm:text-base mb-5 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* TECH STACK */}
                <div className="flex flex-wrap gap-3 mb-5 text-xl">
                  {project.tech.map((TechIcon, i) => (
                    <TechIcon
                      key={i}
                      className="text-gray-700 hover:text-emerald-600 transition"
                    />
                  ))}
                </div>

                {/* LINKS */}
                <div className="flex justify-between items-center text-sm font-semibold">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-700 hover:text-emerald-600 hover:underline"
                  >
                    Live 
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-700 hover:underline hover:text-emerald-600"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;
