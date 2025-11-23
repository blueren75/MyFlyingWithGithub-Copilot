import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar.jsx';
import Footer from './components/Footer/Footer.jsx';
import Home from './pages/Home/Home.jsx';
import MyAC from './pages/MyAC/MyAC.jsx';
import MilAC from './pages/MilAC/MilAC.jsx';
import Harmon from './pages/Harmon/Harmon.jsx';
import Lightbox from './components/Lightbox/Lightbox.jsx';
import { useLightbox } from './hooks/useLightbox.js';

export default function App(){
  const location = useLocation();
  const lightbox = useLightbox();
  const isHarmon = location.pathname === '/harmon';
  const isMilAC = location.pathname === '/af-ac';
  const isMyAC = location.pathname === '/my-ac';
  const containerClass = isHarmon
    ? 'appContainer harmonWide'
    : isMilAC
      ? 'appContainer milacWide'
      : isMyAC
        ? 'appContainer myacWide'
        : 'appContainer';
  return (
    <div className={containerClass}>
      <Navbar activePath={location.pathname} />
      <Routes>
        <Route path="/" element={<Home open={lightbox.open} />} />
        <Route path="/my-ac" element={<MyAC open={lightbox.open} />} />
        <Route path="/af-ac" element={<MilAC open={lightbox.open} />} />
        <Route path="/harmon" element={<Harmon open={lightbox.open} />} />
      </Routes>
      {lightbox.photo && (
        <Lightbox photo={lightbox.photo} displayName={lightbox.displayName} onClose={lightbox.close} />
      )}
      <Footer />
    </div>
  );
}
