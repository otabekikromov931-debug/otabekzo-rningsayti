import React, { useState } from 'react';
import { PRODUCTS } from '../data';
import { Product } from '../types';
import { ArrowLeftRight, Check, Star, AlertCircle, ShoppingCart } from 'lucide-react';

interface ComparisonToolProps {
  onBuyProduct: (product: Product) => void;
}

export default function ComparisonTool({ onBuyProduct }: ComparisonToolProps) {
  const [productAId, setProductAId] = useState<string>('macmac-phone-ultra');
  const [productBId, setProductBId] = useState<string>('macmac-phone-air');

  const productA = PRODUCTS.find((p) => p.id === productAId) || PRODUCTS[0];
  const productB = PRODUCTS.find((p) => p.id === productBId) || PRODUCTS[1];

  // Combine specs to compare
  const allSpecLabels = Array.from(
    new Set([
      ...productA.specs.map((s) => s.label),
      ...productB.specs.map((s) => s.label)
    ])
  );

  return (
    <div className="bg-white text-neutral-900 rounded-3xl border border-neutral-200 p-6 md:p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-neutral-100 rounded-lg text-neutral-900">
          <ArrowLeftRight className="w-5 h-5" />
        </div>
        <div>
          <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider">Taqoslash burchagi</span>
          <h3 className="text-2xl font-bold tracking-tight text-neutral-900">Modellarni Taqoslash</h3>
        </div>
      </div>

      <p className="text-sm text-neutral-600 mb-8 max-w-2xl">
        Ehtiyojlaringizga mos keladigan qurilmani tanlang. Istalgan ikkita telefon yoki quloqchin modelini yonma-yon qo'yib, narx va texnik parametrlarini solishtiring.
      </p>

      {/* Selectors and Headers */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 items-start border-b border-neutral-100 pb-8">
        {/* Helper Col - hidden on small */}
        <div className="hidden md:flex flex-col h-full justify-end pb-2">
          <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest">Modelni tanlang:</span>
        </div>

        {/* Product A Selector */}
        <div className="flex flex-col gap-3">
          <select
            value={productAId}
            onChange={(e) => setProductAId(e.target.value)}
            className="w-full p-3 rounded-xl border border-neutral-200 text-sm font-semibold bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-black"
          >
            {PRODUCTS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <div className="bg-neutral-50 rounded-2xl p-4 border border-neutral-100 flex flex-col items-center text-center mt-2">
            <span className="text-[10px] font-mono bg-neutral-900 text-white px-2 py-0.5 rounded-full uppercase mb-2 tracking-widest">
              {productA.category === 'phone' ? 'Smartfon' : 'Quloqchin'}
            </span>
            <h4 className="font-bold text-base text-neutral-900">{productA.name}</h4>
            <span className="text-sm text-neutral-500 mt-1">{productA.tagline}</span>
            <span className="text-lg font-bold mt-3 text-neutral-950">${productA.basePrice}</span>
            <button
              onClick={() => onBuyProduct(productA)}
              className="mt-4 px-4 py-2 bg-neutral-950 hover:bg-neutral-800 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 transition-all"
            >
              <ShoppingCart className="w-3.5 h-3.5" /> Sotib olish
            </button>
          </div>
        </div>

        {/* Product B Selector */}
        <div className="flex flex-col gap-3">
          <select
            value={productBId}
            onChange={(e) => setProductBId(e.target.value)}
            className="w-full p-3 rounded-xl border border-neutral-200 text-sm font-semibold bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-black"
          >
            {PRODUCTS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <div className="bg-neutral-50 rounded-2xl p-4 border border-neutral-100 flex flex-col items-center text-center mt-2">
            <span className="text-[10px] font-mono bg-neutral-900 text-white px-2 py-0.5 rounded-full uppercase mb-2 tracking-widest">
              {productB.category === 'phone' ? 'Smartfon' : 'Quloqchin'}
            </span>
            <h4 className="font-bold text-base text-neutral-900">{productB.name}</h4>
            <span className="text-sm text-neutral-500 mt-1">{productB.tagline}</span>
            <span className="text-lg font-bold mt-3 text-neutral-950">${productB.basePrice}</span>
            <button
              onClick={() => onBuyProduct(productB)}
              className="mt-4 px-4 py-2 bg-neutral-950 hover:bg-neutral-800 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 transition-all"
            >
              <ShoppingCart className="w-3.5 h-3.5" /> Sotib olish
            </button>
          </div>
        </div>
      </div>

      {/* Category Check Warning */}
      {productA.category !== productB.category && (
        <div className="my-6 p-4 rounded-xl bg-amber-50 border border-amber-100 text-amber-800 flex items-center gap-2.5 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Siz smartfonni quloqchin bilan taqqoslamoqdasiz. To'liq texnik moslik uchun bir xil toifadagi qurilmalarni tanlashni tavsiya etamiz!</span>
        </div>
      )}

      {/* Specifications Grid Table */}
      <div className="space-y-6 mt-8">
        <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-widest border-b border-neutral-100 pb-2">Texnik Parametrlar</h4>
        
        {allSpecLabels.map((label) => {
          const specA = productA.specs.find((s) => s.label === label);
          const specB = productB.specs.find((s) => s.label === label);

          return (
            <div key={label} className="grid grid-cols-2 md:grid-cols-3 gap-6 py-2 border-b border-neutral-100/50 text-sm">
              <span className="col-span-2 md:col-span-1 font-mono text-xs text-neutral-400 uppercase self-center">
                {label}
              </span>
              <div className="flex items-start gap-2">
                <span className="text-neutral-800 font-medium">{specA?.value || '—'}</span>
                {specA && label === 'Chip' && productA.id.includes('ultra') && (
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0 mt-0.5" />
                )}
              </div>
              <div className="flex items-start gap-2">
                <span className="text-neutral-800 font-medium">{specB?.value || '—'}</span>
                {specB && label === 'Chip' && productB.id.includes('ultra') && (
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0 mt-0.5" />
                )}
              </div>
            </div>
          );
        })}

        {/* Color Options comparison */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 py-2 border-b border-neutral-100/50 text-sm">
          <span className="col-span-2 md:col-span-1 font-mono text-xs text-neutral-400 uppercase self-center">
            Rang Tanlovlari
          </span>
          <div className="flex gap-1.5 flex-wrap">
            {productA.colors.map((c) => (
              <span
                key={c.name}
                className="inline-flex items-center gap-1 bg-neutral-100 text-neutral-800 text-xs px-2 py-1 rounded-full font-medium"
              >
                <span className={`w-2.5 h-2.5 rounded-full ${c.bgClass}`} />
                {c.name}
              </span>
            ))}
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {productB.colors.map((c) => (
              <span
                key={c.name}
                className="inline-flex items-center gap-1 bg-neutral-100 text-neutral-800 text-xs px-2 py-1 rounded-full font-medium"
              >
                <span className={`w-2.5 h-2.5 rounded-full ${c.bgClass}`} />
                {c.name}
              </span>
            ))}
          </div>
        </div>

        {/* Core Features comparison */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 py-2 text-sm">
          <span className="col-span-2 md:col-span-1 font-mono text-xs text-neutral-400 uppercase">
            Asosiy Imkoniyatlar
          </span>
          <div className="space-y-2">
            {productA.features.map((feat, idx) => (
              <div key={idx} className="flex gap-1.5 items-start text-xs text-neutral-600">
                <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            {productB.features.map((feat, idx) => (
              <div key={idx} className="flex gap-1.5 items-start text-xs text-neutral-600">
                <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
