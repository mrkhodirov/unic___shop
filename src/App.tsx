import { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Heart } from 'lucide-react';
import { HomePage } from './components/HomePage';
import { AdminPanel } from './components/AdminPanel';
import { CartPage } from './components/CartPage';
import { ProductDetail } from './components/ProductDetail';
import { FavoritesPage } from './components/FavoritesPage';
import { Product, CartItem } from './types';
import logoImage from 'figma:asset/a413644a7c825718284d4e5eae5a030b1db8d91d.png';

type Page = 'home' | 'admin' | 'cart' | 'product' | 'favorites';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem('unicShopCart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('unicShopCart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('unicShopFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('unicShopFavorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product');
    setMobileMenuOpen(false);
  };

  const handleNavigation = (page: Page) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    if (page !== 'product') {
      setSelectedProduct(null);
    }
  };

  const addToFavorites = (product: Product) => {
    setFavorites(prevFavorites => {
      const existingItem = prevFavorites.find(item => item.id === product.id);
      if (!existingItem) {
        return [...prevFavorites, product];
      }
      return prevFavorites;
    });
  };

  const removeFromFavorites = (productId: string) => {
    setFavorites(prevFavorites => prevFavorites.filter(item => item.id !== productId));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-teal-50 to-yellow-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50 border-b-2 border-teal-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <button
              onClick={() => handleNavigation('home')}
              className="flex items-center gap-3 hover:opacity-80 transition-opacity group"
            >
              <img src={logoImage} alt="UNIC SHOP" className="h-10 transform group-hover:scale-105 transition-transform" />
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <button
                onClick={() => handleNavigation('home')}
                className={`hover:text-teal-600 transition-colors relative group ${
                  currentPage === 'home' ? 'text-teal-600' : 'text-gray-700'
                }`}
              >
                Bosh sahifa
                {currentPage === 'home' && (
                  <span className="absolute -bottom-4 left-0 right-0 h-1 bg-gradient-to-r from-teal-600 to-yellow-500 rounded-full"></span>
                )}
              </button>
              <button
                onClick={() => handleNavigation('favorites')}
                className={`hover:text-teal-600 transition-colors relative group ${
                  currentPage === 'favorites' ? 'text-teal-600' : 'text-gray-700'
                }`}
              >
                <Heart className="w-5 h-5 inline-block mr-1" />
                Sevimlilar
                {currentPage === 'favorites' && (
                  <span className="absolute -bottom-4 left-0 right-0 h-1 bg-gradient-to-r from-teal-600 to-yellow-500 rounded-full"></span>
                )}
              </button>
              <button
                onClick={() => handleNavigation('cart')}
                className="relative flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-teal-50 transition-all group"
              >
                <ShoppingCart className="w-5 h-5 text-gray-700 group-hover:text-teal-600 transition-colors" />
                <span className="text-gray-700 group-hover:text-teal-600 transition-colors">Savat</span>
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs animate-bounce">
                    {totalItems}
                  </span>
                )}
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden py-4 border-t">
              <div className="flex flex-col gap-4">
                <button
                  onClick={() => handleNavigation('home')}
                  className={`text-left hover:text-teal-600 transition-colors ${
                    currentPage === 'home' ? 'text-teal-600' : 'text-gray-700'
                  }`}
                >
                  Bosh sahifa
                </button>
                <button
                  onClick={() => handleNavigation('favorites')}
                  className={`text-left flex items-center gap-2 hover:text-teal-600 transition-colors ${
                    currentPage === 'favorites' ? 'text-teal-600' : 'text-gray-700'
                  }`}
                >
                  <Heart className="w-5 h-5" />
                  Sevimlilar
                </button>
                <button
                  onClick={() => handleNavigation('cart')}
                  className="text-left flex items-center gap-2 hover:text-teal-600 transition-colors"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Savat
                  {totalItems > 0 && (
                    <span className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-full px-2 py-1 text-xs">
                      {totalItems}
                    </span>
                  )}
                </button>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentPage === 'home' && (
          <HomePage addToCart={addToCart} onProductClick={handleProductClick} />
        )}
        {currentPage === 'admin' && <AdminPanel />}
        {currentPage === 'cart' && (
          <CartPage
            cart={cart}
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
          />
        )}
        {currentPage === 'favorites' && (
          <FavoritesPage addToCart={addToCart} onProductClick={handleProductClick} />
        )}
        {currentPage === 'product' && selectedProduct && (
          <ProductDetail product={selectedProduct} addToCart={addToCart} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-teal-900 to-teal-800 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <button
                onClick={() => handleNavigation('admin')}
                className="flex items-center gap-3 mb-4 hover:opacity-80 transition-opacity group"
              >
                <img src={logoImage} alt="UNIC SHOP" className="h-12 transform group-hover:scale-105 transition-transform" />
              </button>
              <p className="text-gray-300 text-sm mb-4">
                Eng yaxshi mahsulotlar eng qulay narxlarda. Ishonch va sifat kafolati bilan.
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition-all">
                  <span className="text-lg">📘</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition-all">
                  <span className="text-lg">📷</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition-all">
                  <span className="text-lg">✈️</span>
                </a>
              </div>
            </div>
            <div>
              <h3 className="mb-4">Xizmatlar</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Buyurtma berish</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Yetkazib berish</a></li>
                <li><a href="#" className="hover:text-white transition-colors">To'lov usullari</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Qaytarish</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4">Aloqa</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>📞 Tel: +998 90 123 45 67</li>
                <li>📧 Email: info@unicshop.uz</li>
                <li>⏰ Ish vaqti: 9:00 - 21:00</li>
                <li>🏢 Dushanba-Yakshanba</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4">Manzil</h3>
              <p className="text-gray-400 text-sm">
                🏠 Toshkent shahar<br />
                Amir Temur ko'chasi 123<br />
                📍 Metro: Amir Temur Hiyoboni
              </p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center">
              © 2025 UNIC SHOP. Barcha huquqlar himoyalangan.
            </p>
            <div className="flex gap-6 text-gray-400 text-sm">
              <a href="#" className="hover:text-white transition-colors">Foydalanish shartlari</a>
              <a href="#" className="hover:text-white transition-colors">Maxfiylik siyosati</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}