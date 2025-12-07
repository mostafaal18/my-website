import React from "react";
import { motion } from "framer-motion";

export default function AboutMe() {
  return (
    <div className="min-h-screen bg-gray-800 flex items-center justify-center  p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8"
      >
        <h1 className="text-3xl font-bold mb-12 relative after:content-[''] after:block after:w-17 after:border-b-4 after:pb-1 after:border-blue-600">درباره من</h1>
        <div
          className="w-full flex justify-center items-center gap-6"
        >
          <img
            src="/images/2.jpg"
            alt="profile"
            className="
                        w-30 md:w-40 rounded-full object-cover
                        transition-all duration-500
                 hover:shadow-[0_0_10px_#ff0000,0_0_20px_#ff7f00,0_0_30px_#ffff00,0_0_40px_#00ff00,0_0_50px_#00ffff,0_0_60px_#0000ff,0_0_70px_#8b00ff,0_0_80px_#ff00ff,0_0_90px_#ff0066,0_0_100px_#00ff99]
                    "
          />

          <p className="text-base text-justify leading-7 text-gray-700 mb-8">
            سلام! من توسعه‌دهنده وب هستم و عاشق ساخت رابط‌های کاربری سریع و جذاب با React و Tailwind هستم. هم‌چنین در حال یادگیری تکنولوژی‌های <strong>بلاک‌چین</strong> مثل Hardhat و solidity هستم.
          </p>
        </div>
        <ul className=" flex flex-col gap-2 mt-4 mr-4">
          <li className="list-disc">دانشجوی مهندسی کامپیوتر</li>
          <li className="list-disc">برنامه نویس </li>
          <li className="list-disc">تریدر</li>
        </ul>
        <div className=" flex flex-col  mt-8">
          <div className=" flex items-center justify-between">
            <p> <span className=" font-semibold"> نام:</span> مصطفی علیپور</p>
            <p><span className=" font-semibold">متولد:</span> 1382/6/18</p>
          </div>
          <div className=" mt-6">
            <p><span className=" font-semibold">آدرس:</span>  یاسوج </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
