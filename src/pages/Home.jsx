import React from 'react'
import Landing from '../components/Landing'
import FeatureSlider from '../components/FeatureSlider'
import Pricing from '../components/Pricing'
import CTA from '../components/CTA'
import Footer from '../components/Footer'
import {ProductSlider} from '../components/ProductSlider'




function Home() {
  return (
    <div className='min-h-screen  overflow-hidden' style={{background:'linear-gradient(-60deg, white, rgb(22, 1, 35),rgb(27, 1, 8))',color:'white'  
}}>
      <Landing/>
       <ProductSlider/>
      <FeatureSlider/>
      <Pricing/>
      <CTA/>
      <Footer/>
    


    </div>
  )
}

export default Home