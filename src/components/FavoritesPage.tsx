import { useState, useEffect } from 'react';
import { Heart, ShoppingBag, ShoppingCart, Star } from 'lucide-react';
import { Product } from '../types';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface FavoritesPageProps {
  addToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
}

export function FavoritesPage({ addToCart, onProductClick }: FavoritesPageProps) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('unicShopFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }

    const savedProducts = localStorage.getItem('unicShopProducts');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    }
  }, []);

  const favoriteProducts = products.filter(product => favorites.includes(product.id));

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price) + " so'm";
  };

  const removeFavorite = (productId: string) => {
    const newFavorites = favorites.filter(id => id !== productId);
    setFavorites(newFavorites);
    localStorage.setItem('unicShopFavorites', JSON.stringify(newFavorites));
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="mb-2 flex items-center gap-2">
          <span className="w-1 h-10 bg-gradient-to-b from-pink-500 to-red-500 rounded-full"></span>
          Sevimlilar
          <Heart className="w-8 h-8 text-red-500 fill-red-500" />
        </h1>
        <p className="text-gray-600">Sizning sevimli mahsulotlaringiz</p>
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-lg">
          <div className="w-24 h-24 bg-gradient-to-br from-pink-100 to-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-12 h-12 text-pink-600" />
          </div>
          <h2 className="mb-2">Sevimlilar ro'yxati bo'sh</h2>
          <p className="text-gray-600">Mahsulotlarni sevimli qilish uchun ❤️ tugmasini bosing</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {favoriteProducts.map(product => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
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
                  onClick={() => removeFavorite(product.id)}
                  className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                >
                  <Heart className="w-5 h-5 fill-red-500 text-red-500" />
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
          ))}
        </div>
      )}
    </div>
  );
}
