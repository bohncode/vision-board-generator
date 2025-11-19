'use client';

import { useState } from 'react';
import { Download, Zap, Cpu, ArrowLeft, Brain } from 'lucide-react';
import Link from 'next/link';
import html2canvas from 'html2canvas';

import ImageUploadCard from '../components/ImageUploadCard';
import VisionBoardPreview from '../components/VisionBoardPreview';
import ResultModal from '../components/ResultModal'; 
import { LIFE_AREAS, VisionImage, LifeAreaId, MIN_IMAGES, MAX_IMAGES } from '../lib/constants';

export default function CreatePage() {
  const [images, setImages] = useState<VisionImage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false); 
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);

  const handleImageUpload = (areaId: LifeAreaId, file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const newImage: VisionImage = {
        id: areaId,
        file,
        preview: reader.result as string,
      };

      setImages((prev) => {
        const filtered = prev.filter((img) => img.id !== areaId);
        return [...filtered, newImage];
      });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = (areaId: LifeAreaId) => {
    setImages((prev) => prev.filter((img) => img.id !== areaId));
  };

  const getImageForArea = (areaId: LifeAreaId) => {
    return images.find((img) => img.id === areaId);
  };

  const isReadyToGenerate = images.length >= MIN_IMAGES;
  const imageCount = images.length;

  const handleGenerate = async () => { 
    setIsGenerating(true);
    setGeneratedImageUrl(null);
    setShowResultModal(false);

    try {
      const canvas = document.getElementById('vision-board-canvas');
      if (!canvas) throw new Error('Vision board canvas not found');

      // Wait for images to fully load
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const renderedCanvas = await html2canvas(canvas as HTMLElement, {
        scale: 1,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#000000', 
        width: 3600,
        height: 2400,
      });

      // Convert to blob and store URL to open the modal
      renderedCanvas.toBlob((blob) => {
        if (!blob) throw new Error('Failed to generate image');
        
        const url = URL.createObjectURL(blob);
        
        setGeneratedImageUrl(url);
        setShowResultModal(true); 
        setIsGenerating(false);

      }, 'image/png');
    } catch (error) {
      console.error('Generation failed:', error);
      alert('Failed to generate vision board. Please try again.');
      setIsGenerating(false);
    }
  };

  const handleFinalDownload = () => {
    if (generatedImageUrl) {
        const link = document.createElement('a');
        link.href = generatedImageUrl;
        link.download = `vision-board-2026-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
  };

  const handleCloseModal = () => {
    if (generatedImageUrl) {
        URL.revokeObjectURL(generatedImageUrl); 
    }
    setGeneratedImageUrl(null);
    setShowResultModal(false);
  }

  const progressPercentage = Math.min((imageCount / MAX_IMAGES) * 100, 100);

  return (
    <main className="min-h-screen bg-obsidian text-white relative overflow-x-hidden selection:bg-neon-cyan selection:text-charcoal">
      
      {/* --- AMBIENT BACKGROUNDS --- */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.15]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #333 1px, transparent 1px),
            linear-gradient(to bottom, #333 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(circle at center, black 40%, transparent 100%)' 
        }}
      />

      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
           style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%221%22/%3E%3C/svg%3E")' }}
      />
      
      {/* Glow for consistency */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-neon-cyan/5 blur-[120px] rounded-full pointer-events-none" />


      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-20">
        
        {/* Header Block with Back Link and Status Pod */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-12 mb-16 md:mb-24 border-b border-white/10 pb-8">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-xs font-mono text-gray-500 hover:text-neon-cyan transition-colors mb-4 uppercase tracking-widest">
              <ArrowLeft size={12} /> Return to Base
            </Link>
            
            <h1 className="text-4xl md:text-6xl font-serif tracking-tighter leading-tight">
              VisionBoard <span className="text-neon-cyan/80">Configuration</span>
            </h1>
            <p className="text-base text-gray-400 max-w-lg mt-3 font-light leading-relaxed">
              Upload {MIN_IMAGES} to {MAX_IMAGES} images which make you feel massive amounts of emotion. Make sure each image corresponds to the area of life selected.
            </p>
          </div>
          
          {/* Progress / Status Pod (Mobile: Full Width, Desktop: Fixed Width) */}
          <div className={`w-full md:w-72 bg-white/[0.08] backdrop-blur-md border-2 rounded-xl p-5 shadow-2xl transition-all duration-300 ${
              isGenerating 
                ? 'border-neon-cyan/50 animate-pulse' // Pulse during generation
                : showResultModal 
                  ? 'border-neon-cyan shadow-[0_0_20px_rgba(0,240,255,0.9)] animate-pulse-cyan' // Success Flash
                  : 'border-neon-cyan/20' // Default state
          }`}>
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2">
                <Brain size={18} className="text-neon-cyan" />
                <span className="text-sm font-semibold uppercase tracking-wider text-gray-200">
                  Images Uploaded
                </span>
              </div>
              <span className="text-xl font-extrabold text-neon-cyan">
                {imageCount}/{MAX_IMAGES}
              </span>
            </div>
            
            {/* Neon Cyan Progress Bar */}
            <div className="h-2 w-full bg-gray-900 rounded-full relative overflow-hidden">
              <div 
                className="h-full bg-neon-cyan shadow-[0_0_15px_rgba(0,240,255,0.7)] transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            
            <p className="text-xs text-gray-500 mt-3 font-mono text-right">
              {isReadyToGenerate ? 'SYNTHESIS READY' : `AWAITING ${MIN_IMAGES - imageCount} MORE IMAGES`}
            </p>
          </div>
        </div>

        {/* Upload Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 mb-40">
          {LIFE_AREAS.map((area) => {
            const image = getImageForArea(area.id);
            return (
              <div key={area.id} className="transform hover:scale-[1.02] transition-transform duration-300">
                <ImageUploadCard
                  id={area.id}
                  label={area.label}
                  preview={image?.preview}
                  onImageUpload={(file) => handleImageUpload(area.id, file)}
                  onRemove={() => handleRemoveImage(area.id)}
                />
              </div>
            );
          })}
        </div>

        {/* Floating Action Bar / Generate CTA (Fixed at Bottom) */}
        <div className="fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-xl border-t border-white/10 p-4 md:p-6 z-50">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
            
            {/* Hidden on mobile to prioritize CTA */}
            <div className="hidden md:flex items-center gap-4 text-gray-500 text-xs font-mono uppercase tracking-wider">
               <Cpu size={16} className="text-neon-cyan" />
               <span> R.A.S. PROTOCOL ONLINE</span>
            </div>

            {isReadyToGenerate ? (
              <button
                onClick={handleGenerate} 
                disabled={isGenerating}
                className="w-full md:w-auto group relative inline-flex items-center justify-center px-10 py-3 md:px-12 md:py-4 overflow-hidden rounded-sm transition-all duration-300 bg-white text-black hover:bg-neon-cyan"
              >
                <span className="relative flex items-center gap-3 z-10 font-bold tracking-widest uppercase text-sm">
                  {isGenerating ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span className="group-hover:text-black">Compiling Reality...</span>
                    </>
                  ) : (
                    <>
                      <Zap size={16} className="group-hover:text-black" />
                      <span className="group-hover:text-black">Initialize Synthesis</span>
                    </>
                  )}
                </span>
                
                {/* Button Glow Effect */}
                <div className="absolute inset-0 bg-white group-hover:bg-neon-cyan transition-colors duration-300 blur-md opacity-50" />
              </button>
            ) : (
              <div className="w-full md:w-auto px-10 py-3 md:px-12 md:py-4 border border-gray-800 bg-gray-900 text-gray-600 text-center font-mono text-xs uppercase tracking-widest cursor-not-allowed">
                AWAITING MINIMUM INPUTS
              </div>
            )}
          </div>
        </div>

        {/* Hidden Preview for Rendering */}
        <div className="absolute left-[-9999px] top-0">
           {isReadyToGenerate && <VisionBoardPreview images={images} />}
        </div>
      </div>
      
      {/* Result Modal - Conditionally rendered */}
      {showResultModal && generatedImageUrl && (
        <ResultModal
          imageUrl={generatedImageUrl}
          onClose={handleCloseModal}
          onDownload={handleFinalDownload}
        />
      )}
    </main>
  );
}