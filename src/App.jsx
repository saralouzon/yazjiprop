import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Legacy from './components/Legacy';
import AssetManagement from './components/AssetManagement';
import OffPlanBrokerage from './components/OffPlanBrokerage';
import ListPropertyForm from './components/ListPropertyForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWidgets from './components/FloatingWidgets';

export default function App() {
  return (
    <div className="min-h-screen bg-[#070F1E] text-white selection:bg-[#D4AF37] selection:text-[#0A192F]">
      <Navbar />
      <main>
        <Hero />
        <Legacy />
        <AssetManagement />
        <OffPlanBrokerage />
        <ListPropertyForm />
        <Contact />
      </main>
      <Footer />
      <FloatingWidgets />
    </div>
  );
}
