import { useState, useEffect } from 'react';
import { Package, User, Phone, Send, Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Order } from '../types';

export function OrdersPanel() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed' | 'cancelled'>('all');

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    const savedOrders = localStorage.getItem('unicShopOrders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    const updatedOrders = orders.map(order =>
      order.id === orderId ? { ...order, status } : order
    );
    setOrders(updatedOrders);
    localStorage.setItem('unicShopOrders', JSON.stringify(updatedOrders));
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price) + " so'm";
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('uz-UZ', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredOrders = orders.filter(order => {
    if (filter === 'all') return true;
    return order.status === filter;
  });

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    completed: orders.filter(o => o.status === 'completed').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="mb-2 flex items-center gap-2">
          <span className="w-1 h-10 bg-gradient-to-b from-teal-600 to-yellow-500 rounded-full"></span>
          Buyurtmalar
        </h1>
        <p className="text-gray-600">Mijozlar buyurtmalari va ma'lumotlari</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Package className="w-8 h-8 opacity-80" />
            <span className="text-3xl">{stats.total}</span>
          </div>
          <p className="text-blue-100">Jami buyurtmalar</p>
        </div>
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8 opacity-80" />
            <span className="text-3xl">{stats.pending}</span>
          </div>
          <p className="text-yellow-100">Kutilmoqda</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-8 h-8 opacity-80" />
            <span className="text-3xl">{stats.completed}</span>
          </div>
          <p className="text-green-100">Bajarilgan</p>
        </div>
        <div className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <XCircle className="w-8 h-8 opacity-80" />
            <span className="text-3xl">{stats.cancelled}</span>
          </div>
          <p className="text-red-100">Bekor qilingan</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-xl transition-all ${
            filter === 'all'
              ? 'bg-gradient-to-r from-teal-600 to-teal-700 text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          Hammasi
        </button>
        <button
          onClick={() => setFilter('pending')}
          className={`px-4 py-2 rounded-xl transition-all ${
            filter === 'pending'
              ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          Kutilmoqda
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`px-4 py-2 rounded-xl transition-all ${
            filter === 'completed'
              ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          Bajarilgan
        </button>
        <button
          onClick={() => setFilter('cancelled')}
          className={`px-4 py-2 rounded-xl transition-all ${
            filter === 'cancelled'
              ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          Bekor qilingan
        </button>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Buyurtmalar yo'q</p>
          </div>
        ) : (
          filteredOrders.map(order => (
            <div key={order.id} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Customer Info */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-4 py-1 rounded-full text-sm ${
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      order.status === 'completed' ? 'bg-green-100 text-green-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {order.status === 'pending' ? '⏳ Kutilmoqda' :
                       order.status === 'completed' ? '✅ Bajarilgan' :
                       '❌ Bekor qilingan'}
                    </span>
                    <span className="text-sm text-gray-500">#{order.id.slice(0, 8)}</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl">
                      <User className="w-5 h-5 text-teal-600" />
                      <div>
                        <p className="text-xs text-gray-500">Mijoz</p>
                        <p className="text-gray-900">{order.customer.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl">
                      <Phone className="w-5 h-5 text-teal-600" />
                      <div>
                        <p className="text-xs text-gray-500">Telefon</p>
                        <p className="text-gray-900">{order.customer.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl">
                      <Send className="w-5 h-5 text-teal-600" />
                      <div>
                        <p className="text-xs text-gray-500">Telegram</p>
                        <p className="text-gray-900">{order.customer.telegram}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl">
                      <Calendar className="w-5 h-5 text-teal-600" />
                      <div>
                        <p className="text-xs text-gray-500">Sana</p>
                        <p className="text-gray-900 text-sm">{formatDate(order.date)}</p>
                      </div>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="bg-gradient-to-br from-teal-50 to-yellow-50 p-4 rounded-xl">
                    <h4 className="text-sm mb-2 text-gray-700">Buyurtma tarkibi:</h4>
                    <div className="space-y-1">
                      {order.items.map(item => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="text-gray-700">{item.name} x {item.quantity}</span>
                          <span className="text-gray-900">{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-teal-200 mt-2 pt-2 flex justify-between">
                      <span className="text-teal-900">Jami:</span>
                      <span className="text-teal-900">{formatPrice(order.total)}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  {order.status === 'pending' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => updateOrderStatus(order.id, 'completed')}
                        className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-2 rounded-lg transition-all"
                      >
                        ✅ Bajarildi
                      </button>
                      <button
                        onClick={() => updateOrderStatus(order.id, 'cancelled')}
                        className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-2 rounded-lg transition-all"
                      >
                        ❌ Bekor qilish
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
