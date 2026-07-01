import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import OrderSuccessModal from './components/OrderSuccessModal';
import SoundLab from './components/SoundLab';
import CameraSimulator from './components/CameraSimulator';
import ComparisonTool from './components/ComparisonTool';
import { PRODUCTS } from './data';
import { Product, ProductColor, CartItem, OrderDetails } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Star, Heart, ShieldCheck, Mail, Send, Phone, MapPin, CheckCircle, Gift, Headphones, Cpu, Sparkles } from 'lucide-react';

export default function App() {
  // E-commerce state synced with localStorage for high fidelity persistence
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('macmac_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Navigation and Modal toggles
  const [activeSection, setActiveSection] = useState('home');
  const [selectedConfigProduct, setSelectedConfigProduct] = useState<Product | null>(null);
  const [initialConfigColor, setInitialConfigColor] = useState<ProductColor | undefined>(undefined);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeOrder, setActiveOrder] = useState<OrderDetails | null>(null);

  // Home Hero Slider current slide state
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  // Active category filter state
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'phone' | 'headphones'>('all');

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  // Save cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('macmac_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cartItems]);

  // Hero Slider automated change timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev === 0 ? 1 : 0));
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  // Filter products for catalog display
  const displayedProducts = selectedCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === selectedCategory);

  // Cart operations
  const handleAddToCart = (newItem: Omit<CartItem, 'cartId'>) => {
    const cartId = `${newItem.product.id}-${newItem.selectedColor.name}-${newItem.selectedOption.name}`;
    
    setCartItems((prevItems) => {
      const existingIdx = prevItems.findIndex((item) => item.cartId === cartId);
      if (existingIdx >= 0) {
        const updated = [...prevItems];
        updated[existingIdx].quantity += newItem.quantity;
        return updated;
      }
      return [...prevItems, { ...newItem, cartId }];
    });
  };

  const handleUpdateCartQuantity = (cartId: string, delta: number) => {
    setCartItems((prevItems) => {
      return prevItems
        .map((item) => {
          if (item.cartId === cartId) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: Math.max(1, nextQty) };
          }
          return item;
        });
    });
  };

  const handleRemoveCartItem = (cartId: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.cartId !== cartId));
  };

  const handleCheckoutComplete = (order: OrderDetails) => {
    setCartItems([]); // clear cart
    setIsCartOpen(false);
    setActiveOrder(order); // open success invoice
  };

  const triggerConfigurator = (product: Product, color?: ProductColor) => {
    setSelectedConfigProduct(product);
    setInitialConfigColor(color);
  };

  // Sound synthesis on feedback submission
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactMsg.trim()) return;

    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch (err) {}

    setContactSuccess(true);
    setTimeout(() => {
      setContactSuccess(false);
      setContactName('');
      setContactEmail('');
      setContactMsg('');
    }, 4000);
  };

  return (
    <div className="bg-neutral-950 text-white min-h-screen font-sans scroll-smooth pt-14 selection:bg-cyan-400 selection:text-black">
      
      {/* Top promotional announcement ribbon */}
      <div className="bg-gradient-to-r from-neutral-900 via-cyan-950 to-neutral-900 border-b border-white/5 py-2.5 px-4 text-center text-xs md:text-sm font-semibold tracking-tight text-cyan-300">
        <span className="inline-flex items-center gap-1.5">
          <Gift className="w-4 h-4 animate-bounce shrink-0" />
          <span>Kelajak texnikalari bayrami: <strong>MACMAC20</strong> kodi bilan 20% gacha cheksiz chegirma va butun O'zbekiston bo'ylab bepul tezkor yetkazib berish!</span>
        </span>
      </div>

      {/* Glassmorphic Navbar */}
      <Navbar
        cartItems={cartItems}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectProduct={(p) => triggerConfigurator(p)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* ================= SECTION: HOME HERO SLIDER ================= */}
      <section id="home" className="relative min-h-[85vh] flex items-center justify-center overflow-hidden border-b border-white/5 bg-gradient-to-b from-neutral-900 to-neutral-950">
        
        {/* Animated glowing backdrop spot */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 relative z-10">
          
          <AnimatePresence mode="wait">
            {currentHeroSlide === 0 ? (
              /* SLIDE 1: Flagship Headphones */
              <motion.div
                key="headphone-slide"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                {/* Text details */}
                <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-mono tracking-widest text-cyan-400">
                    <Headphones className="w-3.5 h-3.5 text-cyan-400" />
                    <span>AKUSTIK SIMFONIYA</span>
                  </div>

                  <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-none">
                    macmac Sound <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">Max</span>
                  </h1>

                  <p className="text-lg md:text-xl text-neutral-400 max-w-2xl font-light">
                    Sof ovoz simfoniyasi. Gibrid faol shovqin so'ndirish (ANC), 3D Spatial Audio va dual H2 audio protsessorlari bilan musiqani butun borlig'ingiz bilan his eting.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <button
                      onClick={() => triggerConfigurator(PRODUCTS[2])}
                      className="px-8 py-4 bg-white hover:bg-neutral-100 text-black font-extrabold text-sm rounded-2xl transition-all shadow-lg hover:scale-102 flex items-center justify-center gap-2"
                    >
                      <span>Sotib olish</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href="#soundlab"
                      onClick={() => {
                        setActiveSection('soundlab');
                        const el = document.getElementById('soundlab');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="px-8 py-4 bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-white font-bold text-sm rounded-2xl transition-all flex items-center justify-center gap-1.5"
                    >
                      <Sparkles className="w-4.5 h-4.5 text-cyan-400" />
                      <span>Ovoz laboratoriyasini ochish</span>
                    </a>
                  </div>
                </div>

                {/* Beautiful headphone studio shot - matching user's uploaded image exactly */}
                <div className="lg:col-span-5 flex justify-center">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-80 h-80 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center relative shadow-2xl"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80"
                      alt="macmac Sound Max"
                      referrerPolicy="no-referrer"
                      className="w-64 h-64 object-contain filter drop-shadow-2xl select-none z-10 transition-transform hover:scale-105 duration-500"
                    />
                    <span className="absolute -bottom-2 left-12 text-6xl drop-shadow-md">🎧</span>
                  </motion.div>
                </div>
              </motion.div>
            ) : (
              /* SLIDE 2: Flagship smartphone */
              <motion.div
                key="phone-slide"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                {/* Text details */}
                <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-mono tracking-widest text-emerald-400">
                    <Sparkles className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                    <span>YANGI TAQDIMOT</span>
                  </div>

                  <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-none">
                    macmac Phone <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Ultra</span>
                  </h1>

                  <p className="text-lg md:text-xl text-neutral-400 max-w-2xl font-light">
                    Kosmik darajadagi titanium korpus. Dunyodagi eng kuchli 3nm <strong>A18 Pro</strong> super-protsessori, professional 5x zoomli telephoto kamera va yangi Camera Control datchigi.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <button
                      onClick={() => triggerConfigurator(PRODUCTS[0])}
                      className="px-8 py-4 bg-white hover:bg-neutral-100 text-black font-extrabold text-sm rounded-2xl transition-all shadow-lg hover:scale-102 flex items-center justify-center gap-2"
                    >
                      <span>Sotib olish</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href="#camera"
                      onClick={() => {
                        setActiveSection('camera');
                        const el = document.getElementById('camera');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="px-8 py-4 bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-white font-bold text-sm rounded-2xl transition-all flex items-center justify-center gap-1.5"
                    >
                      <Cpu className="w-4.5 h-4.5 text-emerald-400" />
                      <span>Kamerani sinash</span>
                    </a>
                  </div>
                </div>

                {/* Beautiful titanium smartphone studio shot */}
                <div className="lg:col-span-5 flex justify-center">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-80 h-80 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center relative shadow-2xl"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80"
                      alt="macmac Phone Ultra"
                      referrerPolicy="no-referrer"
                      className="w-64 h-64 object-contain filter drop-shadow-2xl select-none z-10 transition-transform hover:scale-105 duration-500"
                    />
                    <span className="absolute -bottom-2 right-12 text-6xl drop-shadow-md">📱</span>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Slider bottom slide indicator bubbles */}
          <div className="flex justify-center gap-2.5 mt-16">
            <button
              onClick={() => setCurrentHeroSlide(0)}
              className={`w-12 h-1.5 rounded-full transition-all duration-300 ${
                currentHeroSlide === 0 ? 'bg-cyan-400' : 'bg-neutral-700'
              }`}
            />
            <button
              onClick={() => setCurrentHeroSlide(1)}
              className={`w-12 h-1.5 rounded-full transition-all duration-300 ${
                currentHeroSlide === 1 ? 'bg-cyan-400' : 'bg-neutral-700'
              }`}
            />
          </div>
        </div>
      </section>

      {/* ================= SECTION: PRODUCT CATALOG ================= */}
      <section id="catalog" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block">Rasmiy Do'konimiz</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight mt-1 text-white">Eng so'nggi macmac qurilmalari</h2>
          </div>

          {/* Catalog Filter Buttons */}
          <div className="flex bg-neutral-900 border border-white/10 rounded-2xl p-1 gap-1 w-fit self-start">
            {[
              { id: 'all', label: 'Barchasi' },
              { id: 'phone', label: 'Telefonlar' },
              { id: 'headphones', label: 'Quloqchinlar' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-4.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-white text-black font-extrabold shadow'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onSelect={(prod, color) => triggerConfigurator(prod, color)}
            />
          ))}
        </div>
      </section>

      {/* ================= SECTION: SOUND LAB INTEGRATION ================= */}
      <section id="soundlab" className="py-20 bg-neutral-950 border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block">Akustik Sinov Laboratoriyasi</span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-white mt-1">Sizning qulog'ingiz uchun mo'jizaviy ovoz</h2>
          </div>
          <SoundLab />
        </div>
      </section>

      {/* ================= SECTION: CAMERA SIMULATOR INTEGRATION ================= */}
      <section id="camera" className="py-20 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block">Kamera Simulyatori</span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-white mt-1">Uzoqdagi detallarni yaqinroq ko'ring</h2>
          </div>
          <CameraSimulator />
        </div>
      </section>

      {/* ================= SECTION: MODEL COMPARISON ================= */}
      <section id="compare" className="py-24 bg-neutral-900/40 border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ComparisonTool onBuyProduct={(p) => triggerConfigurator(p)} />
        </div>
      </section>

      {/* ================= SECTION: CONTACT / REVIEWS / HELP ================= */}
      <section id="contact" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Side: Branch Information */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block">Biz bilan aloqa</span>
              <h2 className="text-3xl md:text-4xl font-black text-white mt-1 leading-tight">Yaqindan muloqot qilaylik</h2>
              <p className="text-sm text-neutral-400 mt-2 leading-relaxed font-light">
                Bizning professional maslahatchilarimiz sizga to'g'ri qurilmani tanlashda, buyurtmani rasmiylashtirishda va kafolat xizmatida yordam berishga tayyor.
              </p>
            </div>

            <div className="space-y-4">
              {/* Box 1: Address */}
              <div className="flex gap-3.5 items-start p-4 rounded-2xl bg-neutral-900 border border-white/5">
                <MapPin className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold text-white uppercase block mb-1">Markaziy Do'kon manzili</span>
                  <p className="text-neutral-400">Toshkent sh., Amir Temur shox ko'chasi, 108-uy (Aloy bozori ro'parasi)</p>
                </div>
              </div>

              {/* Box 2: Phone */}
              <div className="flex gap-3.5 items-start p-4 rounded-2xl bg-neutral-900 border border-white/5">
                <Phone className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold text-white uppercase block mb-1">Mijozlarni Qo'llab-quvvatlash</span>
                  <p className="text-neutral-400">+998 (71) 200-11-22</p>
                  <p className="text-neutral-500 font-mono text-[10px] mt-0.5">Ish vaqti: Har kuni 09:00 - 21:00</p>
                </div>
              </div>

              {/* Box 3: Trust */}
              <div className="flex gap-3.5 items-start p-4 rounded-2xl bg-neutral-900 border border-white/5">
                <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold text-white uppercase block mb-1">1 yillik Kafolatli do'kon</span>
                  <p className="text-neutral-400">Barcha macmac qurilmalarimizga O'zbekiston hududida 1 yillik to'liq kafolat beriladi.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Interactive Support Feedback Form */}
          <div className="lg:col-span-7 bg-neutral-900 rounded-3xl p-6 md:p-8 border border-white/10 relative">
            
            {/* Custom glow */}
            <div className="absolute top-0 right-0 w-44 h-44 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

            <h3 className="text-xl font-bold tracking-tight mb-4">Savolingiz qoldimi? Savol yo'llang</h3>
            <p className="text-xs text-neutral-400 mb-6 font-light leading-relaxed">
              Biz bilan bevosita bog'lanish uchun quyidagi shaklni to'ldiring. Savolingizga 15 daqiqa ichida javob olasiz.
            </p>

            <form onSubmit={handleContactSubmit} className="space-y-4">
              
              {/* Row: Name and Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">Sizning ismingiz:</label>
                  <input
                    type="text"
                    required
                    placeholder="Masalan: Dilshod"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full p-3 text-xs bg-neutral-950 border border-white/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">Elektron pochta (ixtiyoriy):</label>
                  <input
                    type="email"
                    placeholder="Masalan: dilshod@mail.uz"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full p-3 text-xs bg-neutral-950 border border-white/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  />
                </div>
              </div>

              {/* Textarea comment */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">Sizning xabaringiz:</label>
                <textarea
                  required
                  placeholder="Xabaringizni yoki sizni qiziqtirayotgan savolingizni bu yerga yozing..."
                  rows={4}
                  value={contactMsg}
                  onChange={(e) => setContactMsg(e.target.value)}
                  className="w-full p-3 text-xs bg-neutral-950 border border-white/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-400 resize-none"
                />
              </div>

              {/* Submit triggers success banner and sound synth */}
              <button
                type="submit"
                className="w-full py-3.5 bg-white hover:bg-neutral-100 text-black font-bold text-xs rounded-xl transition-all shadow flex items-center justify-center gap-2 active:scale-98"
              >
                <Send className="w-4 h-4" />
                <span>Murojaatni yuborish</span>
              </button>
            </form>

            {/* Success notification with exit timing */}
            <AnimatePresence>
              {contactSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute inset-0 bg-neutral-900 rounded-3xl p-8 flex flex-col items-center justify-center text-center space-y-4 border border-cyan-500/20"
                >
                  <div className="w-14 h-14 bg-cyan-500/10 text-cyan-400 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 animate-pulse" />
                  </div>
                  <h4 className="text-lg font-bold text-white">Xabaringiz muvaffaqiyatli qabul qilindi!</h4>
                  <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
                    Rahmat, {contactName}! Murojaatingiz rasmiy macmac tahlilchilarimizga yetkazildi. 15 daqiqa ichida siz bilan bog'lanamiz.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-neutral-950 border-t border-white/5 text-neutral-500 py-12 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-3">
              <span className="font-mono text-sm font-black text-white uppercase tracking-widest">macmac</span>
              <p className="text-neutral-400 leading-relaxed">
                iApple rasmiy darajadagi minimalist va qulay dizaynga ega O'zbekistondagi eng premium telefonlar va quloqchinlar brendi.
              </p>
            </div>
            <div>
              <span className="font-bold text-white uppercase block mb-3 font-mono">Modellar</span>
              <ul className="space-y-2">
                <li><button onClick={() => triggerConfigurator(PRODUCTS[0])} className="hover:text-cyan-400 transition-colors">macmac Phone Ultra</button></li>
                <li><button onClick={() => triggerConfigurator(PRODUCTS[1])} className="hover:text-cyan-400 transition-colors">macmac Phone Air</button></li>
                <li><button onClick={() => triggerConfigurator(PRODUCTS[2])} className="hover:text-cyan-400 transition-colors">macmac Sound Max</button></li>
                <li><button onClick={() => triggerConfigurator(PRODUCTS[3])} className="hover:text-cyan-400 transition-colors">macmac Sound Buds Pro</button></li>
              </ul>
            </div>
            <div>
              <span className="font-bold text-white uppercase block mb-3 font-mono">Imkoniyatlar</span>
              <ul className="space-y-2">
                <li><a href="#soundlab" className="hover:text-cyan-400 transition-colors">Interaktiv Ovoz Testi</a></li>
                <li><a href="#camera" className="hover:text-cyan-400 transition-colors">Optik Zoom Simulyatori</a></li>
                <li><a href="#compare" className="hover:text-cyan-400 transition-colors">Modellarni Taqoslash</a></li>
                <li><a href="#contact" className="hover:text-cyan-400 transition-colors">Rasmiy 1 yil Kafolat</a></li>
              </ul>
            </div>
            <div>
              <span className="font-bold text-white uppercase block mb-3 font-mono">Do'konlar</span>
              <p className="text-neutral-400 leading-relaxed mb-2">Toshkent, Amir Temur 108</p>
              <p className="text-neutral-400 leading-relaxed">Samarqand, Bobur Mirzo 12</p>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px]">
            <span>© 2026 macmac Inc. O'zbekiston. Barcha huquqlar himoyalangan.</span>
            <div className="flex gap-6">
              <span className="hover:text-white transition-colors cursor-pointer">Xavfsizlik siyosati</span>
              <span className="hover:text-white transition-colors cursor-pointer">Foydalanish shartlari</span>
              <span className="hover:text-white transition-colors cursor-pointer">Rasmiy kafolatnoma</span>
            </div>
          </div>

        </div>
      </footer>

      {/* ================= SIDE DRAWERS & MODALS GLOBAL OVERLAYS ================= */}

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <CartDrawer
            cartItems={cartItems}
            onClose={() => setIsCartOpen(false)}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onCheckoutComplete={handleCheckoutComplete}
          />
        )}
      </AnimatePresence>

      {/* Product Purchase Configurator Drawer */}
      <AnimatePresence>
        {selectedConfigProduct && (
          <ProductDetailModal
            product={selectedConfigProduct}
            initialColor={initialConfigColor}
            onClose={() => {
              setSelectedConfigProduct(null);
              setInitialConfigColor(undefined);
            }}
            onAddToCart={handleAddToCart}
          />
        )}
      </AnimatePresence>

      {/* Order Invoice success modal */}
      <AnimatePresence>
        {activeOrder && (
          <OrderSuccessModal
            order={activeOrder}
            onClose={() => setActiveOrder(null)}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
