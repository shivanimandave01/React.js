import React from 'react'
import ReactDOM from 'react-dom/client'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ScrollToTop from "./ScrollToTop";

import Nav from './Nav.jsx'
import Hero from './homebody.jsx'
import Footer from './footer.jsx'
import About from './about.jsx'
import HoneyInfo from './vedanyaHoney.jsx'
import Product from './product.jsx'
import Contacts from './contact.jsx'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>

    <BrowserRouter>
      <ScrollToTop />
      <Nav />
      
      <Routes>

        <Route path="/" element={<Hero />} />

        <Route path="/about" element={<About />} />

        <Route path="/vedanyaHoney" element={<HoneyInfo />} />

        <Route path="/product" element = {<Product/>} />

        <Route path="/contact" element={<Contacts/>}/>


      </Routes>

      <Footer />

    </BrowserRouter>

  </React.StrictMode>
)