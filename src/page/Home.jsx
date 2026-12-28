import React from 'react'
import Hero from '../component/Hero'



import Contact from '../layout/Contact'


import Faq from '../layout/Faq'

import Course from '../layout/Course'
import Faculty from './Faculty'
import About from '../layout/About'
const Home = () => {
  return (
    <div>
        <Hero/>
<About/>

<Course/>
<Faculty/>

       


        
        <Faq/>
    
    
        <Contact/>
    </div>
  )
}

export default Home