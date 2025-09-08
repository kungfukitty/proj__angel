import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Blog from './pages/Blog.jsx'
import Community from './pages/Community.jsx'
import Newsletter from './pages/Newsletter.jsx'
import Contact from './pages/Contact.jsx'
import Partnerships from './pages/Partnerships.jsx'
import Post from './pages/Post.jsx'
import Privacy from './pages/Privacy.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-richblack text-white">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Post />} />
          <Route path="/community" element={<Community />} />
          <Route path="/newsletter" element={<Newsletter />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/partnerships" element={<Partnerships />} />
          <Route path="/privacy" element={<Privacy />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}