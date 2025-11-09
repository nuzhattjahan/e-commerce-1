import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React from 'react';
import Home from "./home";
import Contact from "./Contact";
import About from './About';
import SignUp from "./SignUp";
import Navbar from "./components/Navbar"

const App = () => {
  return (
    <>
    
      <Router>
        <Navbar/>
        <Routes>
          <Route path='/' element ={<Home/>}/>
          <Route path='/contact' element ={<Contact/>}/>
          <Route path='/about' element ={<About/>}/>
          <Route path='/signup' element ={<SignUp/>}/>
        </Routes>
      </Router>
    </>
  )
}

export default App