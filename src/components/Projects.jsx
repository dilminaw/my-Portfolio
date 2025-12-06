import React from "react";
import { motion } from "framer-motion";
import { PROJECTS } from "../constants";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {
  return (
    <section id="projects" className="min-h-screen flex items-center justify-center relative z-10 py-20">
      <div className="container mx-auto px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-white to-stone-400 bg-clip-text text-transparent"
          >
            Projects
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15, type: "spring", stiffness: 100 }}
                whileHover={{ scale: 1.05, y: -10, rotate: 1 }}
                className="bg-stone-900/50 backdrop-blur-sm border border-stone-800 rounded-lg overflow-hidden hover:border-stone-700 transition-all shadow-lg hover:shadow-2xl"
              >
                <div className="relative overflow-hidden">
                  {project.type === 'video' ? (
                    <video
                      src={project.video || project.image}
                      className="w-full h-48 object-cover hover:scale-110 transition-transform duration-300"
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover hover:scale-110 transition-transform duration-300"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end justify-center pb-4 gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-white text-black rounded-full hover:bg-stone-200 transition-colors"
                        aria-label="GitHub"
                      >
                        <FaGithub />
                      </a>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-white text-black rounded-full hover:bg-stone-200 transition-colors"
                        aria-label="Live Demo"
                      >
                        <FaExternalLinkAlt />
                      </a>
                    )}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="text-2xl font-semibold text-white">
                      {project.title}
                    </h3>
                    {project.isIncomplete && (
                      <span className="px-2 py-1 bg-yellow-600/30 text-yellow-400 rounded text-xs font-semibold border border-yellow-600/50">
                        In Progress
                      </span>
                    )}
                  </div>
                  <p className="text-stone-400 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-stone-800 text-stone-300 rounded text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;

