import { div, nav } from 'framer-motion/client'
import React, { useState } from 'react'
import { FaBars, FaXmark } from "react-icons/fa6";
import { Link, NavLink } from 'react-router'

function Navber() {
    const [showMenu, setShowMenu] = useState(false)
    return (
        <nav className='fixed w-full z-50  bg-black backdrop-blur-sm py-4 px-8 shadow-lg'>
            <div className='  container mx-auto flex justify-between items-center'>
                <dir>
                    <Link to={"/"}>
                    <a href="#" className='text-3xl font-bold text-white'>
                        Alif
                        <span className='text-sky-500'>Khan</span>
                        <div className='w-4 h-4 bg-sky-600 rounded-full'></div>
                    </a>
                    </Link>
                </dir>
                <div className="hidden md:flex space-x-10">
                    <NavLink to="/" className="relative group text-white/80 hover:text-sky-500">
                        Home
                        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-sky-500 transition-all group-hover:w-full"></span>
                    </NavLink>
                    <NavLink to="/about" className="relative group text-white/80 hover:text-sky-500">
                        About
                        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-sky-500 transition-all group-hover:w-full"></span>
                    </NavLink>
                    <NavLink to="/skills" className="relative group text-white/80 hover:text-sky-500">
                        Skills
                        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-sky-500 transition-all group-hover:w-full"></span>
                    </NavLink>
                    <NavLink to="/projects" className="relative group text-white/80 hover:text-sky-500">
                        Projects
                        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-sky-500 transition-all group-hover:w-full"></span>
                    </NavLink>
                    <NavLink to="/experience" className="relative group text-white/80 hover:text-sky-500">
                        Experience
                        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-sky-500 transition-all group-hover:w-full"></span>
                    </NavLink>
                    <NavLink to="/contact" className="relative group text-white/80 hover:text-sky-500">
                        Contact
                        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-sky-500 transition-all group-hover:w-full"></span>
                    </NavLink>
                </div>

                {/* mobile button */}
                <div
                    className='md:hidden text-white cursor-pointer'
                    onClick={() => setShowMenu(prev => !prev)}
                >
                    {showMenu ? <FaXmark className='text-2xl' /> : <FaBars className='text-2xl' />}
                </div>





            </div>

            {/* mobile menu */}

            {
                showMenu && (
                    <div className='md:hidden mt-4 bg-black h-screen rounded-lg p-4 flex flex-col space-y-4 text-center justify-center'>
                        <NavLink onClick={() => setShowMenu(prev => !prev)} to="/" className="relative group text-white/80 hover:text-sky-500">
                            Home
                            
                        </NavLink>
                        <NavLink onClick={() => setShowMenu(prev => !prev)} to="/about" className="relative group text-white/80 hover:text-sky-500">
                            About
                            
                        </NavLink>
                        <NavLink onClick={() => setShowMenu(prev => !prev)} to="/skills" className="relative group text-white/80 hover:text-sky-500">
                            Skills
                           
                        </NavLink>
                        <NavLink onClick={() => setShowMenu(prev => !prev)} to="/projects" className="relative group text-white/80 hover:text-sky-500">
                            Projects
                           
                        </NavLink>
                        <NavLink onClick={() => setShowMenu(prev => !prev)} to="/experience" className="relative group text-white/80 hover:text-sky-500">
                            Experience
                            
                        </NavLink>
                        <NavLink onClick={() => setShowMenu(prev => !prev)} to="/contact" className="relative group text-white/80 hover:text-sky-500">
                            Contact
                           
                        </NavLink>
                    </div>
                )
            }


        </nav>
    )
}

export default Navber