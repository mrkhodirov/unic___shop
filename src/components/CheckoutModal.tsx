import { useState } from 'react';
import { X, User, Phone, Send, ShoppingBag } from 'lucide-react';
import { CartItem, CustomerInfo } from '../types';

interface CheckoutModalProps {
  cart: CartItem[];
  total: number;
  onClose: () => void;
  onConfirm: (customerInfo: CustomerInfo) => void;
}

export function CheckoutModal({ cart, total, onClose, onConfirm }: CheckoutModalProps) {
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    name: '',
    phone: '+998',
    telegram: '@'
  });
  const [errors, setErrors] = useState<Partial<CustomerInfo>>({});

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price) + " so'm";
  };

  const validateForm = () => {
    const newErrors: Partial<CustomerInfo> = {};

    if (!customerInfo.name.trim()) {
      newErrors.name = 'Ismingizni kiriting';
    }

    const phoneRegex = /^\+998[0-9]{9}$/;
    if (!phoneRegex.test(customerInfo.phone)) {
      newErrors.phone = 'To\'g\'ri telefon raqam kiriting (+998XXXXXXXXX)';
    }

    if (!customerInfo.telegram.startsWith('@') || customerInfo.telegram.length < 2) {
      newErrors.telegram = 'Telegram username kiriting (@username)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onConfirm(customerInfo);
    }
  };

  const handlePhoneChange = (value: string) => {
    // Ensure it starts with +998
    if (!value.startsWith('+998')) {
      value = '+998';
    }
    // Only allow numbers after +998
    const numbers = value.slice(4).replace(/\D/g, '');
    setCustomerInfo({ ...customerInfo, phone: '+998' + numbers.slice(0, 9) });
  };

  const handleTelegramChange = (value: string) => {
    // Ensure it starts with @
    if (!value.startsWith('@')) {
      value = '@' + value.replace('@', '');
    }
    setCustomerInfo({ ...customerInfo, telegram: value });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gradient-to-r from-teal-600 to-teal-700 text-white p-6 rounded-t-3xl">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-white mb-1">Buyurtmani rasmiylashtirish</h2>
              <p className="text-teal-100 text-sm">Ma'lumotlaringizni kiriting</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-full transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Order Summary */}
          <div className="mb-6 bg-gradient-to-br from-teal-50 to-yellow-50 rounded-2xl p-4">
            <h3 className="mb-3 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-teal-600" />
              Sizning buyurtmangiz
            </h3>
            <div className="space-y-2 mb-3">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-700">
                    {item.name} x {item.quantity}
                  </span>
                  <span className="text-gray-900">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-teal-200 pt-2 flex justify-between">
              <span className="text-teal-900">Jami:</span>
              <span className="text-teal-900">{formatPrice(total)}</span>
            </div>
          </div>

          {/* Customer Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm mb-2 text-gray-700 flex items-center gap-2">
                <User className="w-4 h-4 text-teal-600" />
                Ismingiz
              </label>
              <input
                type="text"
                value={customerInfo.name}
                onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all ${
                  errors.name ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Masalan: Aziz Azizov"
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm mb-2 text-gray-700 flex items-center gap-2">
                <Phone className="w-4 h-4 text-teal-600" />
                Telefon raqamingiz
              </label>
              <input
                type="tel"
                value={customerInfo.phone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all ${
                  errors.phone ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="+998901234567"
              />
              {errors.phone && (
                <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-sm mb-2 text-gray-700 flex items-center gap-2">
                <Send className="w-4 h-4 text-teal-600" />
                Telegram username
              </label>
              <input
                type="text"
                value={customerInfo.telegram}
                onChange={(e) => handleTelegramChange(e.target.value)}
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all ${
                  errors.telegram ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="@username"
              />
              {errors.telegram && (
                <p className="text-red-500 text-xs mt-1">{errors.telegram}</p>
              )}
              <p className="text-xs text-gray-500 mt-1">
                💡 Telegram'dagi username'ingizni kiriting (@ belgisi bilan)
              </p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
              <p className="text-sm text-gray-700">
                📞 Buyurtmangiz qabul qilingandan so'ng, siz bilan bog'lanib buyurtmani tasdiqlaymiz.
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white py-3 rounded-xl transition-all transform hover:scale-105 shadow-lg"
              >
                Buyurtmani tasdiqlash
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl transition-all"
              >
                Bekor qilish
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
