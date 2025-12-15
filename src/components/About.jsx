import React from 'react'
import { motion } from 'framer-motion'
import p4 from "../assets/images/p4.png"
import { FaCode, FaLaptopCode, FaServer, FaDatabase } from "react-icons/fa";



function About() {
    
const aboutInfo = [
{
  icon: FaCode,
  title: "My Frontend Journey",
  desc: "I started my development journey by exploring how user interfaces are built. Working with React helped me understand component-based architecture and how to create clean, responsive, and engaging user experiences."
},
{
  icon: FaServer,
  title: "Exploring the Backend",
  desc: "As I grew as a developer, I became curious about how things work behind the scenes. Learning Node.js and Express allowed me to build APIs and understand server-side logic in real-world applications."
},
{
  icon: FaDatabase,
  title: "Working with Data",
  desc: "Understanding data storage and management was a key part of my journey. Using MongoDB, I learned how to design databases and manage data efficiently for scalable applications."
},
{
  icon: FaLaptopCode,
  title: "Becoming a MERN Developer",
  desc: "By combining frontend, backend, and database knowledge, I evolved into a MERN stack developer capable of building complete end-to-end applications with a strong focus on functionality and user experience."
}


];
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            viewport={{ once: true }}
            id='/about'
            className='py-20 bg-[#1a1a1a]'
        >
            <div className='container mx-0 px-6'>
                {/* heading */}
                <h2 className='text-3xl font-bold text-center mb-4'>About <span className='text-sky-500'>Me</span></h2>
                <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16 '>Learn more about my skills and experience</p>

                {/* image + my jurney */}
                <div className='flex flex-col md:flex-row items-center gap-12'>
                    {/* image */}
                    <div className='md:w-1/2 rounded-2xl overflow-hidden'>
                        <motion.img
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, ease: 'easeOut' }}
                            viewport={{ once: false, amount: 0.2 }}
                            className='w-full h-full object-cover'
                            src={p4} alt="" />
                    </div>
                    {/* contant */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                        viewport={{ once: false, amount: 0.2 }}
                        className='md:w-1/2'
                    >
                        <div className='rounded-2xl p-8'>
                            <h3 className='text-2xl font-semibold mb-6'>My Journey</h3>
                            <p className='text-gray-300 mb-6'>
                                My journey as a MERN Stack Developer began with a deep curiosity about how modern web applications work. I started by learning the fundamentals of HTML, CSS, and JavaScript, and gradually moved into building dynamic user interfaces with React. Over time, I developed a strong interest in creating responsive, user-friendly, and performance-optimized web applications.
                            </p>
                            <p className='text-gray-300 mb-12'>
                                As I continued learning, I expanded my skills to the backend by working with Node.js, Express, and MongoDB, allowing me to build full-stack applications from scratch. I enjoy solving real-world problems through clean code and scalable solutions. My goal is to continuously grow as a developer, explore new technologies, and build impactful digital products that provide real value to users.
                            </p>
                            {/* cards */}
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                                {
                                    aboutInfo.map((data, index) => (
                                        <div key={index} className='bg-[#2a2a2a] rounded-2xl p-6 transition-transform duration-300 hover:-translate-2 cursor-pointer'>
                                            <div className='text-sky-500 text-4xl mb-4'>
                                                <data.icon/>
                                                <h3 className='text-xl font-semibold mb-4 text-white mt-2'>{data.title}</h3>
                                                <p className='text-[14px] text-gray-300'>{data.desc}</p>
                                            </div>

                                        </div>
                                    ))
                                }
                            </div>

                        </div>

                    </motion.div>

                </div>

            </div>
        </motion.div>
    )
}

export default About
