import React, { useEffect } from 'react'
import LocomotiveScroll from 'locomotive-scroll'
import 'locomotive-scroll/dist/locomotive-scroll.css'
import {Routes,Route, Outlet} from 'react-router-dom'
import Navbar from './components/Navbar'
import Herosection from './components/Herosection'
import Showcase from './components/Showcase'
import OurWork from './components/OurWork'
import Projects from './components/Projects'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Test from './components/Test'
import Quote from './components/Quote'
import Aboutus  from './components/Aboutus'
import Approach from './components/Approach'
import Nav from './components/Nav'
import Foot from './components/Footer'
import MyApp from './MyApp'





const Home=()=>{
  <>
  </>
}

function App() {
  useEffect(()=>{
    const scroll = new LocomotiveScroll({
      smooth:true
    })
    return()=> scroll.destroy
  })

  return (
    <div>
      
      <Navbar/>
      <Herosection/>
      <Showcase/>
      <OurWork/>
      <Projects/>
      <Services/>
      <Testimonials/>
      
      <Test/>
      <Quote/>
      <Aboutus/>
      <Approach/>
      
      <Nav/>
    
      <Foot/>
      <MyApp/>
      
      
    
    
    </div>
  )
}

export default App
