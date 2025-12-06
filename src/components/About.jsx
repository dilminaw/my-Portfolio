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
    <section id="about" className="min-h-screen flex items-center justify-center relative z-10 py-20">
      <div className="container mx-auto px-8">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
            className="text-4xl md:text-5xl font-bold mb-8 text-center bg-gradient-to-r from-white to-stone-400 bg-clip-text text-transparent"
          >
            About Me
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, type: "spring", stiffness: 100 }}
            className="text-lg md:text-xl text-stone-400 mb-12 leading-relaxed text-center"
          >
            {ABOUT_TEXT}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12"
          >
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, type: "spring", stiffness: 100 }}
              className="text-2xl font-semibold mb-8 text-center text-white"
            >
              Design Expertise
            </motion.h3>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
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
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className="flex flex-col items-center justify-center p-6 bg-stone-900/50 backdrop-blur-sm border border-stone-800 rounded-lg hover:border-stone-600 transition-colors cursor-default"
                  >
                    <IconComponent className="text-4xl md:text-5xl text-white mb-3" />
                    <span className="text-sm md:text-base text-white text-center font-semibold mb-2">
                      {item.name}
                    </span>
                    <span className="text-xs text-stone-400 text-center">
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

