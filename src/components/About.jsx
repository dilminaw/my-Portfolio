import React from "react";
import { motion } from "framer-motion";
import { ABOUT_TEXT } from "../constants";
import { 
  FaFileAlt,
  FaVideo,
  FaMusic,
  FaTag,
  FaFilm
} from "react-icons/fa";

const About = () => {
  const designIcons = [
    { 
      icon: FaFileAlt, 
      name: "Flyer Design", 
      software: "Photoshop, Illustrator",
      delay: 0 
    },
    { 
      icon: FaVideo, 
      name: "Animation Advertisement", 
      software: "After Effects",
      delay: 0.1 
    },
    { 
      icon: FaMusic, 
      name: "Sound Editing", 
      software: "Premiere Pro",
      delay: 0.2 
    },
    { 
      icon: FaTag, 
      name: "Brand Identity", 
      software: "Illustrator, Photoshop",
      delay: 0.3 
    },
    { 
      icon: FaFilm, 
      name: "Video Editing", 
      software: "Premiere Pro",
      delay: 0.4 
    },
  ];

  return (
    <section id="about" className="min-h-screen flex items-center justify-center relative z-10 py-8 sm:py-12 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Description Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, type: "spring", stiffness: 100 }}
            className="mb-6 sm:mb-8 md:mb-12"
          >
            <motion.p
              className="text-sm sm:text-base md:text-lg lg:text-xl text-stone-400 leading-relaxed sm:leading-loose text-center max-w-4xl mx-auto px-3 sm:px-4 md:px-6 whitespace-pre-line"
            >
              {ABOUT_TEXT}
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 md:mt-12"
          >
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, type: "spring", stiffness: 100 }}
              className="text-xl sm:text-2xl font-semibold mb-6 md:mb-8 text-center text-white"
            >
              Design Expertise
            </motion.h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
              {designIcons.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    animate={{
                      y: [0, -15, 0],
                    }}
                    transition={{ 
                      opacity: { duration: 0.5, delay: item.delay },
                      scale: { duration: 0.5, delay: item.delay, type: "spring" },
                      y: {
                        duration: 3,
                        repeat: Infinity,
                        delay: item.delay * 2,
                        ease: "easeInOut",
                      }
                    }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="flex flex-col items-center justify-center p-4 sm:p-6 bg-stone-900/50 backdrop-blur-sm border border-stone-800 rounded-lg hover:border-stone-600 transition-colors cursor-default"
                  >
                    <IconComponent className="text-3xl sm:text-4xl md:text-5xl text-white mb-2 sm:mb-3" />
                    <span className="text-xs sm:text-sm md:text-base text-white text-center font-semibold mb-1 sm:mb-2">
                      {item.name}
                    </span>
                    <span className="text-[10px] sm:text-xs text-stone-400 text-center leading-tight">
                      {item.software}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

