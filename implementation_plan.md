# Neuro-Vision 2026 Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a scientific vision board generator that creates mobile wallpapers (9:16) with user-uploaded images arranged in a grid, overlaid with "2026" text, downloadable as PNG.

**Architecture:** Single-page Next.js app with client-side canvas rendering. User uploads 7 images (one per life area), previews them in a grid layout, then clicks "Download" to rasterize the DOM to a PNG file using html2canvas.

**Tech Stack:** Next.js 14 (App Router), Tailwind CSS, lucide-react, html2canvas

---

## PHASE 1: Core Logic & Data Structure

### Task 1: Project Setup & Dependencies

**Files:**
- Create: `package.json` (via create-next-app)
- Verify: `app/layout.tsx` exists
- Verify: `app/page.tsx` exists

**Step 1: Initialize Next.js project**

```bash
npx create-next-app@latest neuro-vision-2026 --typescript --tailwind --app --no-src-dir
cd neuro-vision-2026
```

Expected prompts:
- ✓ TypeScript: Yes
- ✓ ESLint: Yes
- ✓ Tailwind CSS: Yes
- ✓ `app/` directory: Yes
- ✓ Import alias: No

**Step 2: Install html2canvas**

```bash
npm install html2canvas
npm install --save-dev @types/html2canvas
```

**Step 3: Install lucide-react**

```bash
npm install lucide-react
```

**Step 4: Verify dev server works**

```bash
npm run dev
```

Expected: Server runs on http://localhost:3000

**Step 5: Commit**

```bash
git add .
git commit -m "chore: initialize Next.js project with dependencies"
```

---

### Task 2: Define Life Areas Data Structure

**Files:**
- Create: `app/lib/constants.ts`

**Step 1: Create constants file with life areas**

```typescript
// app/lib/constants.ts
export const LIFE_AREAS = [
  { id: 'health', label: 'Health', emoji: '💪', placeholder: 'Physical vitality' },
  { id: 'wealth', label: 'Wealth', emoji: '💰', placeholder: 'Financial abundance' },
  { id: 'love', label: 'Love', emoji: '❤️', placeholder: 'Deep connection' },
  { id: 'career', label: 'Career', emoji: '🚀', placeholder: 'Professional growth' },
  { id: 'spirit', label: 'Spirit', emoji: '🧘', placeholder: 'Inner peace' },
  { id: 'adventure', label: 'Adventure', emoji: '🌍', placeholder: 'Excitement & exploration' },
  { id: 'self', label: 'Self', emoji: '✨', placeholder: 'Personal evolution' },
] as const;

export type LifeAreaId = typeof LIFE_AREAS[number]['id'];

export interface VisionImage {
  id: LifeAreaId;
  file: File;
  preview: string;
  goal?: string;
  emotion?: string;
}
```

**Step 2: Verify TypeScript compiles**

```bash
npm run build
```

Expected: No TypeScript errors

**Step 3: Commit**

```bash
git add app/lib/constants.ts
git commit -m "feat: add life areas data structure"
```

---

## PHASE 2: UI Components & Image Upload

### Task 3: Build Image Upload Card Component

**Files:**
- Create: `app/components/ImageUploadCard.tsx`

**Step 1: Create the upload card component**

```typescript
'use client';

import { Upload, X } from 'lucide-react';
import { ChangeEvent } from 'react';

interface ImageUploadCardProps {
  id: string;
  label: string;
  emoji: string;
  placeholder: string;
  preview?: string;
  goal?: string;
  emotion?: string;
  onImageUpload: (file: File) => void;
  onRemove: () => void;
  onGoalChange?: (goal: string) => void;
  onEmotionChange?: (emotion: string) => void;
}

export default function ImageUploadCard({
  id,
  label,
  emoji,
  placeholder,
  preview,
  goal,
  emotion,
  onImageUpload,
  onRemove,
  onGoalChange,
  onEmotionChange,
}: ImageUploadCardProps) {
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file);
    }
  };

  return (
    <div className="relative border-2 border-gray-200 rounded-lg p-4 hover:border-purple-400 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{emoji}</span>
          <h3 className="font-semibold text-gray-800">{label}</h3>
        </div>
        {preview && (
          <button
            onClick={onRemove}
            className="text-gray-400 hover:text-red-500 transition-colors"
            aria-label="Remove image"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {!preview ? (
        <label
          htmlFor={`upload-${id}`}
          className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-purple-400 hover:bg-purple-50 transition-all"
        >
          <Upload className="text-gray-400 mb-2" size={32} />
          <span className="text-sm text-gray-500">Upload Image</span>
          <input
            id={`upload-${id}`}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      ) : (
        <div className="space-y-2">
          <div className="relative h-40 rounded-lg overflow-hidden">
            <img
              src={preview}
              alt={label}
              className="w-full h-full object-cover"
            />
          </div>
          {onGoalChange && (
            <input
              type="text"
              placeholder="Goal (optional)"
              value={goal || ''}
              onChange={(e) => onGoalChange(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-purple-400"
            />
          )}
          {onEmotionChange && (
            <input
              type="text"
              placeholder={placeholder}
              value={emotion || ''}
              onChange={(e) => onEmotionChange(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-purple-400"
            />
          )}
        </div>
      )}
    </div>
  );
}
```

