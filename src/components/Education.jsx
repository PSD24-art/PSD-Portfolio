import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

const education = [
  {
    degree: "Bachelor of Engineering",
    specialization: "Computer Science and Engineering",
    institution: "Sant Gadge Baba Amravati University",
    duration: "Sep 2022 – Apr 2026",
    score: "CGPA: 7.14",
    status: "Completed",
  },
  {
    degree: "Diploma in Engineering",
    specialization: "",
    institution: "Government Polytechnic Amravati",
    duration: "July 2018 - April 2021",
    score: "Percentage: 89.11%",
    status: "Completed",
  },
  {
    degree: "SSC (10th)",
    specialization: "",
    institution: "Manibai Gujrati High School",
    duration: "June 2017 - March 2018",
    score: "Percentage: 95.80%",
    status: "Completed",
  },
];

const Education = () => {
  return (
    <section id="education" className="py-20 bg-[#0a0a0a] text-white">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-fuchsia-400 text-sm font-semibold tracking-widest uppercase mb-3">Academic Background</p>
          <h2 className="text-3xl md:text-4xl font-bold">Education</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {education.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-[#111] border border-gray-800 hover:border-fuchsia-500/40 rounded-2xl p-7 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-fuchsia-500/10 flex items-center justify-center mb-5">
                <FaGraduationCap className="text-fuchsia-400 text-2xl" />
              </div>

              <span className="text-xs text-fuchsia-400 font-medium">{item.duration}</span>

              <h3 className="text-xl font-bold mt-3">{item.degree}</h3>

              <p className="text-gray-300 mt-1">{item.specialization}</p>

              <p className="text-gray-400 text-sm mt-4">{item.institution}</p>

              <p className="text-sm text-gray-300 mt-3">{item.score}</p>

              <span className="inline-block mt-5 text-xs bg-green-500/10 text-green-400 px-3 py-1 rounded-full">
                {item.status}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
