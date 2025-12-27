import React, { useState } from 'react';

const SmartAdvisor = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedImage(URL.createObjectURL(e.target.files[0]));
      setResult(null);
    }
  };

  const runAnalysis = () => {
    setAnalyzing(true);
    // Simulate AI Processing delay
    setTimeout(() => {
      setAnalyzing(false);
      setResult({
        health: "92%",
        diagnosis: "Healthy Leaf",
        advice: "The leaf shows optimal chlorophyll levels. No pests detected. Continue current irrigation schedule.",
        status: "Good"
      });
    }, 3000);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border dark:border-gray-700 h-full">
      <h2 className="text-xl font-bold mb-4 dark:text-white flex items-center gap-2">
        <span>🤖</span> Smart Crop Advisor
      </h2>
      
      {!selectedImage ? (
        <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl p-8 text-center">
          <input type="file" id="ai-upload" hidden onChange={handleImageChange} accept="image/*" />
          <label htmlFor="ai-upload" className="cursor-pointer">
            <div className="text-4xl mb-2">📸</div>
            <p className="text-sm text-gray-500 font-medium">Upload leaf or crop photo</p>
            <p className="text-[10px] text-gray-400 mt-1 uppercase">AI Disease Detection</p>
          </label>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="relative h-48 rounded-2xl overflow-hidden border dark:border-gray-700">
            <img src={selectedImage} alt="Preview" className="w-full h-full object-cover" />
            {analyzing && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-full h-1 bg-green-500 absolute top-0 animate-scan"></div>
                <span className="text-white font-bold text-sm animate-pulse">AI ANALYZING...</span>
              </div>
            )}
          </div>

          {!result && !analyzing && (
            <button 
              onClick={runAnalysis}
              className="w-full bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 transition-all"
            >
              Start AI Diagnosis
            </button>
          )}

          {result && (
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl border border-green-100 dark:border-green-800">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-black text-green-600 uppercase">Health Score: {result.health}</span>
                <span className="px-2 py-0.5 bg-green-600 text-white text-[10px] rounded-full font-bold uppercase">{result.status}</span>
              </div>
              <p className="text-sm font-bold dark:text-white mb-1">{result.diagnosis}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">{result.advice}</p>
              <button onClick={() => setSelectedImage(null)} className="mt-4 text-[10px] font-bold text-gray-400 hover:text-red-500 uppercase">Clear & Retake</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SmartAdvisor;