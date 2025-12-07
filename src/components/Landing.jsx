
import React from 'react'
import { Parallax } from "react-scroll-parallax";


function Landing() {
  return (
    <>
      <div className='md:grid grid-cols-2 items-center relative '>
        
        {/* product description */}
        <div className=" w-full ">
          <div className="flex flex-col px-20 py-40   my-5 ">
            <h1 className='text-6xl twxt-white font-extrabold '>
              Meet the NovaX- Next Gen Smart Device
            </h1>

            <h3 className='text-white  text-xl  font-semibold my-6'>
              Ultra slim design, pro level camera, and intelligent AI features.</h3>



            <div className="my-10">
              <div className="flex gap-x-5">
                <button className='bg-white font-bold rounded text-blue-900 px-3 py-2 hover:bg-blue-900 hover:text-white'>Pre-Order</button>
                <button className='bg-white font-bold rounded text-blue-900 px-3 py-2  hover:text-black hover:border-white-100 hover:bg-blue-900  '>Explore</button>

              </div>
            </div>




          </div>

        </div>




        {/* image -parallax needed to be applied */}
        <div className="p-5  parallax  " style={{width:'800px',height:'1000px'}}>
          <Parallax speed={-20} >
            <img width={'500px'}  height={'300px'} src={'/floating .png'} alt="" />

          </Parallax></div>
      </div>
    </>
  )
}

export default Landing

