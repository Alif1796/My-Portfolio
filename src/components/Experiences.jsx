import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCheckCircle } from "react-icons/fa";

function Experiences() {
  const experiences = [
    {
      role: "MERN Stack Developer",
      company: "Self / Personal Projects",
      duration: "18 Months Experience",
      desc: "Over the past 18 months, I have been working with the MERN stack to build responsive, scalable, and user-friendly web applications. I have hands-on experience in developing interactive front-end interfaces with React.js, building RESTful APIs using Node.js and Express.js, and managing databases with MongoDB. I have also worked on authentication, CRUD operations, and API integration while following modern web development best practices.",
      highlights: [
        "18+ months of hands-on MERN stack experience",
        "Built full-stack applications from scratch",
        "Experience with REST APIs and authentication",
        "Focused on clean code and scalable architecture"
      ],
      tools: [
        "Html5",
        "Css",
        "Scss",
        "Tailwind CSS",
        "Bootstrap5",
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Git & GitHub"
      ]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      viewport={{ once: false, amount: 0.2 }}
      id="experience"
      className="py-20 bg-gray-500"
    >
      <div className="container mx-auto px-6">

        {/* Section Title */}
        <h2 className="text-3xl font-bold text-center mb-4">
          My <span className="text-sky-400">Experience</span>
        </h2>

        <p className="text-white text-center max-w-2xl mx-auto mb-16">
          Practical experience gained through continuous learning and real-world project development.
        </p>

        {/* Experience Card */}
        <div className="max-w-4xl mx-auto">
          {experiences.map((item, index) => (
            <div
              key={index}
              className="bg-[#2a2a2a] rounded-2xl p-8 hover:-translate-y-1 transition-transform duration-300"
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="text-sky-500 text-3xl mt-1">
                  <FaBriefcase />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {item.role}
                  </h3>
                  <p className="text-sky-400 text-sm">
                    {item.company}
                  </p>
                  <p className="text-gray-400 text-sm">
                    {item.duration}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-300 text-[14px] leading-relaxed mb-6">
                {item.desc}
              </p>

              {/* Highlights */}
              <div className="mb-6">
                <h4 className="text-white font-semibold mb-3">
                  Experience Highlights
                </h4>
                <ul className="space-y-2">
                  {item.highlights.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-300 text-[14px]">
                      <FaCheckCircle className="text-sky-500 mt-[2px]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools */}
              <div>
                <h4 className="text-white font-semibold mb-3">
                  Tools & Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {item.tools.map((tool, idx) => (
                    <span
                      key={idx}
                      className="bg-sky-500 text-white text-[12px] px-3 py-1 rounded-full"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </motion.div>
  );
}

export default Experiences;
