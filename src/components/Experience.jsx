import React from "react";
import { motion } from "framer-motion";
import { EXPERIENCES } from "../constants";
import { 
  AdobePhotoshopIcon,
  AdobeAfterEffectsIcon,
  AdobeIllustratorIcon,
  ProToolsIcon,
  BlenderIcon
} from "./AdobeIcons";

const Experience = () => {
  return (
    <section id="experience" className="min-h-screen flex items-center justify-center relative z-10 py-20">
      <div className="container mx-auto px-8">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-white to-stone-400 bg-clip-text text-transparent"
          >
            Experience
          </motion.h2>

          <div className="space-y-8">
            {EXPERIENCES.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15, type: "spring", stiffness: 100 }}
                whileHover={{ scale: 1.03, x: 10, y: -5 }}
                className="bg-stone-900/50 backdrop-blur-sm border border-stone-800 rounded-lg p-6 hover:border-stone-700 transition-all shadow-lg hover:shadow-xl"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-white mb-1">
                      {exp.role}
                    </h3>
                    <p className="text-lg text-stone-400">{exp.company}</p>
                  </div>
                  <span className="text-stone-500 font-medium mt-2 md:mt-0">
                    {exp.year}
                  </span>
                </div>
                <p className="text-stone-300 mb-4 leading-relaxed">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, techIndex) => {
                    // Official Adobe icon mapping
                    const getIcon = (toolName) => {
                      const lowerName = toolName.toLowerCase();
                      if (lowerName.includes("photoshop")) return AdobePhotoshopIcon;
                      if (lowerName.includes("after effects")) return AdobeAfterEffectsIcon;
                      if (lowerName.includes("illustrator")) return AdobeIllustratorIcon;
                      if (lowerName.includes("pro tools")) return ProToolsIcon;
                      if (lowerName.includes("blender")) return BlenderIcon;
                      return null;
                    };
                    
                    const IconComponent = getIcon(tech);
                    
                    return (
                      <span
                        key={techIndex}
                        className="px-3 py-1.5 bg-stone-800 text-stone-300 rounded text-sm flex items-center gap-2 hover:bg-stone-700 transition-colors"
                      >
                        {IconComponent && <IconComponent className="w-4 h-4" />}
                        {tech}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

