import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X, LogOut, Key, Upload, Package } from 'lucide-react';
import { Product } from '../types';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { AdminLogin } from './AdminLogin';
import { ChangePassword } from './ChangePassword';
import { OrdersPanel } from './OrdersPanel';

export function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<Product, 'id'>>({
    name: '',
    price: 0,
    image: '',
    category: '',
    description: '',
    stock: 0
  });

  useEffect(() => {
    // Check if admin is already logged in
    const isLoggedIn = localStorage.getItem('unicShopAdminAuth') === 'true';
    setIsAuthenticated(isLoggedIn);
    
    if (isLoggedIn) {
      loadProducts();
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    loadProducts();
  };

  const handleLogout = () => {
    localStorage.removeItem('unicShopAdminAuth');
    setIsAuthenticated(false);
    resetForm();
  };

  const loadProducts = () => {
    const savedProducts = localStorage.getItem('unicShopProducts');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    }
  };

  const saveProducts = (updatedProducts: Product[]) => {
    localStorage.setItem('unicShopProducts', JSON.stringify(updatedProducts));
    setProducts(updatedProducts);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingId) {
      // Update existing product
      const updatedProducts = products.map(p =>
        p.id === editingId ? { ...formData, id: editingId } : p
      );
      saveProducts(updatedProducts);
      setEditingId(null);
    } else {
      // Add new product
      const newProduct: Product = {
        ...formData,
        id: Date.now().toString()
      };
      saveProducts([...products, newProduct]);
      setIsAdding(false);
    }
    
    resetForm();
  };

  const handleEdit = (product: Product) => {
    setFormData({
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      description: product.description,
      stock: product.stock
    });
    setEditingId(product.id);
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Rostdan ham bu mahsulotni o\'chirmoqchimisiz?')) {
      const updatedProducts = products.filter(p => p.id !== id);
      saveProducts(updatedProducts);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      price: 0,
      image: '',
      category: '',
      description: '',
      stock: 0
    });
    setIsAdding(false);
    setEditingId(null);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price) + " so'm";
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        alert('Rasm hajmi 2MB dan oshmasligi kerak!');
        return;
      }

      // Check file type
      if (!file.type.startsWith('image/')) {
        alert('Faqat rasm fayllarini yuklash mumkin!');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  // If not authenticated, show login page
  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="mb-2 flex items-center gap-2">
            <span className="w-1 h-10 bg-gradient-to-b from-teal-600 to-yellow-500 rounded-full"></span>
            Admin Panel
          </h1>
          <p className="text-gray-600">Mahsulotlar va buyurtmalarni boshqarish</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowChangePassword(true)}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-xl flex items-center gap-2 transition-all shadow-lg"
          >
            <Key className="w-5 h-5" />
            Login/Parol
          </button>
          <button
            onClick={handleLogout}
            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-6 py-3 rounded-xl flex items-center gap-2 transition-all shadow-lg"
          >
            <LogOut className="w-5 h-5" />
            Chiqish
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setActiveTab('products')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
            activeTab === 'products'
              ? 'bg-gradient-to-r from-teal-600 to-teal-700 text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          <Package className="w-5 h-5" />
          Mahsulotlar
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
            activeTab === 'orders'
              ? 'bg-gradient-to-r from-teal-600 to-teal-700 text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          <Package className="w-5 h-5" />
          Buyurtmalar
        </button>
      </div>

      {/* Change Password Modal */}
      {showChangePassword && (
        <ChangePassword onClose={() => setShowChangePassword(false)} />
      )}

      {/* Content */}
      {activeTab === 'orders' ? (
        <OrdersPanel />
      ) : (
        <>
          {/* Products section header */}
          {!isAdding && !editingId && (
            <div className="mb-6">
              <button
                onClick={() => setIsAdding(true)}
                className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white px-6 py-3 rounded-xl flex items-center gap-2 transition-all shadow-lg"
              >
                <Plus className="w-5 h-5" />
                Yangi mahsulot
              </button>
            </div>
          )}

          {/* Add/Edit Form */}
          {(isAdding || editingId) && (
            <div className="bg-white rounded-xl p-6 mb-8 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2>{editingId ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot qo\'shish'}</h2>
                <button
                  onClick={resetForm}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">Mahsulot nomi</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                      placeholder="Masalan: Samsung Galaxy S23"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">Kategoriya</label>
                    <input
                      type="text"
                      required
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                      placeholder="Masalan: Elektronika"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">Narxi (so'm)</label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">Omborda</label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                      placeholder="0"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-2 text-gray-700">Rasm</label>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <label className="flex-1 cursor-pointer">
                        <div className="w-full px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-600 transition-colors flex items-center justify-center gap-2 text-gray-600 hover:text-purple-600">
                          <Upload className="w-5 h-5" />
                          <span>Qurilmadan rasm yuklash</span>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                    {formData.image && (
                      <div className="relative w-32 h-32 rounded-lg overflow-hidden bg-gray-100">
                        <ImageWithFallback
                          src={formData.image}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, image: '' })}
                          className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full hover:bg-red-700"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                    {!formData.image && (
                      <p className="text-xs text-gray-500">
                        Rasm yuklash majburiy. Max hajm: 2MB
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-2 text-gray-700">Tavsif</label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                    rows={3}
                    placeholder="Mahsulot haqida ma'lumot..."
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    Saqlash
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2 rounded-lg transition-colors"
                  >
                    Bekor qilish
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Products List */}
          {activeTab === 'products' && (
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm text-gray-700">Rasm</th>
                      <th className="px-6 py-3 text-left text-sm text-gray-700">Nomi</th>
                      <th className="px-6 py-3 text-left text-sm text-gray-700">Kategoriya</th>
                      <th className="px-6 py-3 text-left text-sm text-gray-700">Narxi</th>
                      <th className="px-6 py-3 text-left text-sm text-gray-700">Omborda</th>
                      <th className="px-6 py-3 text-right text-sm text-gray-700">Amallar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {products.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                          Hali mahsulotlar yo'q. Yangi mahsulot qo'shing!
                        </td>
                      </tr>
                    ) : (
                      products.map(product => (
                        <tr key={product.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                              <ImageWithFallback
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-gray-900">{product.name}</div>
                            <div className="text-sm text-gray-500 line-clamp-1">{product.description}</div>
                          </td>
                          <td className="px-6 py-4 text-gray-700">{product.category}</td>
                          <td className="px-6 py-4 text-gray-900">{formatPrice(product.price)}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded text-sm ${
                              product.stock > 10 ? 'bg-green-100 text-green-700' :
                              product.stock > 0 ? 'bg-yellow-100 text-yellow-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                              {product.stock}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => handleEdit(product)}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDelete(product.id)}
                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}