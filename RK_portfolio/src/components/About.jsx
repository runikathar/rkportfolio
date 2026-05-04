import React from 'react';
import { motion } from 'framer-motion';
import { assets } from '../assets/assets';


const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      viewport={{ once: true }}
      id='about'
        className='py-20 bg-dark-200'
    >
        <div className='container mx-0 px-6'>
          {/* Heading */}
          <h2 className='text-3xl font-bold text-center text-white mb-4'>About
            <span className='text-purple'> Me </span>
          </h2>
          <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
            Get to know more about my background and passion.
          </p>
          {/* image + my journey */}
          <div className='flex flex-col md:flex-row items-center gap-12'>
            {/* image */}
            <div className='md:w-1/2 rounded-2xl overflow-hidden'>
            <motion.img
              initial={{ opacity: 0, y:50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: 'easeInOut' }}
              viewport={{ once: false, amount: 0.2}}
              className='w-full h-full object-cover'

             src={assets.profile} alt="Profile" />

            </div>
            {/* text content */}
                <motion.div 
                  className='md:w-1/2'
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                  viewport={{ once: false, amount: 0.2}}>
                      <div className='rounded-2xl p-8'>
                        <h3 className='text-2xl font-semibold text-white mb-6'>My Journey</h3>
                        <p className='text-gray-300 mb-12'>
                          Hello! My name is Runi Kathar . 
                          My background in Computer Application and I am a passionate and enthusiastic web developer recently starting my career in the digital world.
                          the Software Developer position at Web Bocket Software Private Limited. I have completed my MCA and have skills in JavaScript, React, Node.js, and database management.  
                          I also completed an internship at Web Bocket Software Private Limited, where I worked on real projects using React and Node.js,
                          integrated REST APIs, and improved database performance. This gave me good practical experience in building software solutions.  
                          I would be happy to contribute my skills and learn further with your team. Please find my resume attached for your review.  
                          Thank you for your time and consideration
                        </p>
                        {/* cards  */}
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                              {
                                AboutInfo.map((data,index) => (
                                      <div key={index} className='bg-dark-300 rounded-2xl p-6 
                                      transition-transform duration-300 hover:-translate-y-2
                                      cursor-pointer'>
                                        <div className=' text-purple text-4xl mb-4'>
                                          <data.icon />

                                        </div>
                                        <h3 className='text-xl font-semibold mb-3'>{data.title}</h3>
                                        <p className='text-gray-400'>{data.description}</p>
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
