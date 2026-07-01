import React, { useState } from 'react';
import { CartItem, OrderDetails } from '../types';
import { PROMO_CODES } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Plus, Minus, Trash2, Ticket, Check, ShieldAlert, CreditCard, Banknote, MapPin, Phone, User, ShoppingCart } from 'lucide-react';

interface CartDrawerProps {
  cartItems: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onCheckoutComplete: (orderDetails: OrderDetails) => void;
}

export default function CartDrawer({
  cartItems,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckoutComplete
}: CartDrawerProps) {
  const [isCheckoutMode, setIsCheckoutMode] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [promoSuccess, setPromoSuccess] = useState<string | null>(null);

  // Form states
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('cash');
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const discountAmount = subtotal * appliedDiscount;
  const deliveryFee = subtotal > 400 ? 0 : 15; // Free delivery over $400
  const finalTotal = subtotal - discountAmount + deliveryFee;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError(null);
    setPromoSuccess(null);

    const formattedCode = promoCode.trim().toUpperCase();
    if (formattedCode in PROMO_CODES) {
      const discount = PROMO_CODES[formattedCode as keyof typeof PROMO_CODES];
      setAppliedDiscount(discount);
      setPromoSuccess(`Kupon muvaffaqiyatli qo'llandi! ${discount * 100}% chegirma berildi.`);
    } else {
      setPromoError('Kupon topilmadi yoki muddati o\'tgan.');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { [key: string]: string } = {};

    if (!fullName.trim()) errors.fullName = 'Ism va familiyangizni kiriting.';
    if (!phoneNumber.trim() || phoneNumber.length < 7) errors.phoneNumber = 'Yaroqli telefon raqamini kiriting.';
    if (!address.trim()) errors.address = 'Yetkazib berish manzilini to\'liq yozing.';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Build realistic Order Details object
    const newOrder: OrderDetails = {
      id: `MAC-${Math.floor(100000 + Math.random() * 900000)}`,
      fullName,
      phone: phoneNumber,
      address,
      paymentMethod,
      items: [...cartItems],
      totalPrice: finalTotal,
      discount: discountAmount,
      status: 'processing',
      createdAt: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
    };

    onCheckoutComplete(newOrder);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex justify-end">
      {/* Absolute overlay backdrop dismiss */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Cart Drawer Main Panel */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 26, stiffness: 220 }}
        className="relative z-10 w-full max-w-md bg-white text-neutral-900 h-full shadow-2xl flex flex-col justify-between overflow-hidden"
      >
        {/* Top Header */}
        <div className="p-5 border-b border-neutral-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-neutral-900" />
            <h3 className="text-lg font-bold tracking-tight">Sizning Savatingiz ({cartItems.length})</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-neutral-100 rounded-full transition-colors text-neutral-500 hover:text-neutral-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Drawer body switcher */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin">
          {cartItems.length === 0 ? (
            <div className="h-96 flex flex-col items-center justify-center text-center space-y-4">
              <span className="text-6xl animate-bounce">🛒</span>
              <h4 className="font-bold text-neutral-800 text-lg">Savatchangiz bo'sh</h4>
              <p className="text-xs text-neutral-400 max-w-xs leading-relaxed">
                macmac katalogidan eng so'nggi modeldagi telefonlar va quloqchinlarni tanlab savatchangizga qo'shing.
              </p>
              <button
                onClick={onClose}
                className="mt-2 px-6 py-2.5 bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs rounded-xl transition-all"
              >
                Xaridlarni boshlash
              </button>
            </div>
          ) : !isCheckoutMode ? (
            /* ================= MODE 1: CART LIST ================= */
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs font-mono text-neutral-400 uppercase tracking-wider pb-2 border-b border-neutral-100">
                <span>Mahsulot</span>
                <span>Narx</span>
              </div>

              {/* Items list */}
              <div className="space-y-3.5">
                {cartItems.map((item) => (
                  <motion.div
                    key={item.cartId}
                    layout
                    className="flex justify-between items-start gap-4 p-3 rounded-xl bg-neutral-50 border border-neutral-100 hover:border-neutral-200 transition-colors"
                  >
                    {/* Item Details */}
                    <div className="flex gap-3">
                      <div className="w-14 h-14 bg-white border border-neutral-100 rounded-lg flex items-center justify-center text-3xl select-none overflow-hidden">
                        {item.selectedColor.imageUrl ? (
                          <img
                            src={item.selectedColor.imageUrl}
                            alt={item.product.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain p-1"
                          />
                        ) : (
                          item.product.id === 'macmac-phone-ultra' ? '📱' : item.product.id === 'macmac-phone-air' ? '📲' : item.product.id === 'macmac-sound-max' ? '🎧' : '👂'
                        )}
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-sm font-bold text-neutral-900 truncate">{item.product.name}</span>
                        <span className="text-[10px] font-semibold text-neutral-400 mt-0.5">
                          {item.selectedColor.name} | {item.selectedOption.name}
                        </span>

                        {/* Quantity manipulators */}
                        <div className="flex items-center gap-2 mt-2 bg-white border border-neutral-200 rounded-lg p-0.5 w-fit">
                          <button
                            onClick={() => onUpdateQuantity(item.cartId, -1)}
                            className="p-1 hover:bg-neutral-100 rounded text-neutral-500"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.cartId, 1)}
                            className="p-1 hover:bg-neutral-100 rounded text-neutral-500"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Pricing / Remove column */}
                    <div className="flex flex-col items-end justify-between h-14 shrink-0">
                      <span className="text-sm font-black text-neutral-900">${item.unitPrice * item.quantity}</span>
                      <button
                        onClick={() => onRemoveItem(item.cartId)}
                        className="p-1 hover:text-red-500 text-neutral-400 transition-colors rounded"
                        title="O'chirish"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Promo Code Input panel */}
              <form onSubmit={handleApplyPromo} className="border-t border-neutral-100 pt-5 mt-4">
                <label className="text-xs font-mono text-neutral-400 uppercase tracking-widest block mb-2">
                  Chegirma kuponi bor-mi?
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Ticket className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Kod: MACMAC20, KELAJAK"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs font-semibold rounded-xl border border-neutral-200 bg-neutral-50 focus:outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-white rounded-xl text-xs font-bold transition-all"
                  >
                    Kiritish
                  </button>
                </div>

                {/* Promo Notifications */}
                {promoError && (
                  <div className="mt-2 text-[10px] text-red-500 flex items-center gap-1 font-semibold">
                    <ShieldAlert className="w-3 h-3" /> <span>{promoError}</span>
                  </div>
                )}
                {promoSuccess && (
                  <div className="mt-2 text-[10px] text-emerald-600 flex items-center gap-1 font-semibold">
                    <Check className="w-3 h-3" /> <span>{promoSuccess}</span>
                  </div>
                )}
              </form>
            </div>
          ) : (
            /* ================= MODE 2: CHECKOUT FORM ================= */
            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              <h4 className="text-sm font-semibold tracking-tight text-neutral-800 uppercase font-mono tracking-wider border-b border-neutral-100 pb-2">
                Yetkazib berish ma'lumotlari
              </h4>

              {/* Full Name input */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-neutral-500 uppercase tracking-wider flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" /> Ism va Familiya:
                </label>
                <input
                  type="text"
                  placeholder="Masalan: Otabek Ikromov"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (formErrors.fullName) setFormErrors((prev) => ({ ...prev, fullName: '' }));
                  }}
                  className={`w-full p-3 text-xs font-semibold rounded-xl border bg-neutral-50 focus:outline-none focus:ring-1 focus:ring-black ${
                    formErrors.fullName ? 'border-red-500' : 'border-neutral-200'
                  }`}
                />
                {formErrors.fullName && <span className="text-[10px] text-red-500 font-semibold block">{formErrors.fullName}</span>}
              </div>

              {/* Phone Number input */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-neutral-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" /> Telefon raqami:
                </label>
                <input
                  type="tel"
                  placeholder="Masalan: +998 (90) 123-4567"
                  value={phoneNumber}
                  onChange={(e) => {
                    setPhoneNumber(e.target.value);
                    if (formErrors.phoneNumber) setFormErrors((prev) => ({ ...prev, phoneNumber: '' }));
                  }}
                  className={`w-full p-3 text-xs font-semibold rounded-xl border bg-neutral-50 focus:outline-none focus:ring-1 focus:ring-black ${
                    formErrors.phoneNumber ? 'border-red-500' : 'border-neutral-200'
                  }`}
                />
                {formErrors.phoneNumber && <span className="text-[10px] text-red-500 font-semibold block">{formErrors.phoneNumber}</span>}
              </div>

              {/* Full Address input */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-neutral-500 uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> Yetkazib berish manzili:
                </label>
                <textarea
                  placeholder="Masalan: Toshkent sh., Chilonzor tumani, 5-dahha, 12-uy, 45-xonadon"
                  rows={3}
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    if (formErrors.address) setFormErrors((prev) => ({ ...prev, address: '' }));
                  }}
                  className={`w-full p-3 text-xs font-semibold rounded-xl border bg-neutral-50 focus:outline-none focus:ring-1 focus:ring-black resize-none ${
                    formErrors.address ? 'border-red-500' : 'border-neutral-200'
                  }`}
                />
                {formErrors.address && <span className="text-[10px] text-red-500 font-semibold block">{formErrors.address}</span>}
              </div>

              {/* Payment Method selectors */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-mono text-neutral-500 uppercase tracking-wider block">
                  To'lov usuli:
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <div
                    onClick={() => setPaymentMethod('cash')}
                    className={`p-3 rounded-xl border flex items-center gap-2 cursor-pointer select-none transition-all ${
                      paymentMethod === 'cash' ? 'border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900' : 'border-neutral-200 bg-white hover:border-neutral-300'
                    }`}
                  >
                    <Banknote className="w-4 h-4 text-neutral-600" />
                    <span className="text-xs font-bold text-neutral-800">Naqd to'lash</span>
                  </div>
                  <div
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border flex items-center gap-2 cursor-pointer select-none transition-all ${
                      paymentMethod === 'card' ? 'border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900' : 'border-neutral-200 bg-white hover:border-neutral-300'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-neutral-600" />
                    <span className="text-xs font-bold text-neutral-800">Plastik karta</span>
                  </div>
                </div>
              </div>

              {/* Small safety notice */}
              <p className="text-[10px] text-neutral-400 italic text-center mt-4">
                *Xavotir olmang, bu test simulyatsiyasi bo'lib, karta ma'lumotlari talab qilinmaydi.
              </p>
            </form>
          )}
        </div>

        {/* Bottom Payment calculations & Proceed CTA */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-neutral-100 bg-neutral-50 space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-neutral-500">
                <span>Savatcha summasi:</span>
                <span className="font-semibold">${subtotal}</span>
              </div>
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Kupon chegirmasi:</span>
                  <span>-${discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between text-neutral-500">
                <span>Yetkazib berish:</span>
                <span>{deliveryFee === 0 ? 'Bepul' : `$${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between text-base font-black text-neutral-900 border-t border-neutral-200/60 pt-2.5 mt-1">
                <span>Jami to'lov:</span>
                <span>${finalTotal}</span>
              </div>
            </div>

            {/* Dynamic Button triggers depending on Mode */}
            {!isCheckoutMode ? (
              <button
                onClick={() => setIsCheckoutMode(true)}
                className="w-full py-4 bg-neutral-950 hover:bg-neutral-800 text-white rounded-xl font-bold text-sm tracking-tight flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <span>Sotib olishni yakunlash</span>
                <Check className="w-4 h-4" />
              </button>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setIsCheckoutMode(false)}
                  className="col-span-1 py-3 border border-neutral-300 hover:bg-neutral-100 text-neutral-800 rounded-xl font-semibold text-xs transition-all"
                >
                  Orqaga
                </button>
                <button
                  type="button"
                  onClick={handleCheckoutSubmit}
                  className="col-span-2 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-1.5"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Buyurtmani Rasmiylashtirish</span>
                </button>
              </div>
            )}
          </div>
        )}

      </motion.div>
    </div>
  );
}
