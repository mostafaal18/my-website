import { motion } from "framer-motion"
import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"

export default function NavbarMobile({ setOpen, items }) {
  const menuRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [setOpen])

  return (
    <motion.div
      ref={menuRef}
      initial={{ opacity: 0, y: -80 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -80 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="absolute top-20 left-0 w-full z-20 px-4"
    >
      <div className="bg-gray-800/70 backdrop-blur-md rounded-3xl py-10 shadow-xl">
        <ul className="flex flex-col items-center gap-10 text-white text-xl font-semibold">
          {items.map((item, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                to={item.to}
                onClick={() => setOpen(false)}
                className="
                  group relative flex items-center gap-2
                  transition-colors duration-300
                  hover:text-blue-500
                "
              >
                {item.icon}
                {item.label}

                {/* underline انیمیشنی */}
                <span
                  className="
                    absolute -bottom-2 left-1/2 -translate-x-1/2
                    h-[3px] w-0 bg-blue-500
                    transition-all duration-300
                    group-hover:w-24
                  "
                />
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}
