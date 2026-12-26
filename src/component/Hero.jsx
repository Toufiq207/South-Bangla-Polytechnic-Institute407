import React from "react";
import Container from "./Container";
import Heading from "./Heading";
import banner from "../assets/banner/bannerone.jpeg";

const Hero = () => {
  return (
    <section
      id="home"
      style={{ backgroundImage: `url(${banner})` }}
      className="w-full min-h-[600px] bg-cover bg-center bg-no-repeat"
    >
      <div className="w-full min-h-[600px] bg-black/50 flex items-center">

        <Container className="py-20">

          <Heading
            text="Southbangla Polytechnic Institute"
            className="text-center text-white"
          />

          <p className="text-center text-white text-xl font-normal font-pop mt-5">
            Empowering students with practical skills and knowledge for a brighter future.
          </p>

        </Container>

      </div>
    </section>
  );
};

export default Hero;