import { useState } from 'react';
import { fadeLeft, fadeDown, fadeRight } from "../utils/animations";
import { motion, AnimatePresence } from "framer-motion";
import { FiAlignJustify } from "react-icons/fi";
import { IoClose } from "react-icons/io5";

import NavbarMobile from "./NavbarMobile"

import { IoHomeOutline } from "react-icons/io5";
import { IoPersonOutline } from "react-icons/io5";
import { BiFile } from "react-icons/bi";
import { BsGrid3X3Gap } from "react-icons/bs";
import { IoCallOutline } from "react-icons/io5";
import { Link } from 'react-router-dom';
const Navbar = () => {

    const MotionLink = motion(Link)

    const items = [
        { icon: <IoHomeOutline />, label: "خانه", to: "/" },
        { icon: <BiFile />, label: "رزومه", to: "/resome" },
        { icon: <BsGrid3X3Gap />, label: "نمونه کارها", to: "/protfolio" },
        { icon: <IoPersonOutline />, label: "درباره من", to: "/about-me" },
        { icon: <IoCallOutline />, label: "ارتباط با من", to: "/contact-me" },
    ];

    const [open, setOpen] = useState(false);

    return (
        <>
            <motion.nav
                initial="hidden"
                animate="visible"
                variants={fadeDown()}
                className="  flex items-center justify-between px-8 py-4 transition-colors duration-500 relative overflow-visible"
            >
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeLeft(0.6)}
                    className="block md:hidden text-white text-3xl cursor-pointer"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <IoClose /> : <FiAlignJustify />}
                </motion.div>

                <ul className="md:flex gap-10 items-center hidden">
                    {items.map((item, index) => (
                        <MotionLink
                            to={item.to}
                            key={index}
                            initial="hidden"
                            animate="visible"
                            variants={fadeLeft(0.3 + index * 0.2)}
                            className="relative text-white cursor-pointer text-3xl group hover:text-blue-500 transition-colors duration-500"
                        >
                            {item.icon}

                            {/* tooltip */}
                            <span className="
    absolute top-full mt-2 left-1/2 -translate-x-1/2
    bg-black/70 text-white text-sm px-3 py-1
    opacity-0 pointer-events-none transition-opacity duration-300
    group-hover:opacity-100 whitespace-nowrap rounded-2xl">  {item.label} </span>
                        </MotionLink >
                    ))}
                </ul>

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeRight(0.6)}
                    className="text-2xl md:text-3xl font-extrabold text-white cursor-pointer "
                >
                    MOSTAFA
                </motion.div>
            </motion.nav>

            <AnimatePresence>
                {open && <NavbarMobile setOpen={setOpen} items={items} />}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
