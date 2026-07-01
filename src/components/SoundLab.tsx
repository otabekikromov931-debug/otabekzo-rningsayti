import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Disc, Shield, ShieldAlert, Headphones, Radio, Volume2 } from 'lucide-react';

export default function SoundLab() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAncOn, setIsAncOn] = useState(true);
  const [isSpatialOn, setIsSpatialOn] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState<'chill' | 'bass' | 'nature'>('chill');
  const [spatialAngle, setSpatialAngle] = useState(0);

  // Web Audio API refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const pannerRef = useRef<StereoPannerNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Soundwave visualization states
  const [wavePoints, setWavePoints] = useState<number[]>(Array(40).fill(15));

  // Handle live Web Audio synthesis
  useEffect(() => {
    if (isPlaying) {
      try {
        // Initialize AudioContext
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioContextClass();
        audioCtxRef.current = ctx;

        // Oscillators for ambient pad chord
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        
        // Frequencies based on presets
        if (selectedPreset === 'chill') {
          osc1.frequency.setValueAtTime(110, ctx.currentTime); // A2
          osc2.frequency.setValueAtTime(164.81, ctx.currentTime); // E3
          osc1.type = 'sawtooth';
          osc2.type = 'sine';
        } else if (selectedPreset === 'bass') {
          osc1.frequency.setValueAtTime(55, ctx.currentTime); // A1 (deep bass)
          osc2.frequency.setValueAtTime(82.41, ctx.currentTime); // E2
          osc1.type = 'triangle';
          osc2.type = 'sine';
        } else {
          osc1.frequency.setValueAtTime(220, ctx.currentTime); // A3
          osc2.frequency.setValueAtTime(329.63, ctx.currentTime); // E4
          osc1.type = 'sine';
          osc2.type = 'triangle';
        }

        // Low-pass Filter for ANC simulation
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        // If ANC is on, lowpass filter is set very low (muffled sound), otherwise wider
        filter.frequency.setValueAtTime(isAncOn ? 180 : 1200, ctx.currentTime);
        filter.Q.setValueAtTime(1, ctx.currentTime);

        // Stereo Panner for Spatial Audio simulation
        const panner = ctx.createStereoPanner();
        panner.pan.setValueAtTime(0, ctx.currentTime);

        // Main gain
        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.12, ctx.currentTime); // gentle volume

        // Connect nodes
        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(panner);
        panner.connect(gainNode);
        gainNode.connect(ctx.destination);

        // Start oscillators
        osc1.start();
        osc2.start();

        osc1Ref.current = osc1;
        osc2Ref.current = osc2;
        filterRef.current = filter;
        pannerRef.current = panner;
        gainNodeRef.current = gainNode;

      } catch (err) {
        console.error('Web Audio initialization failed', err);
      }
    } else {
      // Clean up sound nodes
      stopSound();
    }

    return () => {
      stopSound();
    };
  }, [isPlaying, selectedPreset]);

  // Handle real-time ANC filter updates
  useEffect(() => {
    if (filterRef.current && audioCtxRef.current) {
      const targetFreq = isAncOn ? 180 : 1200;
      filterRef.current.frequency.setValueAtTime(targetFreq, audioCtxRef.current.currentTime);
    }
  }, [isAncOn]);

  // Handle spatial audio rotation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && isSpatialOn) {
      interval = setInterval(() => {
        setSpatialAngle((prev) => {
          const next = (prev + 5) % 360;
          const rad = (next * Math.PI) / 180;
          const panVal = Math.sin(rad); // oscillates between -1 and 1
          if (pannerRef.current && audioCtxRef.current) {
            pannerRef.current.pan.setValueAtTime(panVal, audioCtxRef.current.currentTime);
          }
          return next;
        });
      }, 50);
    } else {
      setSpatialAngle(0);
      if (pannerRef.current && audioCtxRef.current) {
        pannerRef.current.pan.setValueAtTime(0, audioCtxRef.current.currentTime);
      }
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, isSpatialOn]);

  // Clean up Web Audio API
  const stopSound = () => {
    try {
      if (osc1Ref.current) osc1Ref.current.stop();
      if (osc2Ref.current) osc2Ref.current.stop();
    } catch (e) {}
    osc1Ref.current = null;
    osc2Ref.current = null;
    filterRef.current = null;
    pannerRef.current = null;
    gainNodeRef.current = null;
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
  };

  // Generate dynamic wave animations
  useEffect(() => {
    let frame: number;
    let tick = 0;

    const updateWaves = () => {
      tick += 1;
      setWavePoints((prev) =>
        prev.map((_, i) => {
          // If not playing, ambient static noise waves
          // If playing and ANC is ON, waves are very small/controlled
          // If playing and ANC is OFF, waves are high amplitude
          let amplitude = 12;
          if (isPlaying) {
            amplitude = isAncOn ? 5 : 32;
          } else {
            amplitude = 4; // micro wave when quiet
          }

          const frequency = 0.15;
          const phaseOffset = i * 0.4;
          const val = 15 + Math.sin(tick * frequency + phaseOffset) * amplitude;
          return Math.max(2, val);
        })
      );
      frame = requestAnimationFrame(updateWaves);
    };

    frame = requestAnimationFrame(updateWaves);
    return () => cancelAnimationFrame(frame);
  }, [isPlaying, isAncOn]);

  return (
    <div className="bg-neutral-950 text-white rounded-3xl border border-neutral-800 p-6 md:p-8 overflow-hidden relative">
      {/* Absolute ambient light leaks */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row gap-8 items-center">
        {/* Left Side: Visualizer and Headphone Status */}
        <div className="w-full lg:w-1/2 flex flex-col items-center justify-center bg-neutral-900/60 rounded-2xl p-6 border border-neutral-800 relative">
          <div className="text-center mb-4">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">macmac Lab</span>
            <h3 className="text-xl font-medium tracking-tight mt-1">Interaktiv Akustik Sinov</h3>
          </div>

          {/* Spatial representation */}
          <div className="w-56 h-56 relative flex items-center justify-center mb-6">
            {/* Pulsing ring for Spatial audio */}
            <AnimatePresence>
              {isPlaying && isSpatialOn && (
                <motion.div
                  className="absolute w-full h-full rounded-full border border-dashed border-cyan-500/30"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                />
              )}
            </AnimatePresence>

            {/* Rotating audio beacon when spatial is ON */}
            {isPlaying && isSpatialOn && (
              <motion.div
                className="absolute w-5 h-5 bg-cyan-400 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/40 z-20"
                style={{
                  transform: `rotate(${spatialAngle}deg) translate(105px) rotate(-${spatialAngle}deg)`,
                }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Volume2 className="w-3 h-3 text-black" />
              </motion.div>
            )}

            {/* Inner ring */}
            <div className="absolute w-44 h-44 rounded-full border border-neutral-800 flex items-center justify-center bg-neutral-950/80">
              {/* Headphone SVG Icon with simulated sound fields */}
              <div className="relative flex flex-col items-center">
                <motion.div
                  animate={isPlaying ? { scale: [1, 1.03, 1], y: [0, -3, 0] } : {}}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Headphones className={`w-16 h-16 ${isPlaying ? 'text-cyan-400' : 'text-neutral-600'} transition-colors duration-300`} />
                </motion.div>
                
                <span className="text-[10px] font-mono mt-2 text-neutral-400">
                  {isPlaying ? 'AUDIO ON' : 'STBY'}
                </span>
              </div>
            </div>

            {/* Simulated Waves flowing around headphone */}
            <div className="absolute -bottom-2 flex gap-0.5 justify-center w-full px-4 h-16 items-end pointer-events-none">
              {wavePoints.map((h, idx) => (
                <div
                  key={idx}
                  className={`w-0.5 rounded-full transition-colors duration-300 ${
                    isPlaying
                      ? isAncOn
                        ? 'bg-emerald-400/80' // Small flat green waves for ANC active
                        : 'bg-cyan-400' // Wide cyan active waves
                      : 'bg-neutral-800'
                  }`}
                  style={{ height: `${h * 1.5}px` }}
                />
              ))}
            </div>
          </div>

          {/* Quick Info Bar */}
          <div className="w-full grid grid-cols-2 gap-2 text-center text-xs font-mono text-neutral-400 border-t border-neutral-800/80 pt-4 mt-2">
            <div>
              <span>ANC HOLATI: </span>
              <span className={`font-semibold ${isAncOn ? 'text-emerald-400' : 'text-neutral-500'}`}>
                {isAncOn ? 'FAOL' : 'O\'CHIQ'}
              </span>
            </div>
            <div>
              <span>FAZOVIY OVOZ: </span>
              <span className={`font-semibold ${isSpatialOn ? 'text-cyan-400' : 'text-neutral-500'}`}>
                {isSpatialOn ? 'YOQIQ' : 'ODDIY'}
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Controls */}
        <div className="w-full lg:w-1/2 flex flex-col gap-5">
          <div>
            <h4 className="text-lg font-medium text-white tracking-tight">Quloqchinlarimizni sinab ko'ring</h4>
            <p className="text-sm text-neutral-400 mt-1 leading-relaxed">
              O'rnatilgan audio generatorimiz yordamida haqiqiy simulyatsiyani sinab ko'ring. Dinamiklarimiz chastotasi va gibrid shovqin pasaytirish darajasini o'zingiz boshqaring.
            </p>
          </div>

          {/* Presets */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-neutral-400 flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5" /> AUDIO PRESETLAR:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'chill', label: 'Chill Pad' },
                { id: 'bass', label: 'Deep Bass' },
                { id: 'nature', label: 'Nature Sine' }
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPreset(p.id as any)}
                  className={`py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                    selectedPreset === p.id
                      ? 'bg-white text-black font-semibold'
                      : 'bg-neutral-900 text-neutral-400 hover:bg-neutral-800 hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Toggle Controls */}
          <div className="space-y-3 pt-2">
            {/* ANC Toggle */}
            <div
              onClick={() => setIsAncOn(!isAncOn)}
              className="flex items-center justify-between p-3 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 cursor-pointer select-none transition-all"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${isAncOn ? 'bg-emerald-500/10 text-emerald-400' : 'bg-neutral-800 text-neutral-500'}`}>
                  {isAncOn ? <Shield className="w-5 h-5" /> : <ShieldAlert className="w-5 h-5" />}
                </div>
                <div>
                  <h5 className="text-sm font-medium">Faol Shovqin Bostirish (ANC)</h5>
                  <p className="text-xs text-neutral-400">Atrofdagi keraksiz shovqinlarni 99% gacha bostirish</p>
                </div>
              </div>
              <div className={`w-11 h-6 rounded-full transition-colors relative flex items-center p-0.5 ${isAncOn ? 'bg-emerald-500' : 'bg-neutral-800'}`}>
                <motion.div
                  layout
                  className="w-5 h-5 rounded-full bg-white"
                  animate={{ x: isAncOn ? 20 : 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </div>
            </div>

            {/* Spatial Audio Toggle */}
            <div
              onClick={() => setIsSpatialOn(!isSpatialOn)}
              className="flex items-center justify-between p-3 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 cursor-pointer select-none transition-all"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${isSpatialOn ? 'bg-cyan-500/10 text-cyan-400' : 'bg-neutral-800 text-neutral-500'}`}>
                  <Disc className={`w-5 h-5 ${isSpatialOn && isPlaying ? 'animate-spin' : ''}`} />
                </div>
                <div>
                  <h5 className="text-sm font-medium">3D Spatial Audio (Fazoviy Ovoz)</h5>
                  <p className="text-xs text-neutral-400">Bosh harakatlarini kuzatib boruvchi 360° o'ralgan audio</p>
                </div>
              </div>
              <div className={`w-11 h-6 rounded-full transition-colors relative flex items-center p-0.5 ${isSpatialOn ? 'bg-cyan-500' : 'bg-neutral-800'}`}>
                <motion.div
                  layout
                  className="w-5 h-5 rounded-full bg-white"
                  animate={{ x: isSpatialOn ? 20 : 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </div>
            </div>
          </div>

          {/* Master Play Button */}
          <div className="mt-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`w-full py-4 px-6 rounded-xl flex items-center justify-center gap-3 font-semibold transition-all shadow-lg ${
                isPlaying
                  ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/20'
                  : 'bg-white hover:bg-neutral-100 text-black shadow-white/10'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-5 h-5 fill-current" />
                  <span>Sinovni To'xtatish</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 fill-current" />
                  <span>Sinfoniya Eshitib Ko'rish</span>
                </>
              )}
            </button>
            <p className="text-[11px] text-center text-neutral-500 mt-2 font-mono">
              *Tavsiya: To'liq stereo tajriba uchun quloqchin kiyib sinab ko'ring.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
