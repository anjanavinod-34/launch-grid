import { FaCamera, FaBatteryFull, FaRobot } from "react-icons/fa";
import React from 'react'
import { Parallax } from "react-scroll-parallax";


function FeatureSlider() {
  return (
    <>
      <div className="my-5  ">

        <h1 className="text-center font-semibold text-5xl">Powerful Features</h1>

        <div className="md:grid grid-cols-3 gap-5 items-center ">


          <div className="p-10 ">


            <div className="shadow flex flex-col px-5 py-10 rounded-3xl items-center justify-center" style={{ background: 'rgba(255,255,255,0.2)',color:'black'    }}>
              {/* camera logo */}
              <Parallax speed={15}><FaCamera className="sticky text-indigo-600 text-6xl  drop-shadow-lg" /></Parallax>
              <h2 className="font-semibold mb-4">48MP Triple Camera</h2>
              <h3 className="font-medium mb-2 text-sm text-center">Capture pro-level photos with Night mode and 4K video recording</h3>
            </div>

          </div>



          <div className="p-10 ">
            <div className="shadow flex flex-col px-5 py-10 rounded-3xl items-center justify-center" style={{ background: 'rgba(255,255,255,0.2)',color:'black' }}>
              {/* battery logo */}
              <Parallax speed={-10}><FaBatteryFull className=" sticky text-green-600 text-8xl  drop-shadow-lg" /></Parallax>
              <h2 className="font-semibold mb-4">5000mAh Battery</h2>
              <h3 className="font-medium mb-2 text-sm text-center">Get uninterrupted usage with fast-charging support</h3>
            </div>

          </div>




          <div className="p-10 ">
            <div className="shadow flex flex-col px-5 py-10 rounded-3xl items-center justify-center" style={{ background: 'rgba(255,255,255,0.2)',color:'black' }}>
              {/* ai logo */}
              <Parallax speed={25}><FaRobot className="sticky text-yellow-600 text-7xl  drop-shadow-lg" /></Parallax>
              <h2 className="font-semibold mb-4">AI Smart Core</h2>
              <h3 className="font-medium mb-2 text-sm text-center">Adaptive performance powered by next-gen AI algorithms.</h3>
            </div>

          </div>








        </div>
      </div>

    </>
  )
}

export default FeatureSlider