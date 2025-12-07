import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const titles = [
  "برنامه نویس",
  "مهندس کامپیوتر",
  "توسعه دهنده وب"
];

const HeroTitles = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % titles.length);
    }, 2500); // تغییر هر 2.5 ثانیه

    return () => clearInterval(interval);
  }, []);

  const variants = {
    initial: { opacity: 0, y: 20, scale: 0.8, rotate: -5 },
    animate: { opacity: 1, y: 0, scale: 1, rotate: 0 },
    exit: { opacity: 0, y: -20, scale: 0.8, rotate: 5 }
  };

  return (
    <div className="text-center mt-4">
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="
            text-white text-xl md:text-2xl 
            px-4 py-1 rounded-lg
            bg-white/10 backdrop-blur-md
            shadow-[0_0_10px_rgba(255,255,255,0.3)]
            inline-block
          "
        >
          {titles[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};

export default HeroTitles;
