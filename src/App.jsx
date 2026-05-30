import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './components/layout/Navbar.jsx'

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import MyStory from "./pages/MyStory";
import Contact from "./pages/Contact";

import './App.css'

function App() {
  return (
    <>
    <BrowserRouter>
          <div className="bg-[#0a0a0a] text-white min-h-screen overflow-x-hidden">
        {/* Gradient Blur 1 */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-purple-600 rounded-full blur-[120px] opacity-20"></div>

        {/* Gradient Blur 2 */}
        <div className="absolute top-40 right-0 w-72 h-72 bg-blue-600 rounded-full blur-[120px] opacity-20"></div>

        <Navbar />
         {/* Pages */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/mystory" element={<MyStory />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

      </div>
       </BrowserRouter>
    </>
  )
}
export default App
