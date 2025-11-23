import { useState, useEffect } from 'react';
import { Search, ShoppingCart, Star, TrendingUp, Zap, Heart, ChevronLeft, ChevronRight, Smartphone, Laptop, Headphones, Watch, Shirt, Home as HomeIcon, Gamepad2, Camera } from 'lucide-react';
import { Product } from '../types';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomePageProps {
  addToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
}

const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Samsung Galaxy S23 Ultra',
    price: 12500000,
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500',
    category: 'Smartfonlar',
    description: 'Zamonaviy smartfon, 200MP kamera va S Pen bilan',
    stock: 15
  },
  {
    id: '2',
    name: 'Apple MacBook Air M2',
    price: 15000000,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
    category: 'Noutbuklar',
    description: 'M2 chip bilan jihozlangan, yengil va quvvatli',
    stock: 8
  },
  {
    id: '3',
    name: 'Sony WH-1000XM5',
    price: 3500000,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500',
    category: 'Audio',
    description: 'Premium shovqinni bekor qiluvchi naushniklar',
    stock: 20
  },
  {
    id: '4',
    name: 'Nike Air Max 270',
    price: 1200000,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    category: 'Kiyim-kechak',
    description: 'Yuqori sifatli sport krossovkalari',
    stock: 30
  },
  {
    id: '5',
    name: 'PlayStation 5',
    price: 6500000,
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500',
    category: "O'yin konsollari",
    description: 'Yangi avlod gaming konsol',
    stock: 5
  },
  {
    id: '6',
    name: 'Apple Watch Series 9',
    price: 5000000,
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500',
    category: 'Aqlli soatlar',
    description: 'Aqlli soat, salomatlik va fitness uchun',
    stock: 12
  },
  {
    id: '7',
    name: 'iPhone 15 Pro Max',
    price: 16000000,
    image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=500',
    category: 'Smartfonlar',
    description: 'Titanium korpus, A17 Pro chip',
    stock: 10
  },
  {
    id: '8',
    name: 'Dell XPS 15',
    price: 13000000,
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500',
    category: 'Noutbuklar',
    description: '4K ekran, Intel i7 protsessor',
    stock: 6
  },
  {
    id: '9',
    name: 'Canon EOS R6',
    price: 18000000,
    image: 'https://images.unsplash.com/photo-1606980707986-73a5f4753d40?w=500',
    category: 'Kameralar',
    description: 'Professional mirrorless kamera',
    stock: 4
  },
  {
    id: '10',
    name: 'Adidas Ultraboost',
    price: 1500000,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500',
    category: 'Kiyim-kechak',
    description: 'Premium yugurish krosovkalari',
    stock: 25
  }
];

const CATEGORIES = [
  { name: 'Smartfonlar', icon: Smartphone, color: 'from-blue-500 to-blue-600' },
  { name: 'Noutbuklar', icon: Laptop, color: 'from-purple-500 to-purple-600' },
  { name: 'Audio', icon: Headphones, color: 'from-pink-500 to-pink-600' },
  { name: 'Aqlli soatlar', icon: Watch, color: 'from-green-500 to-green-600' },
  { name: 'Kiyim-kechak', icon: Shirt, color: 'from-orange-500 to-orange-600' },
  { name: 'Uy-ro\'zg\'or', icon: HomeIcon, color: 'from-teal-500 to-teal-600' },
  { name: "O'yin konsollari", icon: Gamepad2, color: 'from-red-500 to-red-600' },
  { name: 'Kameralar', icon: Camera, color: 'from-indigo-500 to-indigo-600' }
];

