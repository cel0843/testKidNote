import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Notice from './pages/Notice';
import Album from './pages/Album';
import Community from './pages/Community';
import DailyNote from './pages/DailyNote';
import Menu from './pages/Menu';
import Schedule from './pages/Schedule';

function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/notice" element={<Notice />} />
          <Route path="/album" element={<Album />} />
          <Route path="/community" element={<Community />} />
          <Route path="/dailynote" element={<DailyNote />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/schedule" element={<Schedule />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
