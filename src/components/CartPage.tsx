import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { CartItem, CustomerInfo, Order } from '../types';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { CheckoutModal } from './CheckoutModal';
import { useState } from 'react';

interface CartPageProps {
  cart: CartItem[];
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
}

export function CartPage({ cart, removeFromCart, updateQuantity }: CartPageProps) {
  const [showCheckout, setShowCheckout] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price) + " so'm";
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal > 500000 ? 0 : 50000;
  const total = subtotal + delivery;

  const handleCheckout = (customerInfo: CustomerInfo) => {
    const order: Order = {
      id: Date.now().toString(),
      customer: customerInfo,
      items: [...cart],
      total: total,
      date: new Date().toISOString(),
      status: 'pending'
    };

    // Save order
    const savedOrders = localStorage.getItem('unicShopOrders');
    const orders = savedOrders ? JSON.parse(savedOrders) : [];
    orders.unshift(order); // Add to beginning
    localStorage.setItem('unicShopOrders', JSON.stringify(orders));

    // Clear cart
    cart.forEach(item => removeFromCart(item.id));
    
    setShowCheckout(false);
    alert('✅ Buyurtmangiz muvaffaqiyatli qabul qilindi! Tez orada siz bilan bog\'lanamiz.');
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="mb-2 flex items-center gap-2">
          <span className="w-1 h-10 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></span>
          Savat
        </h1>
        <p className="text-gray-600">Sizning xarid savatchangiz</p>
      </div>

      {cart.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-lg">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-purple-600" />
          </div>
          <h2 className="mb-2">Savatingiz bo'sh</h2>
          <p className="text-gray-600">Mahsulotlar qo'shishni boshlang!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <div key={item.id} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow">
                <div className="flex gap-4">
                  <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 shadow-sm">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="mb-1">{item.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{item.category}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-purple-600">{formatPrice(item.price)}</span>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          disabled={item.quantity >= item.stock}
                          className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="ml-2 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    {item.quantity >= item.stock && (
                      <p className="text-xs text-orange-600 mt-2">
                        Omborda {item.stock} ta mavjud
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-24">
              <h2 className="mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></span>
                Buyurtma
              </h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Mahsulotlar:</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Yetkazib berish:</span>
                  <span className={delivery === 0 ? 'text-green-600' : ''}>
                    {delivery === 0 ? 'Bepul! 🎉' : formatPrice(delivery)}
                  </span>
                </div>
                {subtotal < 500000 && subtotal > 0 && (
                  <p className="text-xs text-orange-600 bg-orange-50 p-2 rounded-lg">
                    500,000 so'mdan yuqori xarid qiling va yetkazib berish bepul bo'lsin!
                  </p>
                )}
                <div className="border-t pt-3 flex justify-between">
                  <span>Jami:</span>
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setShowCheckout(true)}
                className="w-full bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white py-3 rounded-xl transition-all transform hover:scale-105 shadow-lg"
              >
                Buyurtma berish
              </button>
              <p className="text-xs text-gray-500 text-center mt-4">
                🔒 Xavfsiz to'lov va maxfiylik kafolatlanadi
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <CheckoutModal
          cart={cart}
          total={total}
          onClose={() => setShowCheckout(false)}
          onConfirm={handleCheckout}
        />
      )}
    </div>
  );
}