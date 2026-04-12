import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Hero from '../../components/Hero/Hero';
import StatsStrip from '../../components/Stats/StatsStrip';
import Ticker from '../../components/Ticker/Ticker';
import WorkSection from '../../components/Work/WorkSection';
import Results from '../../components/Results/Results';
import Brands from '../../components/Brands/Brands';
import Contact from '../../components/Contact/Contact';
import Footer from '../../components/Footer/Footer';
import Cursor from '../../components/Cursor/Cursor';

const Home = () => {
  return (
    <div className="home-page">
      <Cursor />
      <Navbar />
      <Hero />
      <StatsStrip />
      <Ticker />
      <WorkSection />
      <Results />
      <Brands />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;
