import React, { useRef, useEffect } from 'react';
import Pricing from '../components/Pricing';
import SearchFilterBar from '../components/SearchFilterBar';
import FeatureGrid from '../components/FeatureGrid';
import HowItWorks from '../components/HowItWorks';
import BenefitsSection from '../components/BenefitsSection';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';
import SearchFilterSection from '../components/SearchFilterBar';

const Home = () => {
  const videoRef = useRef(null);

  // Replace with your actual video path
  const videoSrc = "/videos/showreel.mp4";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Set video to autoplay with sound
    video.play().catch(error => {
      console.log("Autoplay prevented:", error);
    });

    const handleScroll = () => {
      const scrollProgress = window.scrollY / window.innerHeight;
      
      // Update video playback
      video.currentTime = scrollProgress * video.duration;
      
      // Pause when scrolling (progress > 0), play when at top (progress === 0)
      if (scrollProgress > 0) {
        video.pause();
      } else {
        video.play();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div>
      {/* Video Section - Full screen with no text or controls */}
      <section className="relative h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          className="absolute top-0 left-0 w-full h-full object-cover"
          muted={false}  // Sound enabled by default
          loop
          playsInline
          autoPlay
          preload="auto"
        >
          <source src={videoSrc} type="video/mp4" />
          Your browser does not support HTML5 video.
        </video>
      </section>

      {/* Pricing Section */}
      <Pricing />
      <SearchFilterSection/>
      <FeatureGrid/>
      <HowItWorks/>
      <BenefitsSection/>
      <ContactForm/>
      <Footer/>
    </div>
  );
};

export default Home;