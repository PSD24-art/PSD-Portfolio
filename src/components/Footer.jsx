import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaCode } from "react-icons/fa";

const Footer = () => {
  const socialLinks = [
    {
      name: "GitHub",
      icon: FaGithub,
      href: "https://github.com/PSD24-art",
      hoverColor: "hover:text-white",
    },
    {
      name: "LinkedIn",
      icon: FaLinkedin,
      href: "https://www.linkedin.com/in/prathamesh-dahake/",
      hoverColor: "hover:text-blue-400",
    },
    {
      name: "LeetCode",
      icon: FaCode,
      href: "https://leetcode.com/u/pratham_dahake",
      hoverColor: "hover:text-yellow-400",
    },
    {
      name: "Email",
      icon: FaEnvelope,
      href: "mailto:prathameshdahake24@gmail.com",
      hoverColor: "hover:text-pink-400",
    },
  ];

  return (
    <footer className="bg-gray-950 border-t border-gray-800 py-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="flex flex-col items-center justify-center space-y-6"
      >
        {/* Social Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4 px-4">
          {socialLinks.map(({ name, icon: Icon, href, hoverColor }) => (
            <motion.a
              key={name}
              whileHover={{ y: -3 }}
              href={href}
              target={name === "Email" ? undefined : "_blank"}
              rel={name === "Email" ? undefined : "noopener noreferrer"}
              aria-label={name}
              title={name}
              className={`flex items-center gap-2 text-gray-400 ${hoverColor} transition-colors duration-300`}
            >
              <Icon size={19} />
              <span className="text-sm font-medium">{name}</span>
            </motion.a>
          ))}
        </div>

        {/* Copyright */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-gray-500 text-sm px-4"
        >
          © {new Date().getFullYear()} <span className="text-fuchsia-400 font-semibold">Prathamesh Sanjay Dahake</span>{" "}
          — All rights reserved.
        </motion.p>

        {/* Decorative Line */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "60%" }}
          transition={{ duration: 1 }}
          className="h-[1px] bg-gradient-to-r from-transparent via-fuchsia-400 to-transparent mt-2"
        />
      </motion.div>
    </footer>
  );
};

export default Footer;
