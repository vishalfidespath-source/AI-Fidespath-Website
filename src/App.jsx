import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import WhoWeAre from './pages/WhoWeAre'
import Contact from './pages/Contact'
import Industries from './pages/Industries'
import CloudServices from './pages/CloudServices'
import ManagedServices from './pages/ManagedServices'
import ProductEngineering from './pages/ProductEngineering'
import Blog from './pages/Blog'
import TechPOV from './pages/TechPOV'
import Careers from './pages/Careers'
import JobApply from './pages/JobApply'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/who-we-are" element={<WhoWeAre />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/cloud-services" element={<CloudServices />} />
        <Route path="/managed-services" element={<ManagedServices />} />
        <Route path="/product-engineering" element={<ProductEngineering />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/tech-pov" element={<TechPOV />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/apply/:id" element={<JobApply />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
