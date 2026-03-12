import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-gray-900 bg-gradient-to-r text-gray-300 py-10 md:py-14 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8 overflow-hidden">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {/* BRAND SECTION */}
          {/* BRAND SECTION */}
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start mb-3">
              <span className="
      w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8
      text-xs sm:text-sm md:text-base
      bg-emerald-500 rounded-full
      mr-2 shadow-lg
      flex items-center justify-center
      text-white font-bold
    ">
                A
              </span>

              <h3 className="text-xl md:text-2xl font-bold text-white">
                Ameen<span className="text-emerald-500">Dev</span>
              </h3>
            </div>

            <p className="text-gray-400 text-sm md:text-base max-w-sm mx-auto sm:mx-0">
              Building modern and scalable digital experiences that help brands grow.
            </p>
          </div>


          {/* QUICK LINKS */}
          <div className="text-center sm:text-left">
            <h4 className="text-white font-semibold mb-4 text-lg">
              Quick Links
            </h4>

            <ul className="space-y-2">
              {["Home", "About", "Projects", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-sm md:text-base hover:text-emerald-500 transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* SOCIALS */}
          <div className="text-center sm:text-left">
            <h4 className="text-white font-semibold mb-4 text-lg">
              Connect With Me
            </h4>

            <div className="flex justify-center sm:justify-start gap-4">
              {[FaGithub, FaLinkedin, FaTwitter].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ y: -3 }}
                  className="p-3 bg-gray-800 rounded-full hover:bg-emerald-500 transition"
                >
                  <Icon className="text-lg md:text-xl" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-xs md:text-sm text-gray-500">
          © {new Date().getFullYear()} Ameendev. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
