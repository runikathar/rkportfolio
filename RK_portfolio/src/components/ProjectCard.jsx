import React from 'react'

export const ProjectCard = ({title, description, image,tech}) => {
  return (
    <div className='bg-dark-300 rounded-2xl overflow-hidden hover:-translate-y-2
    transition-transform duration-300 cursor-pointer'>
    
      <img src={image} alt={title} className='w-full h-60 object-cover' />
      <div className='p-6 '>
        <h3 className='text-xl font-semibold mb-2'>{title}</h3>
        <p className='text-gray-300 mb-4'>{description}</p>
        <div className='flex flex-wrap gap-2 mt-4'>
          {tech.map((item, index) => (
            <span key={index} className='px-3 py-1 bg-blue-500 text-white text-sm rounded-full'>
              {item}
            </span>
          ))}
        </div>
        <div className='mt-4 flex gap-2'>
              <a href='#' className='flex-1 text-center px-4 py-2 bg-purple 
              rounded-lg font-medium hover:bg-purple-700 transition 
              duration-300'>
                View Demo
              </a>
              <a href='#' className='flex-1 text-center px-4 py-2 border border-purple
              rounded-lg font-medium hover:bg-purple-600 transition 
              duration-300'>
                Code
              </a>

        </div>
      </div>
    </div>
  )
}
