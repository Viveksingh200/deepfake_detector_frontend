import React from 'react';
import { motion } from 'framer-motion';
import { ScanFace, AlertTriangle, ShieldCheck, Activity } from 'lucide-react';

const DetectionDemo = ({ uploadedImage, detectionResult, isAnalyzing }) => {
  // Use default static data if no image is uploaded
  const demoImage = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800";
  const displayImage = uploadedImage || demoImage;
  
  const defaultResult = {
    prediction: 'Fake',
    confidence_score: 0.92,
    details: {
      facial_inconsistencies: 88,
      lighting_anomalies: 75,
      noise_pattern_match: 94
    }
  };

  const result = detectionResult || defaultResult;
  const isFake = result.prediction.toLowerCase() === 'fake';
  const confPercentage = Math.round((result.confidence_score > 1 ? result.confidence_score : result.confidence_score * 100));

  return (
    <section className="py-20 relative min-h-screen flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Analysis <span className="text-gradient">Results</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            See how our AI models dissect the image to find microscopic inconsistencies invisible to the human eye.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image Preview */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden glass-card p-4 group"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={displayImage}
                alt="Analyzed Image"
                className={`w-full h-auto max-h-[600px] object-contain transition-all duration-500 ${!uploadedImage ? 'grayscale-[20%] group-hover:grayscale-0' : ''}`}
              />
              
              {/* Scanning Overlay Animation when analyzing */}
              {isAnalyzing && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/30 to-transparent h-1/2 w-full animate-[bounce_2s_infinite_ease-in-out]"></div>
                  <div className="absolute inset-0 border-2 border-purple-500/50 rounded-2xl"></div>
                </>
              )}
              
              {/* Detection Markers - Show if Fake */}
              {!isAnalyzing && isFake && (
                <>
                  <div className="absolute top-1/3 left-1/3 w-8 h-8 border border-red-500 rounded-full animate-ping"></div>
                  <div className="absolute top-1/2 right-1/4 w-6 h-6 border border-yellow-500 rounded-full animate-pulse"></div>
                </>
              )}
            </div>
            
            <div className="absolute top-6 left-6 glass px-3 py-1 rounded-full text-xs font-semibold text-white flex items-center gap-1 border border-purple-500/50">
              <ScanFace className="w-4 h-4 text-purple-400" /> 
              {isAnalyzing ? 'Scanning...' : 'Scan Complete'}
            </div>
          </motion.div>

          {/* Right: Analysis Results */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col space-y-6"
          >
            {isAnalyzing ? (
              <div className="glass-card p-12 flex flex-col items-center justify-center text-center h-full min-h-[400px]">
                <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                <h3 className="text-xl font-bold text-white mb-2">Analyzing Image</h3>
                <p className="text-slate-400">Our neural networks are currently scanning for manipulations...</p>
              </div>
            ) : (
              <>
                <div className={`glass-card p-6 border-l-4 ${isFake ? 'border-l-red-500' : 'border-l-green-500'}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        {isFake ? (
                          <><AlertTriangle className="text-red-500" /> Manipulation Detected</>
                        ) : (
                          <><ShieldCheck className="text-green-500" /> Authentic Image</>
                        )}
                      </h3>
                      <p className="text-sm text-slate-400 mt-1">
                        {isFake ? 'AI Manipulation detected in facial features.' : 'No AI generation or manipulation detected.'}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`text-3xl font-extrabold ${isFake ? 'text-red-500' : 'text-green-500'}`}>
                        {confPercentage}%
                      </span>
                      <p className="text-xs text-slate-400 font-medium">Confidence Score</p>
                    </div>
                  </div>

                  {/* Progress Bars */}
                  {result.details && (
                    <div className="space-y-4 mt-6">
                      <div>
                        <div className="flex justify-between text-sm mb-1 text-slate-300">
                          <span>Facial Inconsistencies</span>
                          <span>{result.details.facial_inconsistencies}%</span>
                        </div>
                        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${result.details.facial_inconsistencies}%` }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className={`h-full ${isFake ? 'bg-gradient-to-r from-orange-500 to-red-500' : 'bg-green-500'}`}
                          ></motion.div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1 text-slate-300">
                          <span>Lighting Anomalies</span>
                          <span>{result.details.lighting_anomalies}%</span>
                        </div>
                        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${result.details.lighting_anomalies}%` }}
                            transition={{ duration: 1, delay: 0.4 }}
                            className={`h-full ${isFake ? 'bg-gradient-to-r from-yellow-500 to-orange-500' : 'bg-green-500'}`}
                          ></motion.div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1 text-slate-300">
                          <span>Noise Pattern Match</span>
                          <span>{result.details.noise_pattern_match}%</span>
                        </div>
                        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${result.details.noise_pattern_match}%` }}
                            transition={{ duration: 1, delay: 0.6 }}
                            className={`h-full ${isFake ? 'bg-gradient-to-r from-red-500 to-pink-600' : 'bg-green-500'}`}
                          ></motion.div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-card p-5 flex flex-col items-center text-center justify-center">
                    <ShieldCheck className={`w-8 h-8 mb-2 ${isFake ? 'text-slate-400' : 'text-green-400'}`} />
                    <h4 className="text-sm font-semibold text-slate-300">Integrity Check</h4>
                    <p className={`text-xs mt-1 ${isFake ? 'text-slate-400' : 'text-green-400'}`}>
                      {isFake ? 'Failed' : 'Passed'}
                    </p>
                  </div>
                  <div className="glass-card p-5 flex flex-col items-center text-center justify-center">
                    <Activity className={`w-8 h-8 mb-2 ${isFake ? 'text-red-400' : 'text-slate-400'}`} />
                    <h4 className="text-sm font-semibold text-slate-300">AI Model</h4>
                    <p className={`text-xs mt-1 ${isFake ? 'text-red-400' : 'text-slate-400'}`}>
                      {result.model_used || 'Unknown'}
                    </p>
                  </div>
                </div>
                
                <button className="w-full glass py-4 rounded-xl text-purple-400 font-medium hover:bg-white/10 transition-colors border border-purple-500/30">
                  Download Detailed Report
                </button>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DetectionDemo;
