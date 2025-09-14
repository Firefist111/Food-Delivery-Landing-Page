import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Process from './components/Process'
import Menu from './components/Menu'
import GetApp from './components/GetApp'
import Testimonial from './components/Testimonial'
import Newsletter from './components/NewsLetter'
import Footer from './components/Footer'
import Signup from './components/Signup'
import Login from './components/Login'

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Process />
            <Menu />
            <GetApp />
            <Testimonial />
            <Newsletter />
            <Footer />
          </>
        } />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  )
}

export default App