**Step 2: Verify component renders (visual test)**

Create temporary test in `app/page.tsx`:

```typescript
import ImageUploadCard from './components/ImageUploadCard';

export default function Home() {
  return (
    <div className="p-8">
      <ImageUploadCard
        id="test"
        label="Health"
        emoji="💪"
        placeholder="Physical vitality"
        onImageUpload={(file) => console.log(file)}
        onRemove={() => console.log('remove')}
      />
    </div>
  );
}
```

Run: `npm run dev`
Expected: Card renders with upload button

**Step 3: Commit**

```bash
git add app/components/ImageUploadCard.tsx
git commit -m "feat: add image upload card component"
```

---

### Task 4: Build Main Page with State Management

**Files:**
- Modify: `app/page.tsx`

**Step 1: Implement main page with image upload state**

```typescript
'use client';

import { useState } from 'react';
import { Download } from 'lucide-react';
import ImageUploadCard from './components/ImageUploadCard';
import { LIFE_AREAS, VisionImage, LifeAreaId } from './lib/constants';

export default function Home() {
  const [images, setImages] = useState<VisionImage[]>([]);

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

  const handleGoalChange = (areaId: LifeAreaId, goal: string) => {
    setImages((prev) =>
      prev.map((img) => (img.id === areaId ? { ...img, goal } : img))
    );
  };

  const handleEmotionChange = (areaId: LifeAreaId, emotion: string) => {
    setImages((prev) =>
      prev.map((img) => (img.id === areaId ? { ...img, emotion } : img))
    );
  };

  const getImageForArea = (areaId: LifeAreaId) => {
    return images.find((img) => img.id === areaId);
  };

  const isComplete = images.length === LIFE_AREAS.length;

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Neuro-Vision <span className="text-purple-600">2026</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Program your Reticular Activating System. Upload 7 images that
            trigger the emotions you want to embody in 2026.
          </p>
        </div>

        {/* Upload Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {LIFE_AREAS.map((area) => {
            const image = getImageForArea(area.id);
            return (
              <ImageUploadCard
                key={area.id}
                id={area.id}
                label={area.label}
                emoji={area.emoji}
                placeholder={area.placeholder}
                preview={image?.preview}
                goal={image?.goal}
                emotion={image?.emotion}
                onImageUpload={(file) => handleImageUpload(area.id, file)}
                onRemove={() => handleRemoveImage(area.id)}
                onGoalChange={(goal) => handleGoalChange(area.id, goal)}
                onEmotionChange={(emotion) => handleEmotionChange(area.id, emotion)}
              />
            );
          })}
        </div>

        {/* Download Button */}
        {isComplete && (
          <div className="text-center">
            <button
              onClick={() => console.log('Download clicked')}
              className="inline-flex items-center gap-2 px-8 py-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors shadow-lg hover:shadow-xl"
            >
              <Download size={20} />
              Generate Vision Board
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
```

**Step 2: Test upload functionality**

Run: `npm run dev`

Expected behavior:
- 7 upload cards display
- Clicking upload allows file selection
- Preview shows after upload
- Remove button works
- Download button appears when all 7 uploaded

**Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: add main page with upload state management"
```

---

## PHASE 3: Collage Engine & Download

### Task 5: Build Vision Board Preview Component

**Files:**
- Create: `app/components/VisionBoardPreview.tsx`

**Step 1: Create hidden preview component for rendering**

```typescript
'use client';

