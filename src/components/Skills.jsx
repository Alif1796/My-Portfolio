import React from 'react'
import { FaReact, FaNodeJs, FaDatabase, FaHtml5, FaCss3Alt, FaJs } from "react-icons/fa";

import { motion } from 'framer-motion'
function Skills() {
  const skills = [
  {
    icon: FaReact,
    title: "React.js",
    desc: "Building responsive and dynamic front-end applications with React and Tailwind CSS."
  },
  {
    icon: FaNodeJs,
    title: "Node.js & Express.js",
    desc: "Creating fast and scalable backend services and APIs using Node.js and Express."
  },
  {
    icon: FaDatabase,
    title: "MongoDB",
    desc: "Efficient data modeling and management with MongoDB and Mongoose."
  },
  {
    icon: FaHtml5,
    title: "HTML5",
    desc: "Structuring modern, semantic, and accessible web pages."
  },
  {
    icon: FaCss3Alt,
    title: "CSS3 & Scss & Tailwind $ Bootstrap5",
    desc: "Styling websites with modern CSS techniques and Tailwind for rapid design."
  },
  {
    icon: FaJs,
    title: "JavaScript",
    desc: "Implementing dynamic functionalities and client-side logic."
  }
];
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      viewport={{ once: false, amount: 0.2 }}
      id='skills'
      className='py-20 bg-gray-700'
    >
      <div className='container mx-auto px-6'>
        <h2 className='text-3xl font-bold text-center mb-4 '>My <span className='text-sky-400'>Skills</span></h2>
        <p className='text-white text-center max-w-2xl mx-auto mb-16'>I have gained expertise in various technologies to bring innovative ideas to life.</p>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto'>
          {
            skills.map((data, index) => (
              <div key={index} className='bg-[#2a2a2a] rounded-2xl p-6 transition-transform duration-300 hover:-translate-2 cursor-pointer'>
                <div className='text-sky-500 text-4xl mb-4'>
                  <data.icon />
                  <h3 className='text-xl font-semibold mb-4 text-white mt-2'>{data.title}</h3>
                  <p className='text-[14px] text-gray-300'>{data.desc}</p>
                </div>

              </div>
            ))
          }
        </div>
      </div>
    </motion.div>
  )
}

export default Skills
