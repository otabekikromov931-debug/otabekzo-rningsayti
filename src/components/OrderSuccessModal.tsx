import React, { useState, useEffect } from 'react';
import { OrderDetails } from '../types';
import { motion } from 'motion/react';
import { CheckCircle2, ShieldCheck, Clipboard, Package, Truck, Smile, X, Compass } from 'lucide-react';

interface OrderSuccessModalProps {
  order: OrderDetails;
  onClose: () => void;
}

export default function OrderSuccessModal({ order, onClose }: OrderSuccessModalProps) {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isCopied, setIsCopied] = useState(false);

  const trackingSteps = [
    { label: 'Qabul qilindi', icon: Clipboard, desc: 'Buyurtmangiz tizimda muvaffaqiyatli qabul qilindi.' },
    { label: 'Qadoqlash', icon: Package, desc: 'Do\'konimizda siz tanlagan qurilma sinchkovlik bilan tekshirilib, qadoqlanmoqda.' },
    { label: 'Kuryer yo\'lda', icon: Truck, desc: 'Buyurtmangiz professional kuryerga topshirildi va u hozir manzilingiz tomon harakatlanmoqda.' },
    { label: 'Yetkazib berildi', icon: Smile, desc: 'Mahsulot muvaffaqiyatli topshirildi. macmac oilasiga qo\'shilganingizdan xursandmiz!' }
  ];

  // Auto-advance delivery simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev < 3 ? prev + 1 : prev));
    }, 4500); // automatic step change every 4.5 seconds

    return () => clearInterval(timer);
  }, []);

  const handleCopyId = () => {
    navigator.clipboard.writeText(order.id);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const forceNextStep = () => {
    setCurrentStep((prev) => (prev < 3 ? prev + 1 : prev));
  };

  return (
    <div className="fixed inset-0 bg-neutral-950/80 backdrop-blur-lg z-50 flex items-center justify-center p-4">
      {/* Absolute overlay background click to dismiss */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Main Container */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 210 }}
        className="relative z-10 w-full max-w-xl bg-white text-neutral-900 rounded-3xl p-6 md:p-8 shadow-2xl border border-neutral-100 flex flex-col items-center overflow-hidden"
      >
        {/* Top Dismiss Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 hover:bg-neutral-100 rounded-full text-neutral-400 hover:text-neutral-900 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Icon */}
        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mb-4 animate-bounce">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        {/* Success Headings */}
        <span className="text-[10px] font-mono bg-emerald-500 text-black font-extrabold px-3 py-1 rounded-full uppercase tracking-widest mb-1 shadow-sm">
          Xarid yakunlandi!
        </span>
        <h3 className="text-2xl font-black text-center tracking-tight text-neutral-950">
          Xaridingiz uchun rahmat!
        </h3>
        <p className="text-center text-xs text-neutral-500 mt-2 max-w-sm leading-relaxed">
          Buyurtmangiz tasdiqlandi. Tez orada aloqa operatorimiz siz bilan bog'lanib, yetkazish tafsilotlarini tasdiqlaydi.
        </p>

        {/* Tracking Code and Barcode Box */}
        <div className="w-full bg-neutral-50 rounded-2xl p-5 border border-neutral-100/80 my-6 text-center space-y-4">
          <div className="flex justify-between items-center bg-white border border-neutral-100 px-4 py-2.5 rounded-xl">
            <span className="text-xs font-mono text-neutral-400 uppercase">Buyurtma ID</span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-bold text-neutral-900">{order.id}</span>
              <button
                onClick={handleCopyId}
                className="text-[10px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 px-2 py-1 rounded font-bold transition-all"
              >
                {isCopied ? 'Nusxalandi!' : 'Nusxa olish'}
              </button>
            </div>
          </div>

          {/* Real Barcode representation using simple styled HTML lines */}
          <div className="flex flex-col items-center space-y-1">
            <div className="flex items-center justify-center gap-0.5 h-10 w-44">
              {[1,3,1,2,4,1,2,1,3,2,1,4,1,3,2,1,2,3,1,4,1,2,1,3].map((w, idx) => (
                <div
                  key={idx}
                  className="bg-neutral-950 h-full"
                  style={{ width: `${w * 0.75}px` }}
                />
              ))}
            </div>
            <span className="text-[9px] font-mono text-neutral-400 tracking-widest uppercase">
              * {order.id} *
            </span>
          </div>
        </div>

        {/* Live Delivery Status tracker */}
        <div className="w-full space-y-5">
          <div className="flex justify-between items-center">
            <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-cyan-500" /> Yetkazish Statusi (Jonli):
            </h4>
            
            {/* Advance simulation trigger */}
            {currentStep < 3 && (
              <button
                onClick={forceNextStep}
                className="text-[10px] font-bold text-cyan-600 hover:text-cyan-800 bg-cyan-50 px-2 py-1 rounded transition-colors"
              >
                Kuryerni tezlashtirish ⚡
              </button>
            )}
          </div>

          {/* Graphical Step nodes */}
          <div className="grid grid-cols-4 gap-2 relative">
            {/* Background connection bar */}
            <div className="absolute top-4 left-[12.5%] right-[12.5%] h-0.5 bg-neutral-100 z-0">
              <motion.div
                className="h-full bg-emerald-500"
                initial={{ width: '0%' }}
                animate={{ width: `${(currentStep / 3) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            {trackingSteps.map((step, idx) => {
              const StepIcon = step.icon;
              const isCompleted = idx <= currentStep;
              const isActive = idx === currentStep;

              return (
                <div key={idx} className="flex flex-col items-center z-10 relative">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                      isCompleted
                        ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                        : 'bg-neutral-100 text-neutral-400'
                    } ${isActive ? 'ring-4 ring-emerald-100 scale-105' : ''}`}
                  >
                    <StepIcon className="w-4.5 h-4.5" />
                  </div>
                  <span className={`text-[9px] font-bold mt-2 text-center truncate w-full ${
                    isActive ? 'text-emerald-600 font-black scale-102' : isCompleted ? 'text-neutral-800' : 'text-neutral-400'
                  }`}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Current Step active description block */}
          <div className="bg-neutral-50 rounded-xl p-3 border border-neutral-100 flex gap-3 items-start min-h-16">
            <span className="text-lg">📦</span>
            <div className="text-[11px] leading-relaxed">
              <span className="font-bold text-neutral-800 uppercase block mb-0.5">
                {trackingSteps[currentStep].label} bosqichi:
              </span>
              <p className="text-neutral-500 font-normal">
                {trackingSteps[currentStep].desc}
              </p>
            </div>
          </div>
        </div>

        {/* Footer close button */}
        <button
          onClick={onClose}
          className="w-full mt-6 py-3.5 bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-bold rounded-2xl transition-all shadow-md active:scale-98"
        >
          Xaridlarni yakunlash
        </button>

        {/* Security / Quality lock badge */}
        <div className="flex items-center gap-1 text-[10px] font-mono text-neutral-400 mt-4 uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>Kafolatlangan original macmac xavfsizlik kaliti</span>
        </div>

      </motion.div>
    </div>
  );
}
