import React from "react";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { fadeLeft } from "../utils/animations";

export default function Portfolio() {
  const projects = [
    {
      title: "Coffee Shop Website ☕",
      description:
        "وب‌سایت معرفی کافی‌شاپ با طراحی مدرن، ریسپانسیو و پیاده‌سازی شده با React و Tailwind CSS.",
      demo: "https://website-coffee-beta.vercel.app/",
      github: "https://github.com/mostafaal18/website-coffee",
    },
    {
      title: "Fruits Store Website 🍎",
      description:
        "وب‌سایت فروشگاهی میوه با ساختار کامپوننت‌محور، تمرکز بر تجربه کاربری و طراحی تمیز.",
      demo: "https://website-fruits.vercel.app/",
      github: "https://github.com/mostafaal18/website-fruits",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">
          نمونه کارها
        </h1>
        <p className="text-gray-400 text-center mb-14 max-w-2xl mx-auto">
          مجموعه‌ای از پروژه‌های طراحی و توسعه فرانت‌اند با تمرکز بر کیفیت،
          تجربه کاربری و پیاده‌سازی اصولی
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeLeft(0.2 + index * 0.2)}
              className="group bg-white/95 backdrop-blur rounded-2xl shadow-xl p-7 flex flex-col
                         hover:-translate-y-2 transition-all duration-300"
            >
              <h2 className="text-2xl font-semibold mb-3 group-hover:text-blue-600 transition">
                {project.title}
              </h2>

              <p className="text-gray-600 mb-8 leading-7">
                {project.description}
              </p>

              <div className="mt-auto flex items-center gap-4">
                {/* Demo Button */}
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
      inline-flex items-center gap-2 px-5 py-2.5
      rounded-xl text-white font-medium
      bg-gradient-to-r from-blue-600 to-indigo-600
      shadow-lg shadow-blue-600/30
      hover:shadow-xl hover:shadow-blue-600/40
      hover:-translate-y-0.5
      transition-all duration-300
    "
                >
                  مشاهده دمو
                  <FaExternalLinkAlt className="text-sm" />
                </a>

                {/* GitHub Button */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
      inline-flex items-center gap-2 px-5 py-2.5
      rounded-xl font-medium
      text-gray-800
      border border-gray-300
      bg-white/70 backdrop-blur
      hover:bg-gray-900 hover:text-white
      hover:border-gray-900
      hover:-translate-y-0.5
      transition-all duration-300
    "
                >
                  <FaGithub className="text-lg" />
                  GitHub
                </a>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