import { VisionImage } from '../lib/constants';

interface VisionBoardPreviewProps {
  images: VisionImage[];
}

export default function VisionBoardPreview({ images }: VisionBoardPreviewProps) {
  // 9:16 aspect ratio for mobile wallpaper
  const BOARD_WIDTH = 1080;
  const BOARD_HEIGHT = 1920;

  return (
    <div
      id="vision-board-canvas"
      style={{
        width: BOARD_WIDTH,
        height: BOARD_HEIGHT,
        position: 'absolute',
        left: '-9999px',
        top: 0,
      }}
      className="relative bg-black"
    >
      {/* 3x3 Grid Layout */}
      <div className="grid grid-cols-3 grid-rows-3 w-full h-full">
        {images.map((image, index) => (
          <div
            key={image.id}
            className="relative overflow-hidden"
            style={{
              // Center cell (index 4) reserved for text overlay
              gridColumn: index === 4 ? 'span 1' : 'span 1',
              gridRow: index === 4 ? 'span 1' : 'span 1',
            }}
          >
            <img
              src={image.preview}
              alt={image.id}
              className="w-full h-full object-cover"
              style={{ imageRendering: 'high-quality' }}
            />
          </div>
        ))}
      </div>

      {/* Center Overlay: "2026" Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1
          className="font-serif font-bold text-white"
          style={{
            fontSize: '280px',
            fontFamily: "'Playfair Display', serif",
            textShadow: '0 8px 32px rgba(0,0,0,0.8), 0 0 80px rgba(0,0,0,0.6)',
            letterSpacing: '0.05em',
            WebkitTextStroke: '3px rgba(0,0,0,0.5)',
          }}
        >
          2026
        </h1>
      </div>
    </div>
  );
}
```

**Step 2: Add Google Fonts for Playfair Display**

Modify: `app/layout.tsx`

```typescript
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });
const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'Neuro-Vision 2026 | Scientific Vision Board',
  description: 'Program your RAS with emotion-triggered imagery',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable}`}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
```

**Step 3: Verify preview renders (visual test)**

Add to `app/page.tsx` temporarily:

```typescript
import VisionBoardPreview from './components/VisionBoardPreview';

// Inside Home component, after download button:
{isComplete && (
  <VisionBoardPreview images={images} />
)}
```

Run: `npm run dev`

Expected: Preview exists in DOM (check inspector), even if off-screen

**Step 4: Commit**

```bash
git add app/components/VisionBoardPreview.tsx app/layout.tsx
git commit -m "feat: add vision board preview component with grid layout"
```

---

### Task 6: Implement Download Functionality with html2canvas

**Files:**
- Modify: `app/page.tsx`

**Step 1: Add download logic using html2canvas**

```typescript
'use client';

import { useState } from 'react';
import { Download } from 'lucide-react';
import html2canvas from 'html2canvas';
import ImageUploadCard from './components/ImageUploadCard';
import VisionBoardPreview from './components/VisionBoardPreview';
import { LIFE_AREAS, VisionImage, LifeAreaId } from './lib/constants';

export default function Home() {
  const [images, setImages] = useState<VisionImage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  // ... (keep existing state handlers)

  const handleDownload = async () => {
    setIsGenerating(true);
    
    try {
      const canvas = document.getElementById('vision-board-canvas');
      if (!canvas) {
        throw new Error('Vision board canvas not found');
      }

      // Wait for images to load
      await new Promise(resolve => setTimeout(resolve, 500));

      const renderedCanvas = await html2canvas(canvas as HTMLElement, {
        scale: 1,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#000000',
        width: 1080,
        height: 1920,
      });

      // Convert to blob and download
      renderedCanvas.toBlob((blob) => {
        if (!blob) {
          throw new Error('Failed to generate image');
        }

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `neuro-vision-2026-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        setIsGenerating(false);
      }, 'image/png');
    } catch (error) {
      console.error('Download failed:', error);
      alert('Failed to generate vision board. Please try again.');
      setIsGenerating(false);
    }
  };

  // ... (keep existing handlers)

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* ... (keep existing header and grid) */}

      {/* Download Button */}
      {isComplete && (
        <div className="text-center">
          <button
            onClick={handleDownload}
            disabled={isGenerating}
            className="inline-flex items-center gap-2 px-8 py-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download size={20} />
            {isGenerating ? 'Generating...' : 'Generate Vision Board'}
          </button>
        </div>
      )}

      {/* Hidden Preview for Rendering */}
      {isComplete && <VisionBoardPreview images={images} />}
    </main>
  );
}
```

**Step 2: Test download functionality**

Run: `npm run dev`

Test:
1. Upload 7 images
2. Click "Generate Vision Board"
3. Verify PNG downloads with 1080x1920 dimensions
4. Verify "2026" text is centered and legible
5. Verify images fill grid without distortion

**Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: implement vision board download with html2canvas"
```

