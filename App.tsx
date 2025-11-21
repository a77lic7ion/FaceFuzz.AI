
import React, { useState, useRef, useEffect } from 'react';
import { 
  Camera, Upload, Sparkles, Scissors, 
  Wand2, Info, Download, ChevronLeft, 
  Undo2, Eye, EyeOff, RefreshCcw,
  Leaf, ImagePlus
} from 'lucide-react';
import { Button, Card, TabButton, BeardStyleIcon } from './components/UiComponents';
import CameraCapture from './components/CameraCapture';
import { BEARD_PRESETS, HAIR_COLORS, DENSITIES } from './constants';
import { editImageWithBeard, analyzeFace } from './services/geminiService';
import { Preset, AppMode, BeardColor, BeardDensity } from './types';

const App: React.FC = () => {
  // App Mode State
  const [mode, setMode] = useState<AppMode>(AppMode.Upload);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  
  // Editor State
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [isComparing, setIsComparing] = useState(false);
  
  // Customization State
  const [activeTab, setActiveTab] = useState<'presets' | 'custom' | 'analyze'>('presets');
  const [selectedColor, setSelectedColor] = useState<BeardColor>(HAIR_COLORS[0]);
  const [selectedDensity, setSelectedDensity] = useState<BeardDensity>(DENSITIES[1]); // Default Natural
  const [customPrompt, setCustomPrompt] = useState('');
  const [referenceImage, setReferenceImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const refImageInputRef = useRef<HTMLInputElement>(null);

  // Derived state for current image
  const currentImage = historyIndex >= 0 ? history[historyIndex] : null;

  // --- HELPERS ---

  const addToHistory = (img: string) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(img);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setAnalysisResult(null);
    } else if (historyIndex === 0) {
      // Don't allow undoing the original image completely, effectively reset
    }
  };

  const handleReset = () => {
      if(originalImage) {
          addToHistory(originalImage);
          setAnalysisResult(null);
      }
  };

  // Handle File Upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const res = reader.result as string;
        setOriginalImage(res);
        setHistory([res]);
        setHistoryIndex(0);
        setMode(AppMode.Editor);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle Reference Image Upload
  const handleRefImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setReferenceImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle Camera Capture
  const handleCameraCapture = (imgData: string) => {
    setOriginalImage(imgData);
    setHistory([imgData]);
    setHistoryIndex(0);
    setMode(AppMode.Editor);
    setIsCameraOpen(false);
  };

  // Apply Preset Beard
  const applyPreset = async (preset: Preset) => {
    if (!currentImage) return;
    setLoading(true);
    setLoadingMessage(`Applying ${selectedDensity.label} ${selectedColor.label} ${preset.label}...`);
    
    // Construct prompt with customization
    const colorInstruction = selectedColor.id === 'match' 
        ? 'match the facial hair color to the subject\'s natural hair' 
        : `make the facial hair color ${selectedColor.value}`;
    
    const densityInstruction = `ensure the density is ${selectedDensity.value}`;
    
    const fullPrompt = `${preset.prompt} ${colorInstruction}. ${densityInstruction}. Blend seamlessly with the skin.`;

    try {
      const result = await editImageWithBeard(currentImage, fullPrompt);
      addToHistory(result);
      setAnalysisResult(null);
    } catch (e) {
      alert("Failed to apply style. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Apply Custom Edit
  const applyCustomEdit = async () => {
    if (!currentImage) return;
    if (!customPrompt.trim() && !referenceImage) return;

    setLoading(true);
    setLoadingMessage("Processing your custom style...");
    try {
      const result = await editImageWithBeard(currentImage, customPrompt, referenceImage || undefined);
      addToHistory(result);
      setAnalysisResult(null);
    } catch (e) {
      alert("Edit failed.");
    } finally {
      setLoading(false);
    }
  };

  // Analyze Face
  const handleAnalyze = async () => {
    if (!originalImage) return;
    setLoading(true);
    setLoadingMessage("Analyzing facial features...");
    try {
      const result = await analyzeFace(originalImage);
      setAnalysisResult(result);
    } catch (e) {
      alert("Analysis failed.");
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = (dataUrl: string, filename: string) => {
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = filename;
    link.click();
  };

  // --- RENDERERS ---

  const renderUploadScreen = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center space-y-8 max-w-md mx-auto bg-[#0f120f]">
      <div className="space-y-4 animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-[#222622] border border-[#3a453a] rounded-3xl flex items-center justify-center mx-auto shadow-xl shadow-[#608055]/10 rotate-3 transition-transform hover:rotate-6">
          <Leaf className="w-12 h-12 text-[#608055]" />
        </div>
        <div>
          <h1 className="text-5xl font-bold text-[#e2e8db] tracking-tight mb-2 font-serif">
            FuzzFace.AI
          </h1>
          <p className="text-[#8da38a] text-lg font-light">
            Organic Grooming Intelligence
          </p>
        </div>
      </div>

      <div className="w-full space-y-4 bg-[#1a1d1a]/50 p-6 rounded-3xl border border-[#3a453a] backdrop-blur-sm">
        <Button onClick={() => setIsCameraOpen(true)} className="w-full py-4 text-lg shadow-lg shadow-[#608055]/20">
          <Camera className="w-6 h-6" /> Take Selfie
        </Button>
        <Button variant="secondary" onClick={() => fileInputRef.current?.click()} className="w-full py-4 text-lg bg-[#222622] hover:bg-[#2c332c]">
          <Upload className="w-6 h-6" /> Upload Photo
        </Button>
        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
      </div>
      
      <p className="text-[#4a554a] text-xs">Powered by Gemini Nano & Pro</p>
      {isCameraOpen && <CameraCapture onCapture={handleCameraCapture} onClose={() => setIsCameraOpen(false)} />}
    </div>
  );

  const renderEditor = () => (
    <div className="min-h-screen flex flex-col bg-[#0f120f]">
      {/* Header */}
      <header className="p-3 flex items-center justify-between bg-[#1a1d1a]/90 backdrop-blur sticky top-0 z-20 border-b border-[#3a453a] shadow-sm">
        <div className="flex items-center gap-2">
          <button onClick={() => { setMode(AppMode.Upload); setAnalysisResult(null); setHistory([]); }} className="p-2 hover:bg-[#2c332c] rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6 text-[#608055]" />
          </button>
          <span className="font-serif font-bold text-xl text-[#e2e8db]">FuzzFace.AI</span>
        </div>
        
        <div className="flex items-center gap-2">
            <button 
                onClick={handleUndo} 
                disabled={historyIndex <= 0} 
                className="p-2 bg-[#222622] hover:bg-[#2c332c] rounded-full disabled:opacity-30 transition-colors text-[#e2e8db]"
                title="Undo"
            >
                <Undo2 className="w-5 h-5" />
            </button>
            <button 
                onClick={handleReset}
                className="p-2 bg-[#222622] hover:bg-[#2c332c] rounded-full transition-colors text-[#e2e8db]"
                title="Reset to Original"
            >
                <RefreshCcw className="w-5 h-5" />
            </button>
            <button 
                onClick={() => currentImage && downloadImage(currentImage, 'fuzzface-edit.png')}
                disabled={!currentImage}
                className="p-2 bg-[#608055] hover:bg-[#4a6741] rounded-full text-[#e2e8db] disabled:opacity-30 shadow-md shadow-[#608055]/20"
            >
                <Download className="w-5 h-5" />
            </button>
        </div>
      </header>

      {/* Main Image Area */}
      <div className="flex-1 relative p-4 flex items-center justify-center overflow-hidden bg-[#131613]">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/50 max-h-[55vh] w-auto border border-[#3a453a] group">
          <img 
            src={isComparing ? originalImage! : (currentImage || '')} 
            alt="Editing" 
            className="max-h-[55vh] w-auto object-contain bg-[#1a1d1a]"
          />
          
          {/* Compare Button Overlay */}
          {originalImage && historyIndex > 0 && (
              <button 
                className="absolute bottom-4 right-4 bg-[#1a1d1a]/80 backdrop-blur text-[#e2e8db] px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 border border-[#3a453a] select-none touch-none active:scale-95 transition-transform shadow-lg"
                onMouseDown={() => setIsComparing(true)}
                onMouseUp={() => setIsComparing(false)}
                onTouchStart={() => setIsComparing(true)}
                onTouchEnd={() => setIsComparing(false)}
                onMouseLeave={() => setIsComparing(false)}
              >
                  {isComparing ? <Eye className="w-4 h-4"/> : <EyeOff className="w-4 h-4"/>}
                  {isComparing ? 'Original' : 'Compare'}
              </button>
          )}

          {loading && (
             <div className="absolute inset-0 bg-[#0f120f]/80 backdrop-blur-sm flex flex-col items-center justify-center text-[#e2e8db] p-6 text-center animate-in fade-in duration-200 z-10">
               <div className="w-12 h-12 border-4 border-[#608055] border-t-transparent rounded-full animate-spin mb-4" />
               <p className="font-serif font-semibold text-lg">{loadingMessage}</p>
             </div>
          )}
        </div>
      </div>

      {/* Controls Area */}
      <div className="bg-[#1a1d1a] border-t border-[#3a453a] rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.4)] flex flex-col max-h-[45vh]">
        {/* Tabs */}
        <div className="flex gap-2 p-2 pb-0 mx-2 mt-2">
          <TabButton active={activeTab === 'presets'} onClick={() => setActiveTab('presets')} icon={<Scissors className="w-4 h-4" />} label="Styles" />
          <TabButton active={activeTab === 'custom'} onClick={() => setActiveTab('custom')} icon={<Wand2 className="w-4 h-4" />} label="Custom" />
          <TabButton active={activeTab === 'analyze'} onClick={() => setActiveTab('analyze')} icon={<Info className="w-4 h-4" />} label="Analyze" />
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-4 pb-8 scrollbar-hide">
          {activeTab === 'presets' && (
            <div className="space-y-6">
               {/* Customization Controls */}
               <div className="bg-[#222622] p-4 rounded-xl border border-[#3a453a] space-y-4">
                  <div className="space-y-2">
                      <label className="text-xs font-bold text-[#8da38a] uppercase tracking-wider">Hair Color</label>
                      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                          {HAIR_COLORS.map(color => (
                              <button
                                  key={color.id}
                                  onClick={() => setSelectedColor(color)}
                                  className={`flex-shrink-0 w-10 h-10 rounded-full border-2 transition-all relative shadow-sm ${selectedColor.id === color.id ? 'border-[#608055] scale-110 ring-2 ring-[#608055]/30' : 'border-transparent opacity-70 hover:opacity-100'}`}
                                  style={{ background: color.hex === 'match' ? 'conic-gradient(red, orange, yellow, green, blue, purple)' : color.hex }}
                                  title={color.label}
                              >
                                  {selectedColor.id === color.id && (
                                      <div className="absolute inset-0 flex items-center justify-center">
                                          <div className={`w-2 h-2 rounded-full ${['white', 'platinum', 'match'].includes(color.id) ? 'bg-[#1a1d1a]' : 'bg-white'}`} />
                                      </div>
                                  )}
                              </button>
                          ))}
                      </div>
                  </div>
                  
                  <div className="space-y-2">
                      <label className="text-xs font-bold text-[#8da38a] uppercase tracking-wider">Density</label>
                      <div className="grid grid-cols-3 gap-2 bg-[#1a1d1a] p-1 rounded-lg border border-[#3a453a]">
                          {DENSITIES.map(density => (
                              <button
                                  key={density.id}
                                  onClick={() => setSelectedDensity(density)}
                                  className={`py-1.5 px-2 rounded-md text-xs font-medium transition-all ${selectedDensity.id === density.id ? 'bg-[#608055] text-[#e2e8db] shadow-sm' : 'text-[#8da38a] hover:bg-[#2c332c] hover:text-[#e2e8db]'}`}
                              >
                                  {density.label}
                              </button>
                          ))}
                      </div>
                  </div>
               </div>

               <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {BEARD_PRESETS.map(preset => (
                    <button 
                      key={preset.id}
                      onClick={() => applyPreset(preset)}
                      disabled={loading}
                      className="flex flex-col items-center gap-3 p-4 bg-[#222622] rounded-xl hover:bg-[#2c332c] active:scale-95 transition-all border border-[#3a453a] hover:border-[#608055] group text-left shadow-sm"
                    >
                      <div className="p-2 bg-[#1a1d1a] rounded-full group-hover:bg-[#3a453a] transition-colors border border-[#3a453a]">
                         <BeardStyleIcon type={preset.icon} className="w-10 h-10 text-[#8da38a] group-hover:text-[#e2e8db] group-hover:scale-110 transition-all duration-300" />
                      </div>
                      <span className="text-xs font-semibold text-[#e2e8db] text-center">{preset.label}</span>
                    </button>
                  ))}
               </div>
            </div>
          )}

          {activeTab === 'custom' && (
            <div className="space-y-4">
              <div className="bg-[#222622] p-4 rounded-xl border border-[#3a453a] space-y-3">
                  <label className="text-xs font-bold text-[#8da38a] uppercase tracking-wider block">Style Reference (Optional)</label>
                  <p className="text-xs text-[#8da38a]">Upload a photo to copy a beard style from.</p>
                  
                  {referenceImage ? (
                    <div className="relative w-full h-40 rounded-lg overflow-hidden border border-[#3a453a]">
                      <img src={referenceImage} alt="Reference" className="w-full h-full object-cover" />
                      <button 
                        onClick={() => setReferenceImage(null)} 
                        className="absolute top-2 right-2 bg-[#1a1d1a]/80 p-1 rounded-full shadow text-[#e2e8db] hover:bg-[#608055]"
                      >
                        <Undo2 className="w-4 h-4"/>
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => refImageInputRef.current?.click()}
                      className="w-full h-20 border-2 border-dashed border-[#3a453a] rounded-lg flex flex-col items-center justify-center text-[#8da38a] hover:bg-[#2c332c] hover:border-[#608055] transition-all gap-2 group"
                    >
                      <ImagePlus className="w-6 h-6 group-hover:text-[#608055]" />
                      <span className="text-xs font-medium">Tap to Upload Reference</span>
                    </button>
                  )}
                  <input type="file" ref={refImageInputRef} className="hidden" accept="image/*" onChange={handleRefImageUpload} />
              </div>

              <textarea
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="Describe the edit (e.g., 'Add a neon pink braided beard') or leave blank to just use the reference style."
                className="w-full bg-[#222622] border border-[#3a453a] rounded-xl p-4 text-[#e2e8db] placeholder-[#4a554a] focus:ring-2 focus:ring-[#608055] focus:border-[#608055] focus:outline-none resize-none h-32 shadow-inner transition-all"
              />
              <Button onClick={applyCustomEdit} disabled={loading || (!customPrompt && !referenceImage)} className="w-full">
                <Sparkles className="w-4 h-4" /> Apply Custom Edit
              </Button>
            </div>
          )}

          {activeTab === 'analyze' && (
            <div className="space-y-4">
              {!analysisResult ? (
                <div className="text-center py-8 bg-[#222622] rounded-xl border border-dashed border-[#3a453a]">
                  <p className="text-[#8da38a] mb-4 px-6">Get AI insights about face shape, estimated age, and recommended styles.</p>
                  <Button onClick={handleAnalyze} disabled={loading} variant="secondary" className="mx-auto">
                     <Info className="w-4 h-4" /> Analyze Face
                  </Button>
                </div>
              ) : (
                 <div className="bg-[#222622] p-5 rounded-xl border border-[#608055]/20 text-sm leading-relaxed text-[#e2e8db] animate-in fade-in slide-in-from-bottom-4 shadow-md">
                   <div className="flex justify-between items-start mb-4 pb-4 border-b border-[#3a453a]">
                      <h3 className="font-bold text-[#608055] flex items-center gap-2 text-lg font-serif">
                        <Sparkles className="w-5 h-5" /> Analysis
                      </h3>
                      <button onClick={() => setAnalysisResult(null)} className="text-[#8da38a] hover:text-[#e2e8db] p-1 hover:bg-[#3a453a] rounded"><RefreshCcw className="w-4 h-4"/></button>
                   </div>
                   <div className="prose prose-invert prose-sm max-w-none whitespace-pre-wrap text-[#cddbc9]">
                     {analysisResult}
                   </div>
                 </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {mode === AppMode.Upload && renderUploadScreen()}
      {mode === AppMode.Editor && renderEditor()}
    </>
  );
};

export default App;
