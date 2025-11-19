'use client';

import { Upload, X, Check } from 'lucide-react';
import { ChangeEvent } from 'react';

interface ImageUploadCardProps {
  id: string;
  label: string;
  preview?: string;
  onImageUpload: (file: File) => void;
  onRemove: () => void;
}

export default function ImageUploadCard({
  id,
  label,
  preview,
  onImageUpload,
  onRemove,
}: ImageUploadCardProps) {
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file);
    }
  };

  return (
    <div
      className={`relative rounded-xl border border-white/10 transition-all duration-300 backdrop-blur-sm bg-white/[0.02] hover:bg-white/[0.05] group ${
        preview ? 'border-neon-cyan/50' : ''
      }`}
    >
      {!preview ? (
        // Empty State
        <label
          htmlFor={`upload-${id}`}
          className="flex flex-col items-center justify-center h-40 sm:h-48 cursor-pointer p-4 sm:p-6"
        >
          <div className="flex flex-col items-center gap-2 sm:gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-charcoal border border-white/10 flex items-center justify-center mb-1 group-hover:border-neon-cyan/50 group-hover:text-neon-cyan transition-all">
              <Upload className="text-gray-400 group-hover:text-neon-cyan transition-colors" size={18} />
            </div>
            <span className="text-base sm:text-[17px] font-medium text-white text-center">{label}</span>
            {/* ⬅️ CHANGE: Text updated from "Upload Node" to "Upload Image" */}
            <span className="text-xs sm:text-[13px] text-neon-cyan font-medium uppercase tracking-wider">
              Upload Image
            </span>
          </div>
          <input
            id={`upload-${id}`}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      ) : (
        // Uploaded State
        <div className="p-3">
          <div className="relative aspect-square rounded-lg overflow-hidden mb-3 border border-white/10">
            <img
              src={preview}
              alt={label}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-neon-cyan flex items-center justify-center">
                <Check size={14} className="text-black" strokeWidth={3} />
              </div>
              <span className="text-sm sm:text-[15px] font-medium text-white">{label}</span>
            </div>
            <button
              onClick={onRemove}
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              aria-label="Remove image"
            >
              <X size={16} className="text-gray-400" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}