
import React from "react";

import Hero from "../component/Hero";
import Contact from "../layout/Contact";
import Faq from "../layout/Faq";
import Faculty from "./Faculty";
import About from "../layout/About";

const Home = () => {
  return (
    <div>
      <Hero />
      <About />
      <Faculty />
      <Faq />
      <Contact />
    </div>
  );
};

export default Home;
