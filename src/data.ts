import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'macmac-phone-ultra',
    name: 'macmac Phone Ultra',
    category: 'phone',
    tagline: 'Titanium korpus. Chegarasiz quvvat.',
    description: 'A18 Pro chip, 5x Telephoto kamera va dabdabali kosmik titanium dizayn. Kuchli batareya va o\'yinlar uchun eng zo\'r unumdorlik.',
    basePrice: 1199,
    isNew: true,
    colors: [
      { name: 'Natural Titanium', hex: '#BEB7A4', bgClass: 'bg-[#BEB7A4]', imageUrl: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80' },
      { name: 'Space Gray', hex: '#4A4B4D', bgClass: 'bg-[#4A4B4D]', imageUrl: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80' },
      { name: 'Desert Gold', hex: '#E3D3C4', bgClass: 'bg-[#E3D3C4]', imageUrl: 'https://images.unsplash.com/photo-1695048065095-23c2a6f8bb19?auto=format&fit=crop&w=600&q=80' },
      { name: 'Ocean Blue', hex: '#2F4452', bgClass: 'bg-[#2F4452]', imageUrl: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=600&q=80' }
    ],
    specs: [
      { label: 'Chip', value: 'A18 Pro (3nm, 6-yaderli GPU)' },
      { label: 'Ekran', value: '6.7 dyuym, Super Retina XDR OLED (120Hz ProMotion)' },
      { label: 'Kamera', value: '48MP Asosiy + 48MP Ultrakeng + 12MP (5x Optik Telephoto)' },
      { label: 'Batareya', value: '29 soatgacha video ko\'rish imkoniyati' },
      { label: 'Material', value: 'Kosmik darajadagi 5-toifali Titanium' }
    ],
    features: [
      'Dinamik Orol (Dynamic Island) interaktiv vidjetlar bilan',
      'Yangi Camera Control datchigi bir bosishda suratga olish uchun',
      'USB-C 3.0 ultra tezlikdagi ma\'lumot uzatish (10Gb/s)',
      'Crash Detection - avariya holatida avtomatik yordam chaqirish'
    ],
    rating: 4.9,
    reviewCount: 1240,
    options: [
      { name: '256GB', priceDelta: 0 },
      { name: '512GB', priceDelta: 150 },
      { name: '1TB', priceDelta: 350 }
    ]
  },
  {
    id: 'macmac-phone-air',
    name: 'macmac Phone Air',
    category: 'phone',
    tagline: 'G\'oyatda yupqa. Ajablanarli darajada yengil.',
    description: 'Dunyoning eng nozik smartfoni — bor-yo\'g\'i 5.4 mm. Alyuminiy korpus va jonli ranglar gammasi sizga tengsiz estetik zavq beradi.',
    basePrice: 899,
    colors: [
      { name: 'Midnight Dark', hex: '#1E232A', bgClass: 'bg-[#1E232A]', imageUrl: 'https://images.unsplash.com/photo-1573148195900-7845dcb9b127?auto=format&fit=crop&w=600&q=80' },
      { name: 'Starlight Silver', hex: '#F0EFE9', bgClass: 'bg-[#F0EFE9]', imageUrl: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80' },
      { name: 'Rose Petal', hex: '#E6C1C1', bgClass: 'bg-[#E6C1C1]', imageUrl: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=600&q=80' },
      { name: 'Sage Green', hex: '#A8B9A7', bgClass: 'bg-[#A8B9A7]', imageUrl: 'https://images.unsplash.com/photo-1565849511593-ed3432227b26?auto=format&fit=crop&w=600&q=80' }
    ],
    specs: [
      { label: 'Chip', value: 'A18 Standard (3nm, 5-yaderli GPU)' },
      { label: 'Ekran', value: '6.3 dyuym, Super Retina XDR OLED (60Hz)' },
      { label: 'Kamera', value: '48MP Fusion + 12MP Ultrakeng (2x virtual zoom)' },
      { label: 'Batareya', value: '22 soatgacha video ko\'rish imkoniyati' },
      { label: 'Material', value: '100% qayta ishlangan Aerokosmik Alyuminiy' }
    ],
    features: [
      'Bor-yo\'g\'i 5.4 mm qalinlik — qo\'lda umuman sezilmaydi',
      'Yangi avlod Portret rejimi (fokus va chuqurlikni suratdan keyin sozlash)',
      'MagSafe simsiz quvvatlash va aksessuarlar qo\'llab-quvvatlanishi',
      'Suv ostida 30 daqiqa (IP68 standarti)'
    ],
    rating: 4.7,
    reviewCount: 840,
    options: [
      { name: '128GB', priceDelta: 0 },
      { name: '256GB', priceDelta: 100 },
      { name: '512GB', priceDelta: 250 }
    ]
  },
  {
    id: 'macmac-sound-max',
    name: 'macmac Sound Max',
    category: 'headphones',
    tagline: 'Sof ovoz simfoniyasi. To\'liq gersli akustika.',
    description: 'Tengsiz shovqin so\'ndirish va butunlay o\'zgacha o\'ralgan akustik muhit. Bosh harakatini hisobga oluvchi 3D Spatial Audio.',
    basePrice: 549,
    isNew: true,
    colors: [
      { name: 'Space Gray', hex: '#3C3D3A', bgClass: 'bg-[#3C3D3A]', imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80' },
      { name: 'Sleek Silver', hex: '#E1E2E5', bgClass: 'bg-[#E1E2E5]', imageUrl: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=600&q=80' },
      { name: 'Navy Blue', hex: '#2A343F', bgClass: 'bg-[#2A343F]', imageUrl: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=600&q=80' },
      { name: 'Mint Green', hex: '#D2E1D7', bgClass: 'bg-[#D2E1D7]', imageUrl: 'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?auto=format&fit=crop&w=600&q=80' }
    ],
    specs: [
      { label: 'Drayver', value: '40 mm maxsus dinamik drayver va neodim magnitlar' },
      { label: 'Shovqin so\'ndirish', value: 'Gibrid Faol Shovqin So\'ndirish (ANC) + Shaffoflik rejimi' },
      { label: 'Audio Protsessor', value: 'Dual H2 Audio chip (har bir quloqchinda bittadan)' },
      { label: 'Batareya', value: '30 soatgacha faol ijro (ANC va Fazoviy ovoz yoqilganda)' },
      { label: 'Ulanish tezligi', value: 'Bluetooth 5.3 past quvvat sarfi (Low Energy)' }
    ],
    features: [
      'Tepalik qismi nafas oluvchi akustik to\'r va zanglamaydigan po\'lat karkas',
      'Personalizatsiya qilingan Fazoviy Ovoz (Dynamic Head Tracking bilan)',
      'Adaptive Audio — shovqinga qarab ANC darajasini aqlli sozlash',
      'Smart Case g\'ilofga solinganda ultra-past energiya rejimiga o\'tadi'
    ],
    rating: 4.9,
    reviewCount: 2110,
    options: [
      { name: 'Standart Smart Case', priceDelta: 0 },
      { name: 'Signature Teri Case + Alcantara', priceDelta: 49 }
    ]
  },
  {
    id: 'macmac-sound-buds',
    name: 'macmac Sound Buds Pro',
    category: 'headphones',
    tagline: 'Mittigina qutida ulkan imkoniyatlar.',
    description: 'Quloq ichidagi mo\'jizaviy tovush. 2 barobar samaraliroq Shovqin so\'ndirish va USB-C datchikli quvvatlagich qutisi.',
    basePrice: 249,
    colors: [
      { name: 'Porcelain White', hex: '#FFFFFF', bgClass: 'bg-[#FFFFFF] border border-gray-200', imageUrl: 'https://images.unsplash.com/photo-1588449668365-d15e397f6787?auto=format&fit=crop&w=600&q=80' },
      { name: 'Piano Black', hex: '#1C1C1E', bgClass: 'bg-[#1C1C1E]', imageUrl: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=600&q=80' },
      { name: 'Lavender Mist', hex: '#E2D9EB', bgClass: 'bg-[#E2D9EB]', imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80' }
    ],
    specs: [
      { label: 'Drayver', value: 'Custom kam distorsiyali drayver va maxsus kuchaytirgich' },
      { label: 'Shovqin so\'ndirish', value: '2x Kuchaytirilgan Faol Shovqin So\'ndirish (ANC)' },
      { label: 'Audio Protsessor', value: 'H2 yangi avlod audio protsessori' },
      { label: 'Batareya', value: 'Quti bilan 30 soatgacha, quloqchin o\'zida 6 soatgacha' },
      { label: 'Himoya', value: 'IP54 ter va suv tomchilariga chidamlilik' }
    ],
    features: [
      'Touch-boshqaruv: balandlikni sozlash va trek almashtirish imo-ishoralari',
      'Conversation Awareness — gapira boshlaganingizda ovozni pasaytirish',
      'MagSafe quvvatlash qutisi (ovoz chiqaruvchi dinamigi bor, yo\'qolsa topish uchun)',
      'Silikon quloq moslamalari komplektda (XS, S, M, L o\'lchamlarda)'
    ],
    rating: 4.8,
    reviewCount: 3420,
    options: [
      { name: 'Simsiz MagSafe Case', priceDelta: 0 },
      { name: 'Custom Gravirovka bilan', priceDelta: 15 }
    ]
  }
];

export const PROMO_CODES = {
  'MACMAC20': 0.20, // 20% discount
  'KELAJAK': 0.15,  // 15% discount
  'APPLESTYLE': 0.10 // 10% discount
};
