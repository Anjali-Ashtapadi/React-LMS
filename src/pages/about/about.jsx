import React from 'react'
import Image from '../../assets/image.jpg'
const About = () => {
  return (
    <div className='max-w-5xl mx-auto px-6 py-10'>
      {/* <div className='grid grid-cols-1 md:grid-cols-2 gap-10 items-center'> */}
        <div>
          <h2 className='font-bold text-blue-900 text-3xl mb-6'>About Us</h2>
          <p className='italic text-lg tracking-wider leading-relaxed text-grey-700'>React Learning Platform is a beginner-friendly space designed to help anyone start and grow their journey in React development. Our platform provides free study materials, easy-to-understand lessons, and practical examples that make learning simple and enjoyable. <strong className='text-blue-900'>We also offer a wide range of practice questions and exercises to help learners strengthen their understanding through hands-on experience.</strong>  Whether you are a complete beginner exploring web development for the first time or a developer looking to sharpen your React skills, this platform supports learners at every level with clear guidance and structured resources.</p>
        </div>
        {/* <div className='flex justify-center'>
          <img src={Image} alt="React Learn" className='w-full' />

        </div> */}
      </div>
    // </div>
  )
}

export default About
