import { ShoppingCart, Package, Shield, Truck } from 'lucide-react';
import { Product } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductDetailProps {
  product: Product;
  addToCart: (product: Product) => void;
}

export function ProductDetail({ product, addToCart }: ProductDetailProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price) + " so'm";
  };

  return (
    <div>
      <div className="bg-white rounded-xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
          {/* Image */}
          <div className="aspect-square rounded-xl overflow-hidden bg-gray-100">
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <div className="text-sm text-purple-600 mb-2">{product.category}</div>
            <h1 className="mb-4">{product.name}</h1>
            <div className="text-purple-600 mb-6">{formatPrice(product.price)}</div>
            
            <div className="mb-6">
              <h3 className="mb-2">Tavsif</h3>
              <p className="text-gray-600">{product.description}</p>
            </div>

            <div className="mb-6">
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg ${
                product.stock > 10 ? 'bg-green-100 text-green-700' :
                product.stock > 0 ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                <Package className="w-4 h-4" />
                <span>
                  {product.stock > 0 ? `Omborda ${product.stock} ta mavjud` : 'Omborda yo\'q'}
                </span>
              </div>
            </div>

            <button
              onClick={() => addToCart(product)}
              disabled={product.stock === 0}
              className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors mb-6"
            >
              <ShoppingCart className="w-5 h-5" />
              {product.stock > 0 ? 'Savatga qo\'shish' : 'Omborda yo\'q'}
            </button>

            {/* Features */}
            <div className="border-t pt-6 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <Truck className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="mb-1">Bepul yetkazib berish</h4>
                  <p className="text-sm text-gray-600">Barcha buyurtmalar uchun</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="mb-1">Kafolat</h4>
                  <p className="text-sm text-gray-600">1 yillik rasmiy kafolat</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <Package className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="mb-1">Qaytarish</h4>
                  <p className="text-sm text-gray-600">14 kun ichida qaytarish mumkin</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
