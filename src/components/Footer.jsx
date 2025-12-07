import React from "react";
import { FaGithub, FaInstagram , FaTelegramPlane } from "react-icons/fa";
import { motion } from "framer-motion";
import { fadeUp } from "../utils/animations";

export default function Footer() {
  return (
    <motion.footer
      initial="hidden"
      animate="visible"
      variants={fadeUp(.5)}
      className="w-full text-white py-3 mt-10">
      <div className="flex flex-col items-center gap-4">
        <h2 className="text-lg font-semibold">MOSTAFA</h2>

        <div className="flex gap-6 text-2xl">
          <a href="https://github.com/mostafaal18" target="_blank" className="hover:text-blue-400 transition hover:border-b hover:border-blue-600">
            <FaGithub />
          </a>

          <a href=" https://www.instagram.com/mostafa._a22" target="_blank" className="hover:text-blue-400 transition hover:border-b hover:border-blue-600">
          <FaInstagram  />
          </a>

          <a href="https://t.me/mostafaal22" target="_blank" className="hover:text-blue-400 transition hover:border-b hover:border-blue-600">
            <FaTelegramPlane />
          </a>

        </div>

        <p className="text-sm text-gray-400">© 2025 Alipour. All Rights Reserved</p>
      </div>
    </motion.footer>
  );
}