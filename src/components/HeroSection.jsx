import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, Image as ImageIcon, CheckCircle2, Shield, Loader2 } from 'lucide-react';

const HeroSection = ({ setIsAnalyzing, isAnalyzing, onAnalysisComplete }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const processFile = async (file) => {
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file (JPG, PNG, WEBP).');
      return;
    }
    
    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB.');
      return;
    }

    setError(null);
    setIsAnalyzing(true);
    
    // Create local preview URL
    const previewUrl = URL.createObjectURL(file);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch('http://localhost:5000/api/detect-image', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const result = await response.json();
      onAnalysisComplete(result, previewUrl);
      
    } catch (err) {
      console.error(err);
      setError('Failed to connect to the server. Please ensure the backend is running.');
      setIsAnalyzing(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    processFile(file);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    processFile(file);
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Animated Blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-pink-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-indigo-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000"></div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-purple-500/30 mb-8">
            <Shield className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-200">AI-Powered Deepfake Detection</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            Detect Deepfake Images <br className="hidden md:block" />
            with <span className="text-gradient">AI Precision</span>
          </h1>
          
          <p className="mt-4 text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            Upload images and let our advanced neural networks identify manipulated, AI-generated, or fake content instantly. Protect your digital authenticity.
          </p>
        </motion.div>

        {/* Upload Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => !isAnalyzing && fileInputRef.current?.click()}
            className={`relative p-8 md:p-12 rounded-3xl glass-card border-2 cursor-pointer transition-all duration-300 ${
              isDragging ? 'border-purple-500 bg-purple-500/10 scale-105' : 'border-white/10 hover:border-purple-500/50'
            } ${isAnalyzing ? 'opacity-70 pointer-events-none' : ''}`}
          >
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileSelect}
              accept="image/jpeg, image/png, image/webp"
              className="hidden" 
            />
            
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-purple-500/20 flex items-center justify-center mb-4 relative">
                {isAnalyzing ? (
                  <Loader2 className="w-10 h-10 text-purple-400 animate-spin relative z-10" />
                ) : (
                  <>
                    <div className="absolute inset-0 rounded-full bg-purple-500/20 animate-ping"></div>
                    <Upload className="w-10 h-10 text-purple-400 relative z-10" />
                  </>
                )}
              </div>
              
              <h3 className="text-2xl font-semibold text-white">
                {isAnalyzing ? 'Analyzing Image...' : 'Drag & drop an image here'}
              </h3>
              <p className="text-slate-400">
                {isAnalyzing ? 'Our AI is scanning for manipulation.' : 'or click to browse from your device'}
              </p>
              
              {error && <p className="text-red-400 text-sm mt-2 font-medium">{error}</p>}
              
              {!isAnalyzing && (
                <button className="mt-6 bg-gradient-glow text-white px-8 py-3 rounded-full font-semibold text-lg flex items-center gap-2">
                  <ImageIcon className="w-5 h-5" />
                  Select Image
                </button>
              )}

              <div className="mt-6 flex items-center gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-green-500" /> JPG, PNG, WEBP</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-green-500" /> Max 10MB</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Floating Avatars */}
        <div className="hidden lg:block absolute top-1/2 left-10 -translate-y-1/2 animate-bounce" style={{ animationDuration: '4s' }}>
          <img src="https://i.pravatar.cc/150?img=1" alt="avatar" className="w-16 h-16 rounded-full border-2 border-purple-500/50 shadow-lg shadow-purple-500/20" />
        </div>
        <div className="hidden lg:block absolute top-1/3 right-20 -translate-y-1/2 animate-bounce" style={{ animationDuration: '5s', animationDelay: '1s' }}>
          <img src="https://i.pravatar.cc/150?img=2" alt="avatar" className="w-12 h-12 rounded-full border-2 border-pink-500/50 shadow-lg shadow-pink-500/20" />
        </div>
        <div className="hidden lg:block absolute bottom-1/4 right-1/4 animate-bounce" style={{ animationDuration: '6s', animationDelay: '0.5s' }}>
          <img src="https://i.pravatar.cc/150?img=3" alt="avatar" className="w-20 h-20 rounded-full border-2 border-indigo-500/50 shadow-lg shadow-indigo-500/20" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
