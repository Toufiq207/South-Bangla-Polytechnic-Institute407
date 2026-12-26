
import React from "react";
import Container from "./Container";


import Heading from "./Heading"
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import banner from "../assets/banner/bannerone.jpeg";

const Hero = () => {
  return (
    <section id="home"
    style={{ backgroundImage: `url(${banner})` }}
      className="bg-cover bg-center bg-no-repeat"
    >
      <div className="w-full bg-[#00000080]">

        <Container className="py-40">

       
       


          
        


      
      

          
           <Heading text="Southbangla Polytechnic Institute " className="text-center text-white"/>

          
<p className="text-center text-white text-xl font-normal font-pop">
            Empowering students with practical skills and knowledge for a brighter future.
          </p>
    
          

          
          

          

        


       

      </Container>
      </div>
    </section>
  );
};

export default Hero;