const BANNERS = [
  {
    title: 'Yangi yil aksiyasi! 🎉',
    subtitle: 'Barcha mahsulotlarga 30% gacha chegirma',
    bgColor: 'from-teal-600 via-blue-600 to-yellow-500',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200'
  },
  {
    title: 'Bepul yetkazib berish 🚚',
    subtitle: '500,000 so\'mdan yuqori xaridlarga',
    bgColor: 'from-yellow-600 via-orange-600 to-teal-600',
    image: 'https://images.unsplash.com/photo-1586880244406-556ebe35f282?w=1200'
  },
  {
    title: 'Yangi mahsulotlar keldi! ⚡',
    subtitle: 'Eng so\'nggi texnologiyalar sizni kutmoqda',
    bgColor: 'from-teal-700 via-teal-600 to-yellow-500',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200'
  }
];

export function HomePage({ addToCart, onProductClick }: HomePageProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Hammasi');
  const [currentBanner, setCurrentBanner] = useState(0);
  const [sortBy, setSortBy] = useState('default');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  useEffect(() => {
    const savedProducts = localStorage.getItem('unicShopProducts');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(INITIAL_PRODUCTS);
      localStorage.setItem('unicShopProducts', JSON.stringify(INITIAL_PRODUCTS));
    }

    const savedFavorites = localStorage.getItem('unicShopFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % BANNERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.search-container')) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const categories = ['Hammasi', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Hammasi' || product.category === selectedCategory;
    return matchesSearch && matchesCategory && product.stock > 0;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'popular':
        return b.stock - a.stock;
      default:
        return 0;
    }
  });

  const newProducts = sortedProducts.slice(0, 4);
  const popularProducts = [...sortedProducts].sort((a, b) => b.stock - a.stock).slice(0, 4);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price) + " so'm";
  };

  const toggleFavorite = (productId: string) => {
    const newFavorites = favorites.includes(productId)
      ? favorites.filter(id => id !== productId)
      : [...favorites, productId];
    setFavorites(newFavorites);
    localStorage.setItem('unicShopFavorites', JSON.stringify(newFavorites));
  };

  return (
    <div className="space-y-12">
      {/* About Section */}
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="mb-4 flex items-center gap-2">
              <span className="w-1 h-8 bg-gradient-to-b from-teal-600 to-yellow-500 rounded-full"></span>
              Biz haqimizda
            </h2>
            <p className="text-gray-600 mb-4">
              UNIC SHOP - bu O'zbekistondagi eng ishonchli onlayn do'konlardan biri. 
              Biz mijozlarimizga eng yaxshi mahsulotlar va xizmatlarni taqdim etamiz.
            </p>
            <p className="text-gray-600 mb-4">
              🎯 Bizning maqsadimiz - har bir mijozni qoniqtirish va sifatli mahsulotlarni 
              eng qulay narxlarda taqdim etish.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-gradient-to-br from-teal-50 to-yellow-50 p-4 rounded-xl">
                <div className="text-teal-600 mb-1">1000+</div>
                <p className="text-sm text-gray-600">Mahsulotlar</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-xl">
                <div className="text-yellow-600 mb-1">5000+</div>
                <p className="text-sm text-gray-600">Mamnun mijozlar</p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-4 rounded-xl">
                <div className="text-blue-600 mb-1">24/7</div>
                <p className="text-sm text-gray-600">Qo'llab-quvvatlash</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-teal-50 p-4 rounded-xl">
                <div className="text-green-600 mb-1">Bepul</div>
                <p className="text-sm text-gray-600">Yetkazib berish</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600"
              alt="About UNIC SHOP"
              className="rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </div>

      {/* Hero Banner Slider */}
      <div className="relative rounded-3xl overflow-hidden shadow-2xl">
        <div className="relative">
          <div className="absolute inset-0">
            <ImageWithFallback
              src={BANNERS[currentBanner].image}
              alt={BANNERS[currentBanner].title}
              className="w-full h-full object-cover"
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${BANNERS[currentBanner].bgColor} opacity-90`}></div>
          </div>
          <div className="relative p-12 md:p-16 text-white">
            <div className="max-w-2xl">
              <h1 className="mb-4 animate-fade-in">{BANNERS[currentBanner].title}</h1>
              <p className="text-xl mb-6 opacity-90">{BANNERS[currentBanner].subtitle}</p>
              <div className="flex gap-4">
                <button className="bg-white text-teal-600 px-8 py-3 rounded-xl hover:bg-opacity-90 transition-all transform hover:scale-105 shadow-lg">
                  Xarid qilish
                </button>
                <button className="border-2 border-white text-white px-8 py-3 rounded-xl hover:bg-white hover:bg-opacity-10 transition-all">
                  Batafsil
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Banner Controls */}
        <div className="absolute bottom-6 right-6 flex gap-2">
          {BANNERS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentBanner(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                idx === currentBanner ? 'bg-white w-8' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1 search-container">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Mahsulot, brend yoki kategoriya qidiring..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setShowSearchResults(e.target.value.length > 0);
              }}
              onFocus={() => setShowSearchResults(searchTerm.length > 0)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-600 focus:border-transparent"
            />
            
            {/* Search Results Dropdown */}
            {showSearchResults && searchTerm && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-200 max-h-96 overflow-y-auto z-50">
                {filteredProducts.length > 0 ? (
                  <div className="p-2">
                    {filteredProducts.slice(0, 5).map(product => (
                      <button
                        key={product.id}
                        onClick={() => {
                          onProductClick(product);
                          setShowSearchResults(false);
                          setSearchTerm('');
                        }}
                        className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                      >
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                          <ImageWithFallback
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 text-left">
                          <h4 className="line-clamp-1">{product.name}</h4>
                          <p className="text-sm text-gray-500">{product.category}</p>
                          <p className="text-teal-600">{formatPrice(product.price)}</p>
                        </div>
                      </button>
                    ))}
                    {filteredProducts.length > 5 && (
                      <div className="text-center text-sm text-gray-500 p-2">
                        va yana {filteredProducts.length - 5} ta natija...
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-8 text-center text-gray-500">
                    Mahsulot topilmadi
                  </div>
                )}
              </div>
            )}
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-6 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-600 focus:border-transparent"
          >
            <option value="default">Saralash</option>
            <option value="price-low">Arzon avval</option>
            <option value="price-high">Qimmat avval</option>
            <option value="popular">Mashhur</option>
          </select>
        </div>
      </div>

      {/* Categories Grid */}
      <div>
        <h2 className="mb-6 flex items-center gap-2">
          <span className="w-1 h-8 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></span>
          Kategoriyalar
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {CATEGORIES.map((category) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.name;
            return (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`group relative p-6 rounded-2xl transition-all transform hover:scale-105 ${
                  isSelected
                    ? 'bg-gradient-to-br ' + category.color + ' text-white shadow-xl'
                    : 'bg-white hover:shadow-lg'
                }`}
              >
                <Icon className={`w-8 h-8 mx-auto mb-2 ${isSelected ? 'text-white' : 'text-gray-600 group-hover:text-purple-600'}`} />
                <p className={`text-sm text-center ${isSelected ? 'text-white' : 'text-gray-700'}`}>
                  {category.name}
                </p>
              </button>
            );
          })}
        </div>
        {selectedCategory !== 'Hammasi' && (
          <button
            onClick={() => setSelectedCategory('Hammasi')}
            className="mt-4 text-purple-600 hover:text-purple-700 flex items-center gap-2"
          >
            ← Barcha kategoriyalar
          </button>
        )}
      </div>

      {/* Flash Sale / Aksiya */}
      <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-3xl p-8 text-white shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Zap className="w-8 h-8" />
            <h2 className="text-white">Tezkor savdo!</h2>
          </div>
          <div className="flex gap-2">
            <div className="bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-lg">
              <div className="text-sm">Soat</div>
              <div>12</div>
            </div>
            <div className="bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-lg">
              <div className="text-sm">Daqiqa</div>
              <div>34</div>
            </div>
            <div className="bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-lg">
              <div className="text-sm">Soniya</div>
              <div>56</div>
            </div>
          </div>
        </div>
        <p className="text-lg opacity-90 mb-4">Chegirma tugashiga kam vaqt qoldi! ⚡</p>
      </div>

      {/* New Products */}
      <div>
        <h2 className="mb-6 flex items-center gap-2">
          <span className="w-1 h-8 bg-gradient-to-b from-blue-600 to-cyan-600 rounded-full"></span>
          Yangi kelganlar
          <TrendingUp className="w-6 h-6 text-blue-600" />
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onProductClick={onProductClick}
              addToCart={addToCart}
              formatPrice={formatPrice}
              isFavorite={favorites.includes(product.id)}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      </div>

      {/* Popular Products */}
      <div>
        <h2 className="mb-6 flex items-center gap-2">
          <span className="w-1 h-8 bg-gradient-to-b from-green-600 to-teal-600 rounded-full"></span>
          Mashhur mahsulotlar
          <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onProductClick={onProductClick}
              addToCart={addToCart}
              formatPrice={formatPrice}
              isFavorite={favorites.includes(product.id)}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      </div>

      {/* All Products */}
      <div>
        <h2 className="mb-6 flex items-center gap-2">
          <span className="w-1 h-8 bg-gradient-to-b from-teal-600 to-yellow-500 rounded-full"></span>
          Barcha mahsulotlar
        </h2>
        {sortedProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl">
            <p className="text-gray-500 text-lg">Mahsulotlar topilmadi</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sortedProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onProductClick={onProductClick}
                addToCart={addToCart}
                formatPrice={formatPrice}
                isFavorite={favorites.includes(product.id)}
                toggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </div>

      {/* Newsletter */}
      <div className="relative bg-gradient-to-r from-teal-600 to-yellow-500 rounded-3xl overflow-hidden shadow-2xl">
        <div className="absolute inset-0 opacity-10">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200"
            alt="Newsletter"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative p-12 text-white text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="mb-4 text-white">📧 Yangiliklardan xabardor bo'ling!</h2>
            <p className="text-lg mb-6 opacity-90">
              Maxsus takliflar va chegirmalar haqida birinchilardan bo'lib bilib oling
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Email manzilingizni kiriting"
                className="flex-1 px-6 py-4 rounded-xl text-gray-900 border-2 border-transparent focus:border-white focus:outline-none"
              />
              <button className="bg-white text-teal-600 px-8 py-4 rounded-xl hover:bg-opacity-90 transition-all transform hover:scale-105 shadow-lg whitespace-nowrap">
                ✅ Obuna bo'lish
              </button>
            </div>
            <p className="text-sm mt-4 opacity-80">
              🎁 Obuna bo'lib, 10% chegirma kuponini oling!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProductCardProps {
  product: Product;
  onProductClick: (product: Product) => void;
  addToCart: (product: Product) => void;
  formatPrice: (price: number) => string;
  isFavorite: boolean;
  toggleFavorite: (id: string) => void;
}

function ProductCard({ product, onProductClick, addToCart, formatPrice, isFavorite, toggleFavorite }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative">
        <div
          onClick={() => onProductClick(product)}
          className="cursor-pointer aspect-square overflow-hidden bg-gray-100"
        >
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        <button
          onClick={() => toggleFavorite(product.id)}
          className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        >
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
        </button>
        {product.stock <= 5 && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs shadow-lg">
            Kam qoldi!
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="text-xs text-teal-600 mb-1">{product.category}</div>
        <h3 className="mb-2 line-clamp-2 min-h-[3rem]">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          ))}
          <span className="text-sm text-gray-500 ml-1">(4.8)</span>
        </div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-teal-600">{formatPrice(product.price)}</span>
          <span className="text-sm text-gray-500">Omborda: {product.stock}</span>
        </div>
        <button
          onClick={() => addToCart(product)}
          className="w-full bg-gradient-to-r from-teal-600 to-yellow-500 hover:from-teal-700 hover:to-yellow-600 text-white py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-105 shadow-lg"
        >
          <ShoppingCart className="w-4 h-4" />
          Savatga
        </button>
      </div>
    </div>
  );
}