---

### Task 7: CSS Refinements & Text Legibility

**Files:**
- Modify: `app/components/VisionBoardPreview.tsx`

**Step 1: Enhance text overlay for maximum legibility**

```typescript
{/* Center Overlay: "2026" Text with enhanced shadow */}
<div className="absolute inset-0 flex items-center justify-center pointer-events-none">
  <div className="relative">
    {/* Background blur layer for extra legibility */}
    <div 
      className="absolute inset-0 backdrop-blur-sm rounded-3xl"
      style={{
        background: 'radial-gradient(circle, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0) 70%)',
        transform: 'scale(1.2)',
      }}
    />
    <h1
      className="relative font-serif font-bold text-white"
      style={{
        fontSize: '280px',
        fontFamily: "'Playfair Display', serif",
        textShadow: `
          0 0 40px rgba(0,0,0,0.9),
          0 0 80px rgba(0,0,0,0.8),
          0 8px 32px rgba(0,0,0,0.9),
          0 16px 64px rgba(0,0,0,0.7),
          4px 4px 0 rgba(0,0,0,0.8),
          -4px -4px 0 rgba(0,0,0,0.8),
          4px -4px 0 rgba(0,0,0,0.8),
          -4px 4px 0 rgba(0,0,0,0.8)
        `,
        letterSpacing: '0.08em',
        WebkitTextStroke: '4px rgba(0,0,0,0.6)',
      }}
    >
      2026
    </h1>
  </div>
</div>
```

**Step 2: Test against busy backgrounds**

Test with:
- High-contrast images (black/white)
- Busy patterns
- Mixed light/dark images

Expected: "2026" remains legible in all scenarios

**Step 3: Commit**

```bash
git add app/components/VisionBoardPreview.tsx
git commit -m "feat: enhance text overlay legibility with multi-layer shadow"
```

---

## DEPLOYMENT CHECKLIST

### Pre-Deployment Verification

**Scientific Acceptance Criteria:**

1. ✓ RAS Mechanism: Does the app collect emotion-linked images?
2. ✓ Visual Impact: Is "2026" prominently displayed and legible?
3. ✓ Mobile Format: Is output 9:16 ratio (1080x1920)?
4. ✓ Download Quality: Is PNG high-resolution without artifacts?
5. ✓ Speed: Can user complete flow in <5 minutes?

**Run these commands:**

```bash
# Build production bundle
npm run build

# Test production build locally
npm start

# Verify no TypeScript errors
npm run build
```

---

### Vercel Deployment (3 Steps)

**Step 1: Push to GitHub**

```bash
git add .
git commit -m "feat: complete Neuro-Vision 2026 MVP"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/neuro-vision-2026.git
git push -u origin main
```

**Step 2: Deploy to Vercel**

Option A - CLI:
```bash
npm i -g vercel
vercel --prod
```

Option B - Web UI:
1. Go to https://vercel.com/new
2. Import GitHub repository
3. Accept defaults (Vercel auto-detects Next.js)
4. Click "Deploy"

**Step 3: Test Production**

Visit: `https://neuro-vision-2026.vercel.app`

Test:
- Upload 7 images
- Download PNG
- Verify image quality on mobile device

---

## POST-DEPLOYMENT: Future Enhancements (Out of Scope)

- Social sharing (Twitter/Instagram with OG images)
- AI-generated emotion suggestions per life area
- Animation effects on hover
- Save/load board state to localStorage
- Multiple board templates (minimalist, maximalist, neon)

---

**Plan Status:** Complete ✓

**Estimated Build Time:** 90-120 minutes (excluding design iteration)

**Next Steps:** Choose execution method (see below)
