import React from "react";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { fadeLeft } from "../utils/animations";

export default function Portfolio() {
  const projects = [
    {
      title: "پروژه شماره ۱",
      description: "توضیح کوتاه درباره پروژه و تکنولوژی‌های استفاده شده.",
      demo: "#",
      github: "#",
    },
    {
      title: "پروژه شماره ۲",
      description: "توضیح کوتاه درباره پروژه و تکنولوژی‌های استفاده شده.",
      demo: "#",
      github: "#",
    },
    {
      title: "پروژه شماره ۳",
      description: "توضیح کوتاه درباره پروژه و تکنولوژی‌های استفاده شده.",
      demo: "#",
      github: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-800 p-10">
      <h1 className="text-4xl font-bold mb-8 text-center text-white">نمونه کار ها</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial="hidden"
            animate="visible"
            variants={fadeLeft(0.3 + index * 0.3)}
            
            className="bg-white rounded-2xl shadow-2xl p-6"
          >
            <h2 className="text-2xl font-semibold mb-3">{project.title}</h2>
            <p className="text-gray-600 mb-4">{project.description}</p>

            <div className="flex items-center gap-4 mt-4">
              <a
                href={project.demo}
                className="flex items-center gap-2 text-blue-600 hover:underline"
              >
                <FaExternalLinkAlt /> دمو
              </a>
              <a
                href={project.github}
                className="flex items-center gap-2 text-gray-800 hover:underline"
              >
                <FaGithub /> گیت‌هاب
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
