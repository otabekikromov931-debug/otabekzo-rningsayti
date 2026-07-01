import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, X, ArrowUpRight, Compass, ShieldCheck } from 'lucide-react';
import { CartItem, Product } from '../types';
import { PRODUCTS } from '../data';

interface NavbarProps {
  cartItems: CartItem[];
  onOpenCart: () => void;
  onSelectProduct: (product: Product) => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

export default function Navbar({
  cartItems,
  onOpenCart,
  onSelectProduct,
  activeSection,
  setActiveSection
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Filter products for interactive search
  const filteredProducts = searchQuery.trim()
    ? PRODUCTS.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.tagline.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsMobileMenuOpen(false);
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const menuItems = [
    { id: 'home', label: 'Asosiy' },
    { id: 'catalog', label: 'Do\'kon' },
    { id: 'soundlab', label: 'Akustika' },
    { id: 'camera', label: 'Kamera' },
    { id: 'compare', label: 'Taqoslash' },
    { id: 'contact', label: 'Aloqa' }
  ];

  return (
    <>
      {/* Sticky blurred glassmorphism Navbar */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-neutral-900/80 backdrop-blur-md border-b border-white/5 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          
          {/* Logo & Brand */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 cursor-pointer group"
          >
            {/* Custom geometric premium logo icon */}
            <div className="w-7 h-7 bg-white text-black rounded-lg flex items-center justify-center font-black text-sm tracking-tighter group-hover:bg-cyan-400 group-hover:scale-102 transition-all">
              m
            </div>
            <span className="font-mono text-base font-black uppercase tracking-widest text-white group-hover:text-cyan-400 transition-colors">
              macmac
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8 text-xs font-medium text-neutral-300">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`transition-colors duration-200 cursor-pointer ${
                  activeSection === item.id ? 'text-white font-bold' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action Button icons */}
          <div className="flex items-center gap-4 text-neutral-400">
            {/* Search toggler */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-1.5 hover:text-white rounded-lg transition-colors cursor-pointer"
              title="Qidirish"
            >
              <Search className="w-4.5 h-4.5" />
            </button>

            {/* Shopping Bag Button */}
            <button
              onClick={onOpenCart}
              className="p-1.5 hover:text-white rounded-lg transition-colors relative cursor-pointer"
              title="Savat"
            >
              <ShoppingCart className="w-4.5 h-4.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-400 text-black font-extrabold text-[9px] rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-1.5 hover:text-white transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-14 bg-neutral-950 z-30 md:hidden flex flex-col p-6 space-y-4">
          <nav className="flex flex-col space-y-4 text-sm font-semibold text-neutral-300">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left py-2 border-b border-neutral-800/60 ${
                  activeSection === item.id ? 'text-cyan-400' : 'hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Quick specs support info footer in menu */}
          <div className="pt-8 text-[11px] text-neutral-500 font-mono space-y-2 uppercase">
            <div className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>O'zbekistondagi Rasmiy Kafolat</span>
            </div>
            <span>© 2026 macmac Inc. Barcha huquqlar himoyalangan.</span>
          </div>
        </div>
      )}

      {/* Full Screen Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 bg-neutral-950/95 backdrop-blur-xl z-50 flex flex-col p-6 md:p-12 overflow-y-auto">
          <div className="max-w-2xl mx-auto w-full space-y-8 mt-12">
            
            {/* Search Header */}
            <div className="flex justify-between items-center pb-4 border-b border-neutral-800">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Qidirish tizimi</span>
              <button
                onClick={() => {
                  setIsSearchOpen(false);
                  setSearchQuery('');
                }}
                className="p-1 hover:bg-neutral-800 rounded-full text-neutral-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Input Element */}
            <div className="relative">
              <Search className="w-6 h-6 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Model nomini yozing (Masalan: Ultra, Max, Air)..."
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl pl-12 pr-4 py-4 text-base text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
              />
            </div>

            {/* Live Search results and recommendations */}
            <div className="space-y-4">
              {searchQuery.trim() ? (
                <>
                  <h4 className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
                    Topilgan natijalar ({filteredProducts.length})
                  </h4>
                  {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 gap-3">
                      {filteredProducts.map((p) => (
                        <div
                          key={p.id}
                          onClick={() => {
                            onSelectProduct(p);
                            setIsSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 cursor-pointer flex justify-between items-center group transition-all"
                        >
                          <div>
                            <span className="text-[10px] text-cyan-400 font-mono uppercase">{p.category}</span>
                            <h5 className="text-sm font-bold text-white mt-0.5 group-hover:text-cyan-400 transition-colors">
                              {p.name}
                            </h5>
                            <p className="text-xs text-neutral-400 mt-1">{p.tagline}</p>
                          </div>
                          <ArrowUpRight className="w-5 h-5 text-neutral-500 group-hover:text-cyan-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 border border-dashed border-neutral-800 rounded-2xl">
                      <span className="text-4xl">🔍</span>
                      <h5 className="font-bold text-white mt-3">Hech narsa topilmadi</h5>
                      <p className="text-xs text-neutral-500 mt-1">Siz kiritgan so'z bo'yicha mahsulot mavjud emas.</p>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <h4 className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Ommabop so'rovlar</h4>
                  <div className="flex flex-wrap gap-2">
                    {['Ultra', 'Max', 'Phone', 'Sound', 'Air', 'Buds'].map((term) => (
                      <button
                        key={term}
                        onClick={() => setSearchQuery(term)}
                        className="px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-semibold text-neutral-300 hover:border-neutral-600 hover:text-white transition-all cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

          </div>
        </div>
      )}
    </>
  );
}
