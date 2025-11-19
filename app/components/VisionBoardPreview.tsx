'use client';

import { VisionImage } from '../lib/constants';

interface VisionBoardPreviewProps {
  images: VisionImage[];
}

export default function VisionBoardPreview({ images }: VisionBoardPreviewProps) {
  // LANDSCAPE Poster dimensions (3:2 ratio) - horizontal for wall display
  const BOARD_WIDTH = 3600;
  const BOARD_HEIGHT = 2400;
  const imageCount = images.length;

  // Dynamic grid layout for LANDSCAPE - optimized for horizontal format
  const getGridStyle = () => {
    switch (imageCount) {
      case 5:
        // 3-2 pattern (3 on top, 2 on bottom)
        return {
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'repeat(2, 1fr)',
        };
      case 6:
        // 3x2 grid (perfect for landscape)
        return {
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'repeat(2, 1fr)',
        };
      case 7:
        // 4-3 pattern (4 on top, 3 on bottom)
        return {
          gridTemplateColumns: 'repeat(4, 1fr)',
          gridTemplateRows: 'repeat(2, 1fr)',
        };
      default:
        return {
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'repeat(2, 1fr)',
        };
    }
  };

  // Dynamic grid placement for each image
  const getGridPlacement = (index: number) => {
    switch (imageCount) {
      case 5:
        // First 3 images on top row, last 2 span to fill bottom
        if (index === 3) {
          return { gridColumn: '1 / 3', gridRow: '2' };
        }
        if (index === 4) {
          return { gridColumn: '3 / 4', gridRow: '2' };
        }
        return {};
      case 6:
        // Regular 3x2 grid
        return {};
      case 7:
        // 4 on top, 3 on bottom centered
        if (index >= 4) {
          const bottomIndex = index - 4;
          return { gridColumn: `${bottomIndex + 1} / ${bottomIndex + 2}`, gridRow: '2' };
        }
        return {};
      default:
        return {};
    }
  };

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
      className="relative bg-black overflow-hidden"
    >
      {/* Image Grid */}
      <div
        className="w-full h-full grid gap-0"
        style={getGridStyle()}
      >
        {images.map((image, index) => (
          <div
            key={image.id}
            className="relative overflow-hidden bg-black"
            style={getGridPlacement(index)}
          >
            <img
              src={image.preview}
              alt={image.id}
              className="w-full h-full"
              style={{ 
                objectFit: 'contain',
                objectPosition: 'center',
              }}
            />
          </div>
        ))}
      </div>

      {/* "2026" Text Overlay - POSITIONED HIGHER */}
      <div 
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ transform: 'translateY(-9%)' }}
      >
        <div className="relative">
          {/* Reduced shadow layers for subtlety */}
          <div
            style={{
              position: 'absolute',
              inset: '-80px',
              background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 70%)',
              filter: 'blur(60px)',
            }}
          />
          {/* Main luxury text - lighter shadows */}
          <h1
            style={{
              position: 'relative',
              fontSize: '520px',
              fontWeight: 700,
              color: '#FFFFFF',
              fontFamily: "Playfair Display, Cinzel, Cormorant Garamond, serif",
              letterSpacing: '0.1em',
              textShadow: `
                0 0 30px rgba(0,0,0,0.7),
                0 0 60px rgba(0,0,0,0.6),
                0 0 90px rgba(0,0,0,0.5),
                0 10px 30px rgba(0,0,0,0.7),
                0 15px 40px rgba(0,0,0,0.6),
                3px 3px 0 rgba(0,0,0,0.7),
                -3px -3px 0 rgba(0,0,0,0.7),
                3px -3px 0 rgba(0,0,0,0.7),
                -3px 3px 0 rgba(0,0,0,0.7)
              `,
              WebkitTextStroke: '4px rgba(0,0,0,0.6)',
              textAlign: 'center' as const,
              lineHeight: 1,
            }}
          >
            2026
          </h1>
        </div>
      </div>
    </div>
  );
}