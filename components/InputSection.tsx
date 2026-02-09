import React, { useState, useCallback, useRef } from 'react';
import { Upload, FileText, Camera, ArrowRight, Loader2, Sparkles, UploadCloud, Activity } from 'lucide-react';
import { analyzeWasteImage } from '../services/geminiService';
import { AnalysisResult } from '../types';

interface InputSectionProps {
  onAnalysisComplete: (data: AnalysisResult) => void;
  isAnalyzing: boolean;
  setIsAnalyzing: (val: boolean) => void;
}

const InputSection: React.FC<InputSectionProps> = ({ onAnalysisComplete, isAnalyzing, setIsAnalyzing }) => {
  const [description, setDescription] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSelectedImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!description && !selectedImage) return;

    setIsAnalyzing(true);
    try {
      const result = await analyzeWasteImage(selectedImage, description);
      onAnalysisComplete(result);
    } catch (error) {
      console.error("Analysis failed", error);
      alert("Analysis failed. Please try again. Ensure you have a valid API Key.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const loadDemoData = () => {
    setDescription("Approx 5 tons of concrete rubble and cement dust from demolition site B. Currently paying $150/ton for landfill disposal.");
    setSelectedImage("https://picsum.photos/800/600?grayscale&blur=2"); // Placeholder looking somewhat like texture
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
          Turn Waste into <span className="text-emerald-600">Revenue</span>
        </h2>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto">
          Upload logs or photos of your industrial byproducts. Our AI agent identifies circular economy opportunities to optimize costs and sustainability.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="p-1 bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-500"></div>
        
        <div className="p-8 space-y-8">
          {/* Image Upload Area */}
          <div 
            className={`relative border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-all cursor-pointer group
              ${selectedImage ? 'border-emerald-500 bg-emerald-50' : 'border-slate-300 hover:border-emerald-400 hover:bg-slate-50'}`}
            onClick={() => fileInputRef.current?.click()}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*"
              onChange={handleFileChange}
            />
            
            {selectedImage ? (
              <div className="relative w-full h-64 rounded-lg overflow-hidden">
                <img src={selectedImage} alt="Selected waste" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white font-medium flex items-center gap-2">
                    <Camera size={20} /> Change Photo
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-4 py-8">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  <Upload size={32} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-700">Upload Waste Photo</h3>
                  <p className="text-sm text-slate-500 mt-1">Drag & drop or click to browse</p>
                </div>
              </div>
            )}
          </div>

          {/* Text Input */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
              <FileText size={16} /> Production Logs / Quantity Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="E.g., 500kg of steel scraps per week from CNC milling. Currently mixed with general metal waste..."
              className="w-full h-32 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all resize-none text-slate-700 bg-slate-50"
            />
          </div>

          {/* Actions */}
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center pt-4">
             <button
              onClick={loadDemoData}
              className="text-sm text-slate-500 hover:text-emerald-600 underline decoration-dotted underline-offset-4"
            >
              Don't have data? Try Demo Example
            </button>

            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || (!description && !selectedImage)}
              className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform hover:-translate-y-1
                ${isAnalyzing || (!description && !selectedImage)
                  ? 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-900/20'
                }`}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="animate-spin" /> Analyzing...
                </>
              ) : (
                <>
                  <Sparkles size={20} /> Generate Optimization Plan
                </>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
        {[
          { icon: <UploadCloud className="text-blue-500" />, title: "Multimodal Analysis", desc: "Combines visual data with production logs for high accuracy." },
          { icon: <ArrowRight className="text-purple-500" />, title: "3Rs Strategy", desc: "Reduce, Reuse, Recycle breakdown with financial impact analysis." },
          { icon: <Activity className="text-emerald-500" />, title: "Supplier Matching", desc: "Connects waste with partners who view it as a resource." }
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <div className="mb-4 p-3 bg-slate-50 w-fit rounded-lg">{item.icon}</div>
            <h3 className="font-semibold text-slate-800 mb-2">{item.title}</h3>
            <p className="text-sm text-slate-500">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InputSection;