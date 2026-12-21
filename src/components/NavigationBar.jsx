import { useState } from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

import navigationBarList from "../data/navigationBarList";

const NavigationBar = ({ darkMode, toggleDarkMode }) => {
  const [activeTab, setActiveTab] = useState("Home");

  return (
    <div className="fixed z-50 bottom-0 left-0 right-0 flex justify-center pointer-events-none">
      <motion.nav
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-[95%] max-w-4xl mb-4 pointer-events-auto"
      >
        <div className="relative bg-linear-to-r from-red-600 to-red-800 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 px-3 py-2">
          {/* Dark Mode Toggle */}
          <div className="absolute -top-5 right-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
              className="p-2 rounded-full bg-gray-900 dark:bg-gray-100 transition-colors backdrop-blur-sm"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 lg:w-5 lg:h-5 text-black" />
              ) : (
                <Moon className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
              )}
            </motion.button>
          </div>

          {/* Navigation Items */}
          <div className="flex items-center justify-around gap-1">
            {navigationBarList.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.name;

              return (
                <motion.a
                  key={item.id}
                  href={item.link}
                  onClick={() => setActiveTab(item.name)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="relative flex flex-1 flex-col items-center gap-0.5 px-2 py-1.5 group"
                >
                  {/* Active Indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute -top-2 left-1/2 h-1 w-6 -translate-x-1/2 rounded-full bg-white"
                      transition={{ duration: 0.3 }}
                    />
                  )}

                  {/* Navigation Icon */}
                  <Icon
                    className={`h-5 w-5 transition-colors duration-300 ${
                      isActive
                        ? "text-white"
                        : "text-white/70 group-hover:text-white"
                    }`}
                  />

                  {/* Navigation Label */}
                  <span
                    className={`text-[10px] font-medium transition-colors duration-300 ${
                      isActive
                        ? "text-white"
                        : "text-white/60 group-hover:text-white"
                    }`}
                  >
                    {item.name}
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
