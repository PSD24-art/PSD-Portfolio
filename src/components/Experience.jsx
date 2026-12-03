import { motion } from "framer-motion";
import { FaBriefcase, FaBuilding } from "react-icons/fa";

const experiences = [
  {
    role: "Backend Developer Intern",
    company: "Softlab Technology",
    duration: "Jan 2026 – Mar 2026",
    type: "Internship",
    points: [
      `Developed RESTful API endpoints using Node.js and Express.js for patient registration, retrieval, profile updates,
and record management`,
      `Built reusable middleware for request validation and centralized error handling to improve API consistency`,
      `Implemented search, filtering, and pagination functionality to support efficient retrieval of patient records`,
      `Tested API endpoints using Postman, validating successful operations, error scenarios, and HTTP response codes.`,
    ],
    technologies: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-[#0a0a0a] text-white">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-fuchsia-400 text-sm font-semibold tracking-widest uppercase mb-3">My Journey</p>
          <h2 className="text-3xl md:text-4xl font-bold">Experience</h2>
          <p className="text-gray-400 mt-3">My experience building and working on software applications.</p>
        </motion.div>

        <div className="relative border-l border-gray-700 ml-3 md:ml-6 space-y-10">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative pl-8 md:pl-10"
            >
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-fuchsia-500 border-4 border-[#0a0a0a]" />

              <div className="bg-[#111] border border-gray-800 hover:border-fuchsia-500/40 rounded-2xl p-6 md:p-8 transition-colors">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <FaBriefcase className="text-fuchsia-400" />
                      <h3 className="text-xl font-bold">{exp.role}</h3>
                    </div>

                    <p className="flex items-center gap-2 text-gray-300">
                      <FaBuilding className="text-gray-500" />
                      {exp.company}
                    </p>
                  </div>

                  <div className="md:text-right">
                    <p className="text-fuchsia-400 text-sm font-medium">{exp.duration}</p>
                    <span className="inline-block mt-2 text-xs bg-fuchsia-500/10 text-fuchsia-300 px-3 py-1 rounded-full">
                      {exp.type}
                    </span>
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {exp.points.map((point, i) => (
                    <li key={i} className="flex gap-3 text-gray-400 text-sm leading-relaxed">
                      <span className="text-fuchsia-400 mt-1">▹</span>
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-6">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="text-xs bg-gray-800 text-gray-300 px-3 py-1.5 rounded-lg">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
