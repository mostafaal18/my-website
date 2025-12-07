import React from "react";
import { motion } from "framer-motion";
import { IoCallOutline } from "react-icons/io5";
import { MdOutlineMail } from "react-icons/md";
import { FaTelegramPlane } from "react-icons/fa";
import { fadeUp } from "../utils/animations";

export default function ContactMe() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-800 p-6">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp(0.3)}
        className="max-w-xl w-full bg-white rounded-2xl shadow-lg p-8"
      >
        <h1 className="text-3xl font-bold mb-6">ارتباط با من</h1>

        <form className="flex flex-col gap-5">
          <div>
            <label className="block text-gray-700 mb-1">نام شما</label>
            <input
              type="text"
              className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="نام خود را وارد کنید"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">ایمیل</label>
            <input
              type="email"
              className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="example@gmail.com"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">پیام شما</label>
            <textarea
              className="w-full p-3 border rounded-xl h-32 resize-none focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="پیام خود را بنویسید..."
            ></textarea>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="bg-blue-600 text-white py-3 rounded-xl font-semibold text-lg shadow-md cursor-pointer"
          >
            ارسال پیام
          </motion.button>
        </form>

        <div className="mt-8 flex flex-col gap-4 text-gray-700">
          <div className="flex items-center gap-3 text-lg">
            <IoCallOutline className="text-2xl" />
            <span>شماره تماس: 09338225277</span>
          </div>

          <div className="flex items-center gap-3 text-lg">
            <MdOutlineMail className="text-2xl" />
            <span>ایمیل: mostafa17alipour@gmail.com</span>
          </div>

          <div className="flex items-center gap-3 text-lg">
            <FaTelegramPlane className="text-2xl" />
            <span>تلگرام: mostafaal22@</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
