import React, { useState, useRef } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import DetectionDemo from '../components/DetectionDemo';
import HowItWorks from '../components/HowItWorks';
import Features from '../components/Features';
import DashboardPreview from '../components/DashboardPreview';
// import Pricing from '../components/Pricing';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [detectionResult, setDetectionResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const demoRef = useRef(null);

  const handleAnalysisComplete = (result, imagePreviewUrl) => {
    setUploadedImage(imagePreviewUrl);
    setDetectionResult(result);
    setIsAnalyzing(false);
    
    // Scroll to demo section
    if (demoRef.current) {
      demoRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection 
          setIsAnalyzing={setIsAnalyzing} 
          isAnalyzing={isAnalyzing} 
          onAnalysisComplete={handleAnalysisComplete} 
        />
        <div ref={demoRef}>
          <DetectionDemo 
            uploadedImage={uploadedImage} 
            detectionResult={detectionResult} 
            isAnalyzing={isAnalyzing} 
          />
        </div>
        <HowItWorks />
        <Features />
        <DashboardPreview />
        {/* <Pricing /> */}
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
