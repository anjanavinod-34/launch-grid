  import React from "react";
  import useEmblaCarousel from "embla-carousel-react";
  import Autoplay from "embla-carousel-autoplay";
import { div } from "framer-motion/client";

  export function ProductSlider() {
    const [emblaRef] = useEmblaCarousel(
      { loop: true },
      [Autoplay({ delay: 2000 })]
    );

    return (

  
          
    <div className="my-5">

      <h1 className="text-center text-6xl font-extrabold hover:text-yellow-500">NovaX  Showcase</h1>
        {/* // embla caurosel */}
        <div className="embla" ref={emblaRef}>
  
         
  
          <div className="embla__container px-60 gap-x-20">
  
            {/* SLIDE 1 */}
            <div className="embla__slide   flex items-center justify-center" style={{width:'200px',height:'600px'}}>
              <img
                src="/slide1.png"
                className="w-100 h-100 object-cover"
                alt="Phone 1"
              />
            </div>
  
            {/* SLIDE 2 */}
            <div className="embla__slide  flex items-center justify-center "  style={{width:'200px',height:'600px'}}>
              <img
                src="/slide2.jpg"
                className="w-auto h-100 object-cover"
                alt="Phone 2"
              />
            </div>
  
            {/* SLIDE 3 */}
            <div className="embla__slide  flex items-center justify-center " style={{width:'200px',height:'600px'}}>
              <img
                src="/slide3.1.png"
                className="w-auto h-auto object-cover"
                alt="Phone 3"
              />
            </div>
  
          </div>
        </div>
    </div>
    );
  }
