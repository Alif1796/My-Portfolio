import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaFacebook, FaInstagram } from 'react-icons/fa';

function Contact() {
  const contacts = [
    {
      title: "GitHub",
      icon: <FaGithub />,
      link: "https://github.com/Alif1796",
      desc: "Check out my code repositories"
    },
    {
      title: "LinkedIn",
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com/in/alif-khan-sheam-579aa7388",
      desc: "Connect with me professionally"
    },
    {
      title: "Facebook",
      icon: <FaFacebook />,
      link: "https://facebook.com/yourprofile",
      desc: "Connect with me on Facebook"
    },
    {
      title: "Instagram",
      icon: <FaInstagram />,
      link: "https://instagram.com/yourprofile",
      desc: "Follow me on Instagram"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      viewport={{ once: false, amount: 0.2 }}
      id="contact"
      className="py-20 bg-purple-900"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4">
          Get in <span className="text-sky-500">Touch</span>
        </h2>
        <p className="text-white text-center max-w-2xl mx-auto mb-16">
          You can reach out to me via social platforms or directly using my contacts below.
        </p>

        {/* Social Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
          {contacts.map((contact, index) => (
            <motion.a
              key={index}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-black rounded-2xl p-6 flex flex-col items-center text-center transition-transform duration-300 cursor-pointer"
            >
              <div className="text-blue-500 text-4xl mb-4">
                {contact.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">{contact.title}</h3>
              <p className="text-gray-200 text-sm">{contact.desc}</p>
            </motion.a>
          ))}
        </div>

        {/* Direct Contacts */}
        <div className="max-w-2xl mx-auto text-white text-center space-y-2 text-sm">
          <p>Email: <span className="text-sky-400">alifkhan1796@gmail.com</span></p>
          <p>Contact: <span className="text-sky-400">01576598670</span></p>
          <p>WhatsApp: <span className="text-sky-400">01576598670</span></p>
          <p>Telegram: <span className="text-sky-400">01796953788</span></p>
        </div>
      </div>
    </motion.div>
  );
}

export default Contact;
