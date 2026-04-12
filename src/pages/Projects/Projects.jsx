import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import Cursor from '../../components/Cursor/Cursor';
import WorkSection from '../../components/Work/WorkSection';

const Projects = () => {
  return (
    <div className="projects-page">
      <Cursor />
      <Navbar />
      <div style={{ paddingTop: '100px' }}>
        <WorkSection />
      </div>
      <Footer />
    </div>
  );
};

export default Projects;
