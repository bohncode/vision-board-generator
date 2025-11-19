# Neuro-Vision 2026

A scientific vision board generator that programs your Reticular Activating System (RAS) through emotion-triggered imagery.

## 🎯 Features

- **Flexible Upload**: Choose 5-7 life areas from Health, Relationships, Career, Finances, Spiritual, Travel, and Lifestyle
- **Dynamic Grid Layouts**: Automatically arranges images based on count (5/6/7 images)
- **Apple-Inspired Design**: Minimal, monochrome interface with blue accent
- **Mobile Wallpaper Format**: Generates 1080x1920 PNG perfect for phone backgrounds
- **One-Click Download**: Simple, fast generation with html2canvas

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
npm start
```

## 📦 Deploy to Vercel (Recommended)

### Option A: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Option B: GitHub + Vercel Dashboard

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/neuro-vision-2026.git
   git push -u origin main
   ```

2. **Deploy via Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Vercel auto-detects Next.js (no config needed)
   - Click "Deploy"

3. **Done!** Your app will be live at `https://neuro-vision-2026.vercel.app`

## 🎨 How It Works

1. **Upload Phase**: Select 5-7 images (one per life area)
2. **Counter Updates**: Shows progress (e.g., "5 of 5 minimum")
3. **Generate Button**: Appears when minimum threshold is met
4. **Download**: Click to generate and download 1080x1920 PNG wallpaper

## 🧠 The Science

**RAS (Reticular Activating System) Theory:**
- The RAS filters 99% of sensory input
- To reprogram it, combine **visuals + strong emotion**
- Vision boards create pattern-matching triggers
- Your brain begins noticing opportunities aligned with images

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Canvas Rendering**: html2canvas
- **Language**: TypeScript

## 📂 Project Structure

```
neuro-vision-2026/
├── app/
│   ├── components/
│   │   ├── ImageUploadCard.tsx    # Upload card component
│   │   └── VisionBoardPreview.tsx # Hidden canvas for rendering
│   ├── lib/
│   │   └── constants.ts           # Life areas & types
│   ├── globals.css                # Global styles
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Main page
├── public/                        # Static assets
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

## 🎯 Life Areas

1. **Health** - Physical vitality & fitness
2. **Relationships** - Romantic, family & friendships
3. **Career** - Professional growth & purpose
4. **Finances** - Wealth & abundance
5. **Spiritual** - Inner peace & connection
6. **Travel** - Adventure & exploration
7. **Lifestyle** - Material goals & experiences

## ⚙️ Configuration

### Change Life Areas

Edit `app/lib/constants.ts`:

```typescript
export const LIFE_AREAS = [
  { id: 'custom', label: 'Custom Area' },
  // ... add/remove areas
];
```

### Adjust Image Requirements

In `app/lib/constants.ts`:

```typescript
export const MIN_IMAGES = 5; // Minimum required
export const MAX_IMAGES = 7; // Maximum allowed
```

### Customize Colors

In `tailwind.config.js`:

```javascript
colors: {
  blue: {
    500: '#007AFF', // Change accent color
  },
}
```

## 🐛 Troubleshooting

**Issue**: Images not rendering in download
- **Fix**: Ensure images are from allowed CORS origins
- **Workaround**: Use locally uploaded files (not external URLs)

**Issue**: Text overlay not legible
- **Fix**: Adjust shadow values in `VisionBoardPreview.tsx`

**Issue**: Layout breaks with certain image counts
- **Fix**: Verify grid logic in `getGridStyle()` function

## 📄 License

MIT License - Feel free to use for personal or commercial projects.

## 🙏 Credits

Built with the Lean Startup methodology - ship fast, validate, iterate.

---

**Made with 🧠 by Grant Bohn | [@propmptooor](https://twitter.com/propmptooor)**
