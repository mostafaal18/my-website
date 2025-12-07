import { motion } from "framer-motion";
import { fadeLeft, fadeRight } from "../utils/animations";
import HeroTitles from "./HeroTitles ";

const Hero = () => {
    return (
        <section className=" flex flex-col-reverse md:flex-row items-center justify-between gap-10 pt-12 md:pt-20">

            {/* متن */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeLeft(0.6)}
                className="w-full md:w-1/2  "
            >

                <p className="
  font-bold text-5xl md:text-4xl lg:text-6xl leading-tight text-center 
  text-white md:mr-20  rounded-2xl hover:transition hover:duration-900    transition-all duration-700
  hover:bg-white/10 hover:backdrop-blur-lg  hover:border-white/10 pb-4  whitespace-pre hover:shadow-[0_0_10px_rgba(255,255,255,0.3)]

"> 
                    مصطفی علیپور
                </p>
                <HeroTitles />

            </motion.div>

            {/* تصویر */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeRight(.6)}
                className="w-full md:w-1/2 flex justify-center md:justify-end md:ml-40"
            >
                <img
                    src="/images/2.jpg"
                    alt="profile"
                    className="
                        w-64 md:w-96 rounded-full object-cover
                        transition-all duration-500
                 hover:shadow-[0_0_10px_#ff0000,0_0_20px_#ff7f00,0_0_30px_#ffff00,0_0_40px_#00ff00,0_0_50px_#00ffff,0_0_60px_#0000ff,0_0_70px_#8b00ff,0_0_80px_#ff00ff,0_0_90px_#ff0066,0_0_100px_#00ff99]

                    "
                />
            </motion.div>

        </section>
    );
};

export default Hero;
