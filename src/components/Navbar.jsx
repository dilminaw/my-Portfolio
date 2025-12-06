import React from "react";
import { motion } from "framer-motion";
import logo from "../assets/raviKumarLogo.png";
import { FaLinkedin, FaGithub, FaInstagram, FaSquareXTwitter } from "react-icons/fa6";
import ThreadsIcon from "./ThreadsIcon";

const Navbar = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-between py-6 px-4 relative z-20"
    >
      {/* Logo */}
      <div className="flex items-center">
        <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection("home"); }} aria-label="Home">
          <img
            src={logo}
            width={100}
            height={66}
            alt="Logo"
            className="mx-2 cursor-pointer hover:opacity-80 transition-opacity"
          />
        </a>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8">
        {["Home", "About", "Experience", "Projects", "Contact"].map((item, index) => (
          <motion.a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={(e) => { e.preventDefault(); scrollToSection(item.toLowerCase()); }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.1, y: -2 }}
            className="text-stone-300 hover:text-white transition-colors cursor-pointer relative"
          >
            {item}
            <motion.span
              className="absolute bottom-0 left-0 w-0 h-0.5 bg-white"
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>
        ))}
      </div>

      {/* Social Icons */}
      <motion.div 
        className="flex items-center gap-4 text-2xl text-stone-300"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <motion.a
          href="https://www.linkedin.com/in/dilmin-thakshila-b4183b366?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          whileHover={{ scale: 1.2, y: -3 }}
          whileTap={{ scale: 0.9 }}
          className="hover:text-blue-600 transition-colors"
        >
          <FaLinkedin />
        </motion.a>

        <motion.a
          href="https://github.com/dilminaw"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          whileHover={{ scale: 1.2, y: -3 }}
          whileTap={{ scale: 0.9 }}
          className="hover:text-white transition-colors"
        >
          <FaGithub />
        </motion.a>

        <motion.a
          href="https://www.instagram.com/dilmin_weerasinghe7?igsh=MWN2OWo3ZDJ6cWNpYQ%3D%3D&utm_source=qr"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          whileHover={{ scale: 1.2, y: -3 }}
          whileTap={{ scale: 0.9 }}
          className="hover:text-pink-500 transition-colors"
        >
          <FaInstagram />
        </motion.a>

        <motion.a
          href="https://www.threads.net/@dilmin_weerasinghe7"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Threads"
          whileHover={{ scale: 1.2, y: -3 }}
          whileTap={{ scale: 0.9 }}
          className="hover:text-white transition-colors"
        >
          <ThreadsIcon className="w-6 h-6" />
        </motion.a>
      </motion.div>
    </motion.nav>
  );
};

export default Navbar;
