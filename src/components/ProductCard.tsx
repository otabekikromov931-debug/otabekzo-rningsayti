import React, { useState } from 'react';
import { Product, ProductColor } from '../types';
import { motion } from 'motion/react';
import { Star, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product, initialColor: ProductColor) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  const [activeColor, setActiveColor] = useState<ProductColor>(product.colors[0]);

  // Map product emoji/graphics depending on product ID and color index
  const getProductGraphic = () => {
    if (product.id === 'macmac-phone-ultra') {
      const colors = ['🪐', '⬛', '🟡', '🔵'];
      const index = product.colors.findIndex((c) => c.name === activeColor.name);
      return colors[index >= 0 ? index : 0];
    } else if (product.id === 'macmac-phone-air') {
      const colors = ['🖤', '⚪', '🌸', '🌿'];
      const index = product.colors.findIndex((c) => c.name === activeColor.name);
      return colors[index >= 0 ? index : 0];
    } else if (product.id === 'macmac-sound-max') {
      const colors = ['🎧', '💿', '🔵', '🟢'];
      const index = product.colors.findIndex((c) => c.name === activeColor.name);
      return colors[index >= 0 ? index : 0];
    } else {
      const colors = ['🤍', '🖤', '💜'];
      const index = product.colors.findIndex((c) => c.name === activeColor.name);
      return colors[index >= 0 ? index : 0];
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4 }}
      className="bg-neutral-50 rounded-3xl p-6 border border-neutral-100 flex flex-col justify-between h-full relative group hover:shadow-xl hover:shadow-neutral-200/50 transition-shadow"
    >
      {/* Absolute top badge for new arrivals */}
      {product.isNew && (
        <span className="absolute top-6 left-6 text-[10px] font-mono bg-cyan-500 text-black font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
          Yangi
        </span>
      )}

      <div>
        {/* Product Meta Category */}
        <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block mb-1">
          {product.category === 'phone' ? 'Smartfon' : 'Simsiz Quloqchin'}
        </span>

        {/* Product Heading */}
        <h4 className="text-2xl font-bold tracking-tight text-neutral-900 group-hover:text-cyan-600 transition-colors">
          {product.name}
        </h4>
        <p className="text-sm text-neutral-500 mt-1.5 line-clamp-2 h-10 font-normal">
          {product.tagline}
        </p>

        {/* Dynamic Big Interactive Graphic representer */}
        <div className="my-8 aspect-square rounded-2xl bg-white border border-neutral-100 flex items-center justify-center relative shadow-sm overflow-hidden group-hover:border-neutral-200 transition-colors">
          {/* Moving background subtle circle color */}
          <div
            className="absolute w-28 h-28 rounded-full blur-2xl opacity-15 transition-colors duration-500"
            style={{ backgroundColor: activeColor.hex }}
          />

          {/* Interactive Graphic */}
          {activeColor.imageUrl ? (
            <motion.img
              key={activeColor.name}
              src={activeColor.imageUrl}
              alt={product.name}
              referrerPolicy="no-referrer"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full object-contain p-4 z-10 relative"
            />
          ) : (
            <motion.span
              key={activeColor.name}
              initial={{ scale: 0.8, opacity: 0, rotate: -15 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="text-8xl filter drop-shadow-xl select-none z-10"
            >
              {getProductGraphic()}
            </motion.span>
          )}

          {/* Active color tag indicator */}
          <span className="absolute bottom-3 text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
            {activeColor.name}
          </span>
        </div>

        {/* Interactive Color Selection Bubbles */}
        <div className="flex gap-2 justify-center mb-6">
          {product.colors.map((c) => (
            <button
              key={c.name}
              onClick={() => setActiveColor(c)}
              className={`w-6 h-6 rounded-full flex items-center justify-center p-0.5 transition-transform ${
                activeColor.name === c.name ? 'scale-120 ring-2 ring-neutral-900 ring-offset-2' : 'hover:scale-110'
              }`}
              title={c.name}
            >
              <span className={`w-full h-full rounded-full ${c.bgClass}`} />
            </button>
          ))}
        </div>

        {/* Technical spec tag summary */}
        <div className="space-y-2 border-t border-b border-neutral-100 py-4 mb-6">
          {product.specs.slice(0, 3).map((s) => (
            <div key={s.label} className="flex gap-2 text-xs">
              <span className="font-mono text-neutral-400 font-semibold w-16 shrink-0">{s.label}:</span>
              <span className="text-neutral-700 truncate">{s.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        {/* Rating and review summary */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-xs font-bold text-neutral-800">{product.rating}</span>
            <span className="text-[10px] text-neutral-400">({product.reviewCount})</span>
          </div>
          <span className="text-sm font-mono text-neutral-400">Boshlanish narxi</span>
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between gap-2 mt-2">
          <div className="flex flex-col">
            <span className="text-xl font-black text-neutral-900">${product.basePrice}</span>
          </div>

          <button
            onClick={() => onSelect(product, activeColor)}
            className="px-5 py-3 bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-bold rounded-2xl flex items-center gap-1.5 transition-all shadow-md group-hover:scale-102"
          >
            <span>Sotib olish</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
