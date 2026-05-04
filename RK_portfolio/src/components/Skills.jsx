import React from 'react'
import { motion } from 'framer-motion'

const Skills = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y:50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeInOut' }}
      viewport={{ once: false, amount: 0.2}}
      
      id='skills'
      className='py-20 bg-dark-100'
    >
      <div className='container mx-auto px-6'>
        <h2 className='text-3xl font-bold text-center mb-4'>My
             <span className='text-purple'>Skills</span>
             </h2>
             <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
                I am passionate about creating efficient and user-friendly web applications, and 
                I am always eager to learn new technologies and improve my skills.
             </p>
             <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8
             mx-auto max-w-4xl'>
                {
                    skills.map((skill, index) => (
                        <div key={index} className='bg-dark-300 rounded-2xl p-6
                        hover:-translate-y-2 transition duration-300 cursor-pointer'>
                                <div className='flex items-center mb-4'>
                                    <skill.icon className='text-4xl text-purple mb-4' />
                                    <h3 className='text-xl font-semibold mb-2'>{skill.title}</h3>
                            
                                </div>
                                <p className='text-gray-400 mb-4'>{skill.description}</p>
                                <div className='flex flex-wrap gap-2'>
                                    {
                                        skill.tags.map((tech) => (
                                                <span key={tech} className='inline-block bg-purple text-white text-sm py-1 px-3 rounded-full mr-2 mb-2'>
                                                    {tech}
                                                </span>
                                        ))
                                    }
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
