import React from 'react';
import { motion } from 'framer-motion';
import p5 from"../assets/images/pic5.webp"
import p6 from"../assets/images/pic6.webp"
import p7 from"../assets/images/p7.jpg"
function Projects() {
  const projects = [
    {
      title: "Blog Platform (Coming Soon)",
      desc: "Full-featured blogging platform with authentication, post creation, and comments.",
      image: p6, 
      tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      live: "#",
      code: "https://github.com/Alif1796"
    },
    {
      title: "E-commerce Website (Coming Soon)",
      desc: "Complete e-commerce app with shopping cart, product filtering, and payment integration.",
      image: p7,
      tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      live: "#",
      code: "https://github.com/Alif1796"
    },
    {
      title: "Single Page E-commerce App (Coming Soon)",
      desc: "Single-page application with smooth UI and dynamic product filtering.",
      image: p5,
      tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      live: "#",
      code: "https://github.com/Alif1796"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      viewport={{ once: false, amount: 0.2 }}
      id='projects'
      className='py-20 bg-gray-800'
    >
      <div className='container mx-auto px-6'>
        <h2 className='text-3xl font-bold text-center mb-4'>
          My <span className='text-sky-400'>Projects</span>
        </h2>
        <p className='text-white text-center max-w-2xl mx-auto mb-16'>
          Projects I am currently working on. Stay tuned!
        </p>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className='bg-[#2a2a2a] rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer relative'
              whileHover={{ scale: 1.05 }}
            >
              <img src={project.image} alt={project.title} className='w-full h-48 object-cover opacity-80' />
              <div className='p-6'>
                <h3 className='text-xl font-semibold mb-2 text-white'>{project.title}</h3>
                <p className='text-gray-300 text-[14px] mb-3'>{project.desc}</p>
                <div className='flex flex-wrap gap-2 mb-3'>
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className='bg-sky-500 text-white text-[12px] px-2 py-1 rounded'>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className='flex gap-4'>
                  {project.live !== "#" ? (
                    <a href={project.live} target="_blank" className='text-sky-500 hover:underline'>
                      Live
                    </a>
                  ) : (
                    <span className='text-gray-400'>Live (Coming Soon)</span>
                  )}
                  {project.code ? (
                    <a href={project.code} target="_blank" className='text-sky-500 hover:underline'>
                      Code
                    </a>
                  ) : (
                    <span className='text-gray-400'>Code (Coming Soon)</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default Projects;

