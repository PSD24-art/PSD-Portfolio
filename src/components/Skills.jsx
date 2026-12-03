import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaGitAlt, FaGithub } from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiRedux,
  SiPython,
  SiPostman,
  SiSocketdotio,
  SiAmazon,
  SiPassport,
  SiBootstrap,
} from "react-icons/si";

const skills = [
  // Frontend
  { name: "HTML5", icon: <SiHtml5 className="text-orange-500" /> },
  { name: "CSS3", icon: <SiCss3 className="text-blue-500" /> },
  { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-blue-400" /> },
  { name: "React.js", icon: <FaReact className="text-sky-400" /> },
  { name: "Redux", icon: <SiRedux className="text-purple-500" /> },
  { name: "React Router", icon: <FaReact className="text-red-400" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-500" /> },
  { name: "Bootstrap", icon: <SiBootstrap className="text-purple-500" /> },

  // Backend
  { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
  { name: "Express.js", icon: <SiExpress className="text-gray-300" /> },
  { name: "REST APIs", icon: <SiExpress className="text-gray-300" /> },
  { name: "JWT Authentication", icon: <SiJavascript className="text-yellow-400" /> },
  { name: "Passport.js", icon: <SiPassport className="text-green-400" /> },
  { name: "Socket.IO", icon: <SiSocketdotio className="text-white" /> },

  // Databases
  { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
  { name: "Mongoose", icon: <SiMongodb className="text-green-500" /> },
  { name: "MySQL", icon: <SiMysql className="text-blue-400" /> },

  // Cloud & Storage
  { name: "Amazon S3", icon: <SiAmazon className="text-orange-400" /> },

  // Tools
  { name: "Git", icon: <FaGitAlt className="text-orange-400" /> },
  { name: "GitHub", icon: <FaGithub className="text-white" /> },
  { name: "Postman", icon: <SiPostman className="text-orange-500" /> },

  // Additional Languages
  { name: "Python", icon: <SiPython className="text-yellow-500" /> },
];

const Skills = () => {
  return (
    <section id="skills" className="py-16 bg-[#0a0a0a] text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mb-12"
        >
          ⚙️ Skills & Technologies
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              viewport={{ once: true }}
              className="bg-[#111] hover:bg-[#1a1a1a] p-5 rounded-xl flex flex-col items-center gap-3 shadow-md hover:shadow-lg transition-all"
            >
              <div className="text-4xl">{skill.icon}</div>
              <p className="text-sm font-medium">{skill.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
