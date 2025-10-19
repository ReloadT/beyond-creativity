import React from 'react';
import Layout from './layout';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Services from './components/Services/Services';
import VideoGallery from './components/VideoGallery/VideoGallery';
import Testimonials from './components/Testimonials/Testimonials';

const HomePage: React.FC = () => {
  return (
    <Layout>
      <div className="home-page">
        <Hero />
        <About />
        <Services />
        <VideoGallery />
        <Testimonials />
  
      </div>
    </Layout>
  );
};

export default HomePage;
