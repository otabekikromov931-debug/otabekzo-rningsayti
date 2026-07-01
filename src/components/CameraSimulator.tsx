import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, ZoomIn, ZoomOut, RefreshCw, Sparkles, Image as ImageIcon, CheckCircle, Info } from 'lucide-react';

interface CapturedPhoto {
  id: string;
  timestamp: string;
  zoom: string;
  focalLength: string;
  imgUrl: string; // inline data or description
  subject: string;
}

export default function CameraSimulator() {
  const [zoom, setZoom] = useState<'0.5x' | '1x' | '2x' | '5x'>('1x');
  const [isFlashActive, setIsFlashActive] = useState(false);
  const [gallery, setGallery] = useState<CapturedPhoto[]>([
    {
      id: 'pre-1',
      timestamp: '12:45',
      zoom: '5x',
      focalLength: '120mm',
      imgUrl: '🦅',
      subject: 'Burgut parvozi'
    },
    {
      id: 'pre-2',
      timestamp: '12:44',
      zoom: '0.5x',
      focalLength: '13mm',
      imgUrl: '🌄',
      subject: 'Keng tog\' vodiysi'
    }
  ]);
  const [lastNotification, setLastNotification] = useState<string | null>(null);

  // Specifications based on zoom level
  const zoomSpecs = {
    '0.5x': { focal: '13mm', aperture: 'f/2.2', label: 'Ultra Keng Burchak', subject: 'Butun manzara va uzoq havo shari' },
    '1x': { focal: '24mm', aperture: 'f/1.78', label: 'Asosiy Ob\'yektiv', subject: 'Tog\' etagidagi ko\'l va mo\'jazgina uycha' },
    '2x': { focal: '48mm', aperture: 'f/1.78', label: 'Portret Ob\'yektiv', subject: 'Uycha va uning yonidagi archa daraxti' },
    '5x': { focal: '120mm', aperture: 'f/2.8', label: 'Telephoto Superzoom', subject: 'Archada o\'tirgan yovvoyi burgut va uning patlari' }
  };

  const handleCapture = () => {
    setIsFlashActive(true);
    
    // Simulate camera shutter sound
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch (e) {}

    setTimeout(() => {
      setIsFlashActive(false);
      const newPhoto: CapturedPhoto = {
        id: `photo-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
        zoom: zoom,
        focalLength: zoomSpecs[zoom].focal,
        imgUrl: zoom === '0.5x' ? '🌄' : zoom === '1x' ? '🏡' : zoom === '2x' ? '🌲' : '🦅',
        subject: zoomSpecs[zoom].subject
      };
      setGallery((prev) => [newPhoto, ...prev]);
      setLastNotification(`Rasm saqlandi: ${zoomSpecs[zoom].focal} ${zoomSpecs[zoom].label}!`);
      setTimeout(() => setLastNotification(null), 3000);
    }, 150);
  };

  // SVG Render parameters based on zoom level for vector transitions
  const getTransformStyle = () => {
    switch (zoom) {
      case '0.5x':
        return { scale: 1, x: 0, y: 0 };
      case '1x':
        return { scale: 1.8, x: -10, y: -10 };
      case '2x':
        return { scale: 3.2, x: -35, y: -20 };
      case '5x':
        return { scale: 7.5, x: -115, y: -45 };
      default:
        return { scale: 1.8, x: 0, y: 0 };
    }
  };

  return (
    <div className="bg-neutral-900 text-white rounded-3xl border border-neutral-800 p-6 md:p-8 overflow-hidden relative">
      <div className="flex flex-col lg:flex-row gap-8 items-center">
        
        {/* Left Side: Interactive Simulated Viewport */}
        <div className="w-full lg:w-3/5 flex flex-col">
          {/* Main Viewport Container */}
          <div className="relative aspect-4/3 w-full bg-black rounded-2xl overflow-hidden border border-neutral-800">
            
            {/* Infinite Vector Scenic World in SVG */}
            <motion.div
              className="w-full h-full origin-center"
              animate={getTransformStyle()}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            >
              <svg viewBox="0 0 400 300" className="w-full h-full select-none">
                {/* Sky and sun */}
                <rect width="400" height="300" fill="#0A0F24" />
                <defs>
                  <radialGradient id="skyGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#2E1B4E" />
                    <stop offset="100%" stopColor="#0B0914" />
                  </radialGradient>
                </defs>
                <rect width="400" height="300" fill="url(#skyGrad)" />
                
                {/* Glowing Sun / Sunset Orb */}
                <circle cx="200" cy="160" r="50" fill="#FF5E62" opacity="0.8" />
                <circle cx="200" cy="160" r="30" fill="#FF9966" />

                {/* Stars/Dust (Distant 0.5x) */}
                <circle cx="50" cy="50" r="1" fill="#FFF" opacity="0.5" />
                <circle cx="120" cy="30" r="1.5" fill="#FFF" opacity="0.8" />
                <circle cx="280" cy="40" r="0.8" fill="#FFF" opacity="0.6" />
                <circle cx="350" cy="70" r="1.2" fill="#FFF" opacity="0.4" />

                {/* Distant mountains */}
                <polygon points="0,180 80,100 170,180" fill="#1C1434" />
                <polygon points="120,180 220,70 320,180" fill="#1F133A" />
                <polygon points="260,180 340,110 400,180" fill="#1A1435" />

                {/* Midground Lake / Water */}
                <rect x="0" y="175" width="400" height="125" fill="#111B35" />
                <ellipse cx="200" cy="200" rx="150" ry="20" fill="#16274B" opacity="0.6" />

                {/* Left bank trees (0.5x focus) */}
                <polygon points="30,210 20,170 40,170" fill="#152F37" />
                <polygon points="30,220 15,185 45,185" fill="#1E3F49" />
                
                {/* Right bank hills and Cabin (1x & 2x focus) */}
                <polygon points="210,220 280,160 350,220" fill="#12251D" />
                
                {/* Small Cabin */}
                <rect x="245" y="180" width="30" height="20" fill="#5C2D25" />
                <polygon points="240,180 260,165 280,180" fill="#AA4534" />
                <rect x="250" y="190" width="6" height="10" fill="#FFAE57" /> {/* Warm glowing window */}
                <rect x="264" y="185" width="6" height="6" fill="#FFAE57" />

                {/* Pine tree next to Cabin (2x focus) */}
                <polygon points="285,200 275,170 295,170" fill="#0C291A" />
                <polygon points="285,185 278,160 292,160" fill="#113F27" />
                <rect x="283" y="200" width="4" height="10" fill="#3D1D16" />

                {/* Majestic Eagle/Bird on tree top (5x focus) */}
                {/* Base tree */}
                <line x1="285" y1="160" x2="285" y2="150" stroke="#113F27" strokeWidth="2" />
                {/* Eagle body */}
                <ellipse cx="285" cy="148" rx="3" ry="5" fill="#EAEAEA" />
                <polygon points="283,149 285,155 287,149" fill="#FFA500" /> {/* beak */}
                <ellipse cx="285" cy="144" rx="2" ry="2" fill="#FFFFFF" /> {/* eagle white head */}
                {/* Golden eyes */}
                <circle cx="284" cy="144" r="0.4" fill="#FFA500" />
                {/* Wings tucked */}
                <path d="M 282,146 Q 280,150 284,152 Z" fill="#4B382A" />
                <path d="M 288,146 Q 290,150 286,152 Z" fill="#4B382A" />

                {/* Hot air balloon in distant sky (0.5x scenery helper) */}
                <path d="M 90,60 Q 80,40 100,40 Q 110,60 90,60 Z" fill="#E15C64" />
                <rect x="92" y="63" width="4" height="4" fill="#FFAE57" />
                <line x1="91" y1="60" x2="93" y2="63" stroke="#FFF" strokeWidth="0.5" />
                <line x1="97" y1="60" x2="95" y2="63" stroke="#FFF" strokeWidth="0.5" />

                {/* Dynamic water reflection ripples */}
                <line x1="160" y1="195" x2="240" y2="195" stroke="#FFAE57" strokeWidth="1" opacity="0.5" />
                <line x1="180" y1="205" x2="220" y2="205" stroke="#FF5E62" strokeWidth="1" opacity="0.4" />
                <line x1="140" y1="215" x2="260" y2="215" stroke="#16274B" strokeWidth="2" />
              </svg>
            </motion.div>

            {/* Viewport UI Overlays */}
            <div className="absolute inset-0 pointer-events-none p-4 flex flex-col justify-between">
              {/* Top Bar: Telemetry */}
              <div className="flex justify-between items-center text-xs font-mono bg-black/55 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-neutral-300">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  <span>LIVE VIEW</span>
                </div>
                <div className="flex gap-4">
                  <span>RAW 12-bit</span>
                  <span>{zoomSpecs[zoom].focal}</span>
                  <span>{zoomSpecs[zoom].aperture}</span>
                </div>
              </div>

              {/* Grid Lines Overlay */}
              <div className="absolute inset-0 border border-white/5 grid grid-cols-3 grid-rows-3 pointer-events-none">
                <div className="border-r border-b border-white/10" />
                <div className="border-r border-b border-white/10" />
                <div className="border-b border-white/10" />
                <div className="border-r border-b border-white/10" />
                <div className="border-r border-b border-white/10" />
                <div className="border-b border-white/10" />
              </div>

              {/* Focus Ring in center */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 border border-cyan-400/50 rounded-full flex items-center justify-center pointer-events-none">
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
              </div>

              {/* Bottom bar inside viewport: Current focal and lens type */}
              <div className="flex justify-center">
                <span className="bg-black/60 backdrop-blur-md text-[10px] font-mono px-2.5 py-1 rounded-full text-cyan-400 uppercase tracking-widest border border-cyan-500/25">
                  {zoomSpecs[zoom].label}
                </span>
              </div>
            </div>

            {/* Full-Screen Shutter Flash Effect */}
            <AnimatePresence>
              {isFlashActive && (
                <motion.div
                  className="absolute inset-0 bg-white z-55"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.1 }}
                />
              )}
            </AnimatePresence>
          </div>

          {/* Zoom Dial selectors */}
          <div className="flex justify-center gap-3 mt-4">
            {(['0.5x', '1x', '2x', '5x'] as const).map((z) => (
              <button
                key={z}
                onClick={() => setZoom(z)}
                className={`w-12 h-12 rounded-full font-mono text-sm font-semibold transition-all flex items-center justify-center ${
                  zoom === z
                    ? 'bg-cyan-500 text-black scale-110 shadow-lg shadow-cyan-500/20'
                    : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white'
                }`}
              >
                {z}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Description and Gallery */}
        <div className="w-full lg:w-2/5 flex flex-col gap-5">
          <div>
            <div className="flex items-center gap-1.5 text-cyan-400 font-mono text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> Telephoto Pro Simulyator
            </div>
            <h4 className="text-xl font-medium tracking-tight text-white mt-1">
              macmac Phone Ultra Kamerasi
            </h4>
            <p className="text-sm text-neutral-400 mt-2 leading-relaxed">
              Bizning eng mukammal uch kerali datchigimiz optik masshtablashning yangi cho'qqisi. Masshtab dialini bosing va <strong>120mm super-telephoto</strong> yordamida uzoqdagi detal qanchalik tiniq suratga olinishini ko'ring.
            </p>
          </div>

          {/* Active Zoom Target Description */}
          <div className="bg-neutral-950/80 rounded-xl p-3 border border-neutral-800/80 flex items-start gap-3">
            <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div className="text-xs">
              <span className="font-semibold text-white uppercase block mb-1">
                Ob'yektiv Focus: {zoomSpecs[zoom].label} ({zoomSpecs[zoom].focal})
              </span>
              <p className="text-neutral-400">
                Fokusdagi ob'yekt: <span className="text-cyan-400">{zoomSpecs[zoom].subject}</span>. {zoomSpecs[zoom].aperture} yorug'lik o'tkazuvchanligi bilan tunggi suratlarda tengsiz natija beradi.
              </p>
            </div>
          </div>

          {/* Shutter capture trigger button */}
          <button
            onClick={handleCapture}
            className="w-full py-4 bg-white hover:bg-neutral-100 text-black rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-98 shadow-lg shadow-white/5"
          >
            <Camera className="w-5 h-5" />
            <span>Suratga olish</span>
          </button>

          {/* Saved Gallery Preview with Toast */}
          <div className="border-t border-neutral-800 pt-4 relative">
            <div className="flex justify-between items-center mb-3">
              <h5 className="text-xs font-mono text-neutral-400 flex items-center gap-1.5 uppercase">
                <ImageIcon className="w-3.5 h-3.5" /> Tasvirlar galereyasi ({gallery.length})
              </h5>
            </div>

            {/* Notification alert */}
            <AnimatePresence>
              {lastNotification && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute bottom-20 left-0 right-0 bg-cyan-500 text-black font-semibold text-xs py-2 px-3 rounded-lg flex items-center gap-1.5 shadow-lg"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>{lastNotification}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-neutral-800">
              {gallery.map((item) => (
                <div
                  key={item.id}
                  className="bg-neutral-950 border border-neutral-800 rounded-lg p-2 flex flex-col items-center justify-between w-24 shrink-0 hover:border-neutral-700 transition-colors"
                >
                  <span className="text-3xl filter drop-shadow">{item.imgUrl}</span>
                  <div className="text-[10px] text-center font-mono mt-1 w-full truncate text-neutral-400">
                    <span className="font-semibold text-white block">{item.zoom}</span>
                    <span>{item.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
