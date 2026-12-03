import { useState } from "react";
import {
  FaHome,
  FaProjectDiagram,
  FaUser,
  FaCode,
  FaCertificate,
  FaEnvelope,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

const NavigationBar = ({ darkMode, toggleDarkMode }) => {
  const [activeTab, setActiveTab] = useState("Home");

  const navItems = [
    { name: "Home", link: "#home", icon: FaHome },
    { name: "About", link: "#about", icon: FaUser },
    { name: "Skills", link: "#skills", icon: FaCode },
    { name: "Certificates", link: "#certificates", icon: FaCertificate },
    { name: "Projects", link: "#projects", icon: FaProjectDiagram },
    { name: "Contact", link: "#contact", icon: FaEnvelope },
  ];
  return (
    <div className="fixed z-50 bottom-0 left-0 right-0 flex justify-center">
      <motion.nav
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-[95%] max-w-4xl mb-4"
      >
        <div className="relative bg-linear-to-r from-red-600 to-red-800 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 px-3 py-2">
          <div className="absolute -top-5 right-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ sclae: 0.9 }}
              onClick={toggleDarkMode}
              className="p-2 rounded-full bg-gray-900 dark:bg-gray-100 transition-colours backdrop-blur-sm"
            >
              {darkMode ? (
                <Sun className="w-4 lg:w-5 lg:h-5 text-black" />
              ) : (
                <Moon className="w-4 lg:w-5 lg:h-5 text-white" />
              )}
            </motion.button>
          </div>
          <div className="flex items-center justify-around gap-1">
            {navItems.map((x) => {
              const Icon = x.icon;
              const isActive = activeTab === x.name;

              return (
                <motion.a
                  key={x.name}
                  href={x.link}
                  onClick={() => setActiveTab(x.name)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="relative flex flex-1 flex-col items-center gap-0.5 px-2 py-1.5 group"
                >
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute -top-2 left-1/2 h-1 w-6 -translate-x-1/2 rounded-full bg-white"
                      transition={{ duration: 0.3 }}
                    />
                  )}

                  {/* Always-visible icon */}
                  <Icon
                    className={`h-5 w-5 transition-colors duration-300 ${
                      isActive
                        ? "text-white"
                        : "text-white/70 group-hover:text-white"
                    }`}
                  />

                  {/* Always-visible label */}
                  <span
                    className={`text-[10px] font-medium transition-colors duration-300 ${
                      isActive
                        ? "text-white"
                        : "text-white/60 group-hover:text-white"
                    }`}
                  >
                    {x.name}
                  </span>
                </motion.a>
              );
            })}
          </div>
        </div>
      </motion.nav>
    </div>
  );
};

export default NavigationBar;
