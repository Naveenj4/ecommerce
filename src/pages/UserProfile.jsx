import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Heart, Package, Settings, Edit3, Shield, Award, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchOrders } from '../services/api';

const UserProfile = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (activeTab === 'orders') {
      fetchOrders().then(setOrders).catch(console.error);
    }
  }, [activeTab]);

  const favorites = [
    { id: 1, name: 'Organic Brown Basmati Rice', price: 350, image: 'https://placehold.co/100x100/e1f0e1/2f6d2f?text=Rice' },
    { id: 2, name: 'A2 Gir Cow Ghee', price: 1200, image: 'https://placehold.co/100x100/e1f0e1/2f6d2f?text=Ghee' },
    { id: 3, name: 'Wild Forest Honey', price: 650, image: 'https://placehold.co/100x100/e1f0e1/2f6d2f?text=Honey' },
  ];

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen pb-20 bg-brand-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-100">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User size={40} className="text-brand-600" />
                </div>
                <h3 className="font-bold text-lg text-slate-800">{user?.name || 'John Doe'}</h3>
                <p className="text-slate-500 text-sm">{user?.email || 'john@example.com'}</p>
              </div>

              <nav className="space-y-2">
                {[
                  { id: 'profile', label: 'Profile', icon: User },
                  { id: 'orders', label: 'My Orders', icon: Package },
                  { id: 'favorites', label: 'Wishlist', icon: Heart },
                  { id: 'addresses', label: 'Addresses', icon: MapPin },
                  { id: 'settings', label: 'Settings', icon: Settings },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === tab.id
                      ? 'bg-brand-600 text-white'
                      : 'text-slate-600 hover:bg-brand-50'
                      }`}
                  >
                    <tab.icon size={18} />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                ))}
              </nav>

              <div className="mt-6 pt-6 border-t border-slate-200">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                >
                  <Shield size={18} />
                  <span className="font-medium">Logout</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-100">
              {activeTab === 'profile' && (
                <div>
                  <h2 className="text-2xl font-bold text-brand-900 mb-6">Profile Information</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="text"
                          defaultValue={user?.name || 'John Doe'}
                          className="flex-1 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-200 focus:border-brand-500 outline-none transition-all"
                        />
                        <button className="p-3 border border-slate-200 rounded-xl hover:bg-brand-50 transition-colors">
                          <Edit3 size={18} />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="email"
                          defaultValue={user?.email || 'john@example.com'}
                          className="flex-1 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-200 focus:border-brand-500 outline-none transition-all"
                        />
                        <button className="p-3 border border-slate-200 rounded-xl hover:bg-brand-50 transition-colors">
                          <Edit3 size={18} />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="tel"
                          defaultValue="+1 (555) 123-4567"
                          className="flex-1 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-200 focus:border-brand-500 outline-none transition-all"
                        />
                        <button className="p-3 border border-slate-200 rounded-xl hover:bg-brand-50 transition-colors">
                          <Edit3 size={18} />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Member Since</label>
                      <div className="px-4 py-3 border border-slate-200 rounded-xl bg-slate-50">
                        January 2024
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-200">
                    <h3 className="font-bold text-lg text-slate-800 mb-4">Account Security</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <button className="p-4 border border-slate-200 rounded-xl hover:bg-brand-50 transition-colors text-left">
                        <div className="font-medium text-slate-800">Change Password</div>
                        <div className="text-sm text-slate-500">Update your account password</div>
                      </button>
                      <button className="p-4 border border-slate-200 rounded-xl hover:bg-brand-50 transition-colors text-left">
                        <div className="font-medium text-slate-800">Two-Factor Authentication</div>
                        <div className="text-sm text-slate-500">Add extra security to your account</div>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'orders' && (
                <div>
                  <h2 className="text-2xl font-bold text-brand-900 mb-6">My Orders</h2>

                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="border border-slate-200 rounded-xl p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="font-bold text-slate-800">Order #{order.id}</h3>
                            <p className="text-slate-500 text-sm">{order.date}</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.status === 'Delivered'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-amber-100 text-amber-700'
                            }`}>
                            {order.status}
                          </span>
                        </div>

                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-slate-600">Total: <span className="font-bold">₹{order.total}</span></p>
                            <p className="text-slate-500 text-sm">{order.status === 'Delivered' ? 'Delivered on Jan 18, 2024' : 'Expected delivery soon'}</p>
                          </div>
                          <button className="text-brand-600 hover:underline font-medium">
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'favorites' && (
                <div>
                  <h2 className="text-2xl font-bold text-brand-900 mb-6">Wishlist</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favorites.map((product) => (
                      <div key={product.id} className="border border-slate-200 rounded-xl overflow-hidden">
                        <div className="h-48 bg-brand-50 flex items-center justify-center">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-4">
                          <h3 className="font-bold text-slate-800 mb-1">{product.name}</h3>
                          <div className="flex justify-between items-center">
                            <span className="text-lg font-bold text-brand-700">₹{product.price}</span>
                            <button className="text-red-500 hover:text-red-600">
                              <Heart size={20} className="fill-current" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'addresses' && (
                <div>
                  <h2 className="text-2xl font-bold text-brand-900 mb-6">Saved Addresses</h2>

                  <div className="space-y-4">
                    <div className="border border-slate-200 rounded-xl p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-slate-800">Home Address</h3>
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Default</span>
                      </div>
                      <p className="text-slate-600 mb-4">
                        123 Main Street, Apt 4B<br />
                        New York, NY 10001<br />
                        United States
                      </p>
                      <div className="flex gap-3">
                        <button className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-brand-50 transition-colors">
                          Edit
                        </button>
                        <button className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-red-50 transition-colors text-red-600">
                          Delete
                        </button>
                      </div>
                    </div>

                    <div className="border border-slate-200 rounded-xl p-6">
                      <h3 className="font-bold text-slate-800 mb-2">Office Address</h3>
                      <p className="text-slate-600 mb-4">
                        456 Business Ave, Suite 200<br />
                        New York, NY 10002<br />
                        United States
                      </p>
                      <div className="flex gap-3">
                        <button className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-brand-50 transition-colors">
                          Edit
                        </button>
                        <button className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-red-50 transition-colors text-red-600">
                          Delete
                        </button>
                      </div>
                    </div>

                    <button className="w-full border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-brand-500 hover:text-brand-600 transition-colors">
                      <Plus size={24} className="mx-auto mb-2" />
                      <div className="font-medium">Add New Address</div>
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div>
                  <h2 className="text-2xl font-bold text-brand-900 mb-6">Settings</h2>

                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-lg text-slate-800 mb-4">Notifications</h3>
                      <div className="space-y-4">
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input type="checkbox" defaultChecked className="w-5 h-5 text-brand-600 rounded" />
                          <span className="text-slate-700">Order updates</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input type="checkbox" defaultChecked className="w-5 h-5 text-brand-600 rounded" />
                          <span className="text-slate-700">Promotional offers</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input type="checkbox" className="w-5 h-5 text-brand-600 rounded" />
                          <span className="text-slate-700">Newsletter</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg text-slate-800 mb-4">Preferences</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Language</label>
                          <select className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-200 focus:border-brand-500 outline-none transition-all">
                            <option>English</option>
                            <option>Hindi</option>
                            <option>Spanish</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Currency</label>
                          <select className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-200 focus:border-brand-500 outline-none transition-all">
                            <option>INR (₹)</option>
                            <option>USD ($)</option>
                            <option>EUR (€)</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;