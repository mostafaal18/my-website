import { motion } from "framer-motion"
import { FaGithub, FaInstagram , FaTelegramPlane } from "react-icons/fa";

const skills = [
  { name: "React", value: 90 },
  { name: "Redux", value: 90 },
  { name: "TypeScript", value: 60 },
  { name: "Tailwind CSS", value: 95 },
  { name: "Node.js", value: 50 },
  { name: "Hardhat / Web3", value: 10 },
]

export default function Resume() {
  return (
    <div className="min-h-screen bg-gray-800 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="max-w-xl w-full bg-white rounded-2xl shadow-2xl p-8"
      >
        <h3 className="text-2xl font-bold mb-10 relative after:content-[''] after:block after:w-20 after:border-b-4 after:border-indigo-600 after:pt-3">
          مهارت‌ها
        </h3>

        <div className="space-y-6">
          {skills.map((skill) => (
            <div key={skill.name}>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">{skill.name}</span>
                <span className="text-gray-500">{skill.value}%</span>
              </div>

              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.value}%` }}
                  transition={{ duration: 1.2 }}
                  className="h-full bg-indigo-600 rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center">
          <hr  className=" my-2 text-blue-600"/>
  <a
    href="https://github.com/mostafaal18"
    target="_blank"
    rel="noopener noreferrer"
    className="text-indigo-600 font-medium hover:underline flex items-center justify-center gap-1"
  >
    <FaGithub className=" text-xl"/> GitHub Profile
  </a>
</div>

      </motion.div>
    </div>
  )
}
