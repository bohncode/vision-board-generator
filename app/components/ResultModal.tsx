import { X, Download } from 'lucide-react';

interface ResultModalProps {
  imageUrl: string;
  onClose: () => void;
  onDownload: () => void;
}

export default function ResultModal({ imageUrl, onClose, onDownload }: ResultModalProps) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm transition-opacity duration-300">
      <div 
        // Mobile optimization: Max width for desktop, but padding ensures good mobile fit.
        className="relative w-full max-w-sm md:max-w-lg p-6 bg-white/5 backdrop-blur-xl border border-neon-cyan/30 rounded-xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-2 bg-white/10 text-white rounded-full hover:bg-neon-cyan hover:text-black transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <h2 className="text-xl sm:text-2xl font-serif text-white text-center mb-6 tracking-tight">
          SYNTHESIS COMPLETE
        </h2>
        
        {/* Blurred Image Preview (Glassmorphic look) */}
        <div className="relative aspect-video rounded-lg overflow-hidden border-2 border-neon-cyan/50 mb-6">
          <img
            src={imageUrl}
            alt="Generated Vision Board"
            className="w-full h-full object-cover blur-sm opacity-50" 
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white text-base font-mono uppercase tracking-widest p-2 bg-black/50 rounded-md">
              Data Signature Locked
            </span>
          </div>
        </div>

        {/* Message */}
        <p className="text-center text-gray-300 mb-6 text-sm">
          Your Neuro-Vision board is ready. Download the high-resolution image to begin R.A.S. programming.
        </p>

        {/* Download Button (Matching CTA Style) */}
        <button
          onClick={onDownload}
          className="w-full group relative inline-flex items-center justify-center px-6 py-4 overflow-hidden rounded-sm transition-all duration-300 bg-white text-black hover:bg-neon-cyan"
        >
          <span className="relative flex items-center gap-3 z-10 font-bold tracking-widest uppercase text-sm group-hover:text-black">
            <Download size={16} className="group-hover:text-black" />
            Final Download
          </span>
        </button>
      </div>
    </div>
  );
}