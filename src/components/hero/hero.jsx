import React from 'react'

const Hero = () => {
  return (
    <div className="text-lg text-blue-950 italic bg-sky-300 h-100 p-22">
      <p>Welcome to the React Learning Platform! This page will give you an introduction to 80% of the React concepts that you will use on a daily basis.</p>
      


      <div class="bg-green-500 text-white mx-auto p-4 ">
        This is centered using the mx-auto class.
    </div>
    <div class="bg-blue-500 text-white mx-auto p-4 mt-4 ">
        Another centered section with a different background color.
    </div>
     <h2 class="text-center text-green-500">GeeksforGeeks</h2>
       <br />
    <div class="bg-green-500 text-white mx-auto px-20">
        This container has horizontal padding of 5rem (80px) on both sides.
    </div>

      
    </div>
    
  )
}

export default Hero
