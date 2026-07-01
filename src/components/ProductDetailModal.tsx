import React, { useState, useEffect } from 'react';
import { Product, ProductColor, ProductOption, CartItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, Shield, Star, CheckCircle, Flame, Truck, RefreshCw } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product;
  initialColor?: ProductColor;
  onClose: () => void;
  onAddToCart: (item: Omit<CartItem, 'cartId'>) => void;
}

export default function ProductDetailModal({
  product,
  initialColor,
  onClose,
  onAddToCart
}: ProductDetailModalProps) {
  const [selectedColor, setSelectedColor] = useState<ProductColor>(initialColor || product.colors[0]);
  const [selectedOption, setSelectedOption] = useState<ProductOption>(product.options[0]);
  const [addCarePlus, setAddCarePlus] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  // Sync color selection when initialColor changes
  useEffect(() => {
    if (initialColor) {
      setSelectedColor(initialColor);
    }
  }, [initialColor, product]);

  // Recalculate dynamic total price
  const basePrice = product.basePrice;
  const optionDelta = selectedOption ? selectedOption.priceDelta : 0;
  const carePlusDelta = addCarePlus ? (product.category === 'phone' ? 99 : 49) : 0;
  const totalPrice = basePrice + optionDelta + carePlusDelta;

  const handleAddClick = () => {
    setAddedAnimation(true);

    const optionFinal: ProductOption = {
      name: selectedOption.name + (addCarePlus ? ' + macmac Care+' : ''),
      priceDelta: optionDelta + carePlusDelta
    };

    onAddToCart({
      product,
      selectedColor,
      selectedOption: optionFinal,
      quantity: 1,
      unitPrice: totalPrice
    });

    setTimeout(() => {
      setAddedAnimation(false);
      onClose();
    }, 1000);
  };

  // Get matching product emoji/icon representation
  const getProductGraphic = () => {
    if (product.id === 'macmac-phone-ultra') {
      const colors = ['🪐', '⬛', '🟡', '🔵'];
      const index = product.colors.findIndex((c) => c.name === selectedColor.name);
      return colors[index >= 0 ? index : 0];
    } else if (product.id === 'macmac-phone-air') {
      const colors = ['🖤', '⚪', '🌸', '🌿'];
      const index = product.colors.findIndex((c) => c.name === selectedColor.name);
      return colors[index >= 0 ? index : 0];
    } else if (product.id === 'macmac-sound-max') {
      const colors = ['🎧', '💿', '🔵', '🟢'];
      const index = product.colors.findIndex((c) => c.name === selectedColor.name);
      return colors[index >= 0 ? index : 0];
    } else {
      const colors = ['🤍', '🖤', '💜'];
      const index = product.colors.findIndex((c) => c.name === selectedColor.name);
      return colors[index >= 0 ? index : 0];
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-end p-0 md:p-4">
      {/* Absolute overlay click to dismiss */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Slide-over Configurator Panel */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className="relative z-10 w-full max-w-2xl bg-white text-neutral-900 h-full md:h-[95vh] md:rounded-3xl shadow-2xl flex flex-col justify-between overflow-hidden"
      >
        
        {/* Top Header */}
        <div className="p-6 border-b border-neutral-100 flex justify-between items-center bg-white/90 sticky top-0 z-10">
          <div>
            <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block">Sozlash paneli</span>
            <h3 className="text-xl font-bold tracking-tight text-neutral-900">Qurilmangizni moslashtiring</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-full transition-colors text-neutral-500 hover:text-neutral-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-thin">
          
          {/* Main Showcase Hero */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center bg-neutral-50 rounded-2xl p-6 border border-neutral-100">
            <div className="col-span-2 flex flex-col items-center justify-center relative aspect-square bg-white rounded-xl border border-neutral-100 overflow-hidden">
              {selectedColor.imageUrl ? (
                <img
                  src={selectedColor.imageUrl}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain p-4"
                />
              ) : (
                <span className="text-8xl filter drop-shadow-2xl select-none">{getProductGraphic()}</span>
              )}
              <span className="absolute bottom-2 text-[9px] font-mono text-neutral-400 uppercase tracking-widest bg-white/80 px-1.5 py-0.5 rounded backdrop-blur-xs">
                {selectedColor.name}
              </span>
            </div>
            <div className="col-span-3">
              <span className="text-xs font-bold text-cyan-600 bg-cyan-50 px-2 py-0.5 rounded font-mono uppercase">
                {product.category === 'phone' ? 'Phone Series' : 'Sound Series'}
              </span>
              <h4 className="text-xl font-black mt-2 tracking-tight">{product.name}</h4>
              <p className="text-xs text-neutral-500 mt-1 leading-relaxed">{product.description}</p>
              
              <div className="flex items-center gap-1.5 mt-3">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span className="text-xs font-bold">{product.rating}</span>
                <span className="text-[10px] text-neutral-400">({product.reviewCount} ta baholash)</span>
              </div>
            </div>
          </div>

          {/* Color swatches selector */}
          <div className="space-y-3">
            <h5 className="text-sm font-semibold tracking-tight text-neutral-800 flex items-center gap-2">
              <span className="w-1.5 h-3 bg-neutral-900 rounded-full" />
              1. Rangni tanlang
            </h5>
            <p className="text-xs text-neutral-400">Taqdim etilgan nozik kosmik tuslar:</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColor(c)}
                  className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                    selectedColor.name === c.name
                      ? 'border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900'
                      : 'border-neutral-200 bg-white hover:border-neutral-300'
                  }`}
                >
                  <span className={`w-4.5 h-4.5 rounded-full shrink-0 ${c.bgClass}`} />
                  <span className="text-xs font-semibold truncate text-neutral-700">{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Capacity/Options selectors */}
          <div className="space-y-3">
            <h5 className="text-sm font-semibold tracking-tight text-neutral-800 flex items-center gap-2">
              <span className="w-1.5 h-3 bg-neutral-900 rounded-full" />
              2. {product.category === 'phone' ? 'Xotira hajmini tanlang' : 'Komplektatsiyani sozlang'}
            </h5>
            <p className="text-xs text-neutral-400">Kundalik ehtiyojlaringizga mos keladigan sig'im:</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {product.options.map((opt) => (
                <button
                  key={opt.name}
                  onClick={() => setSelectedOption(opt)}
                  className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-all ${
                    selectedOption.name === opt.name
                      ? 'border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900'
                      : 'border-neutral-200 bg-white hover:border-neutral-300'
                  }`}
                >
                  <span className="text-xs font-bold text-neutral-900">{opt.name}</span>
                  <span className="text-[10px] font-mono text-neutral-400 mt-1">
                    {opt.priceDelta === 0 ? 'Asosiy narx' : `+$${opt.priceDelta}`}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* macmac Care+ service add-on */}
          <div className="space-y-3">
            <h5 className="text-sm font-semibold tracking-tight text-neutral-800 flex items-center gap-2">
              <span className="w-1.5 h-3 bg-neutral-900 rounded-full" />
              3. macmac Care+ Sug'urtasi (Ixtiyoriy)
            </h5>
            <div
              onClick={() => setAddCarePlus(!addCarePlus)}
              className={`p-4 rounded-xl border flex items-start gap-3.5 cursor-pointer select-none transition-all ${
                addCarePlus ? 'border-cyan-500 bg-cyan-50/20' : 'border-neutral-200 bg-white hover:border-neutral-300'
              }`}
            >
              <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${addCarePlus ? 'bg-cyan-500 text-black' : 'bg-neutral-100 text-neutral-500'}`}>
                <Shield className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-neutral-900">macmac Care+ kafolati</span>
                  <span className="text-xs font-mono font-bold text-cyan-600">
                    +{product.category === 'phone' ? '$99' : '$49'}
                  </span>
                </div>
                <p className="text-[11px] text-neutral-400 mt-1 leading-relaxed">
                  Tasodifiy shikastlanishlar, batareyani to'liq almashtirish va 24/7 ustuvor qo'llab-quvvatlash xizmati bilan qurilmangiz xavfsizligini 2 yil davomida kafolatlang.
                </p>
              </div>
            </div>
          </div>

          {/* Delivery & Warranty perks info bar */}
          <div className="grid grid-cols-3 gap-3 border-t border-neutral-100 pt-6">
            <div className="flex flex-col items-center text-center p-2.5 rounded-xl bg-neutral-50 border border-neutral-100/50">
              <Truck className="w-5 h-5 text-neutral-600" />
              <span className="text-[10px] font-bold text-neutral-700 mt-1.5">Tekis Yetkazish</span>
              <span className="text-[9px] text-neutral-400 mt-0.5">O'zbekiston bo'ylab</span>
            </div>
            <div className="flex flex-col items-center text-center p-2.5 rounded-xl bg-neutral-50 border border-neutral-100/50">
              <RefreshCw className="w-5 h-5 text-neutral-600" />
              <span className="text-[10px] font-bold text-neutral-700 mt-1.5">Kafolatli To'lov</span>
              <span className="text-[9px] text-neutral-400 mt-0.5">14 kun qaytarish</span>
            </div>
            <div className="flex flex-col items-center text-center p-2.5 rounded-xl bg-neutral-50 border border-neutral-100/50">
              <Flame className="w-5 h-5 text-neutral-600" />
              <span className="text-[10px] font-bold text-neutral-700 mt-1.5">Original Mahsulot</span>
              <span className="text-[9px] text-neutral-400 mt-0.5">100% rasmiy litsenziya</span>
            </div>
          </div>

        </div>

        {/* Bottom Total summary and Add button */}
        <div className="p-6 border-t border-neutral-100 bg-neutral-50 flex items-center justify-between gap-4 sticky bottom-0 z-10">
          <div className="flex flex-col">
            <span className="text-xs text-neutral-400 font-mono uppercase tracking-wider">Hisoblangan narx:</span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-3xl font-black text-neutral-900">${totalPrice}</span>
              {optionDelta + carePlusDelta > 0 && (
                <span className="text-xs text-neutral-400 font-mono line-through">${basePrice}</span>
              )}
            </div>
          </div>

          <button
            onClick={handleAddClick}
            disabled={addedAnimation}
            className={`px-8 py-4 rounded-2xl font-bold text-sm tracking-tight flex items-center justify-center gap-2 shrink-0 min-w-44 shadow-lg transition-all ${
              addedAnimation
                ? 'bg-emerald-500 text-white shadow-emerald-500/20'
                : 'bg-neutral-950 hover:bg-neutral-800 text-white shadow-neutral-950/20 active:scale-98'
            }`}
          >
            {addedAnimation ? (
              <>
                <CheckCircle className="w-5 h-5 animate-bounce" />
                <span>Qo'shildi!</span>
              </>
            ) : (
              <span>Savatga qo'shish</span>
            )}
          </button>
        </div>

      </motion.div>
    </div>
  );
}
