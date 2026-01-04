import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Package, ShoppingCart, Users, Settings, LogOut, Plus, Search, Edit3, Trash2, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchProducts, createProduct, updateProduct, deleteProduct, fetchCategories, createCategory, deleteCategory, fetchOffers, createOffer, updateOffer, deleteOffer, fetchCombos, createCombo, updateCombo, deleteCombo, fetchOrders, fetchCustomers } from '../services/api';

const Admin = () => {
    const [activeTab, setActiveTab] = useState('products');
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [offers, setOffers] = useState([]);
    const [combos, setCombos] = useState([]);
    const [orders, setOrders] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Modal states
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
    const [editingOffer, setEditingOffer] = useState(null);
    const [isComboModalOpen, setIsComboModalOpen] = useState(false);
    const [editingCombo, setEditingCombo] = useState(null);

    const { user, logout } = useAuth();

    const loadData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'products' || activeTab === 'stock') {
                const data = await fetchProducts();
                setProducts(data);
            } else if (activeTab === 'categories') {
                const data = await fetchCategories();
                setCategories(data);
            } else if (activeTab === 'offers') {
                const data = await fetchOffers();
                setOffers(data);
            } else if (activeTab === 'combos') {
                const data = await fetchCombos();
                setCombos(data);
            } else if (activeTab === 'orders') {
                const data = await fetchOrders();
                setOrders(data);
            } else if (activeTab === 'customers') {
                const data = await fetchCustomers();
                setCustomers(data);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, [activeTab]);

    const handleDeleteProduct = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await deleteProduct(id);
                loadData();
            } catch (err) {
                alert(err.message);
            }
        }
    };

    const handleDeleteOffer = async (id) => {
        if (window.confirm('Are you sure you want to delete this offer?')) {
            try {
                await deleteOffer(id);
                loadData();
            } catch (err) {
                alert(err.message);
            }
        }
    };

    const handleDeleteCombo = async (id) => {
        if (window.confirm('Are you sure you want to delete this combo?')) {
            try {
                await deleteCombo(id);
                loadData();
            } catch (err) {
                alert(err.message);
            }
        }
    };

    // Check if user has admin role
    if (!user || (user.role !== 'admin' && user.role !== 'manager')) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
                <div className="text-center max-w-md mx-auto">
                    <h2 className="text-2xl font-bold text-slate-800 mb-4">Access Denied</h2>
                    <p className="text-slate-600 mb-6">You don't have permission to access the admin panel.</p>
                    <a href="/" className="btn-primary">Go to Home</a>
                </div>
            </div>
        );
    }

    const sidebarItems = [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { id: 'products', icon: Package, label: 'Products' },
        { id: 'categories', icon: Package, label: 'Categories' },
        { id: 'stock', icon: Package, label: 'Stock' },
        { id: 'offers', icon: Package, label: 'Offers' },
        { id: 'combos', icon: Package, label: 'Combos' },
        { id: 'orders', icon: ShoppingCart, label: 'Orders' },
        { id: 'customers', icon: Users, label: 'Customers' },
        { id: 'settings', icon: Settings, label: 'Settings' },
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`w-64 bg-brand-900 text-white fixed h-full z-50 transition-transform duration-300 transform flex flex-col
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
                <div className="p-6 border-b border-brand-800 flex justify-between items-center">
                    <h2 className="text-2xl font-bold">Organico Admin</h2>
                    <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-brand-200 hover:text-white">
                        <X size={24} />
                    </button>
                </div>
                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    {sidebarItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => {
                                setActiveTab(item.id);
                                setIsSidebarOpen(false);
                            }}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === item.id ? 'bg-brand-700 text-white' : 'text-brand-200 hover:bg-brand-800'
                                }`}
                        >
                            <item.icon size={20} />
                            <span className="font-medium">{item.label}</span>
                        </button>
                    ))}
                </nav>
                <div className="p-4 border-t border-brand-800">
                    <button
                        onClick={logout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-brand-200 hover:text-white hover:bg-brand-800 rounded-xl transition-colors"
                    >
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 p-4 md:p-8 w-full">
                {/* Header */}
                <div className="flex justify-between items-center mb-6 md:mb-10">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="p-2 -ml-2 text-slate-600 hover:bg-slate-200 rounded-lg md:hidden"
                        >
                            <Menu size={24} />
                        </button>
                        <h1 className="text-2xl font-bold text-slate-800 capitalize">{activeTab}</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-200 rounded-full"></div>
                        <div>
                            <p className="text-sm font-bold text-slate-700">{user?.name || 'Admin User'}</p>
                            <p className="text-xs text-slate-500 capitalize">{user?.role || 'Manager'}</p>
                        </div>
                        <button
                            onClick={logout}
                            className="p-2 text-slate-400 hover:text-brand-600 hover:bg-slate-100 rounded-lg transition-colors ml-2"
                            title="Logout"
                        >
                            <LogOut size={20} />
                        </button>
                    </div>
                </div>

                {/* Dashboard Tab */}
                {activeTab === 'dashboard' && (
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {
                            [
                                { label: 'Total Products', value: '20', trend: '+5%', icon: Package },
                                { label: 'Total Orders', value: '452', trend: '+12%', icon: ShoppingCart },
                                { label: 'Out of Stock', value: '3', trend: '-2%', icon: Package },
                                { label: 'Active Offers', value: '8', trend: '+3%', icon: Package },
                            ].map((stat, idx) => (
                                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                                    <div className="flex items-center justify-between mb-2">
                                        <p className="text-sm text-slate-500">{stat.label}</p>
                                        <stat.icon className="text-brand-600" size={24} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-800 mb-1">{stat.value}</h3>
                                    <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">{stat.trend} vs last month</span>
                                </div>
                            ))
                        }
                    </div>
                )}

                {/* Products Tab */}
                {activeTab === 'products' && (
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input type="text" placeholder="Search products..." className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-brand-500" />
                            </div>
                            <button
                                onClick={() => { setEditingProduct(null); setIsProductModalOpen(true); }}
                                className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 flex items-center gap-2"
                            >
                                <Plus size={18} /> Add Product
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-slate-600">
                                <thead className="bg-slate-50 text-slate-700 font-semibold uppercase tracking-wider text-xs">
                                    <tr>
                                        <th className="px-6 py-4">Product Name</th>
                                        <th className="px-6 py-4">Category</th>
                                        <th className="px-6 py-4">Price</th>
                                        <th className="px-6 py-4">Stock</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {products.map((product) => (
                                        <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-slate-800 flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-slate-100 overflow-hidden">
                                                    <img src="https://placehold.co/100" className="w-full h-full object-cover opacity-50" alt="" />
                                                </div>
                                                {product.name}
                                            </td>
                                            <td className="px-6 py-4 capitalize">{product.category}</td>
                                            <td className="px-6 py-4 font-semibold text-slate-800">₹{product.price}</td>
                                            <td className="px-6 py-4">{product.stock || 'In Stock'}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 rounded-full text-xs font-bold ${product.isBestSeller ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                                                    {product.isBestSeller ? 'Best Seller' : 'Active'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 flex gap-2">
                                                <button
                                                    onClick={() => { setEditingProduct(product); setIsProductModalOpen(true); }}
                                                    className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
                                                >
                                                    <Edit3 size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteProduct(product.id)}
                                                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Categories Tab */}
                {activeTab === 'categories' && (
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="text-lg font-semibold text-slate-800">Categories</h3>
                            <button className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 flex items-center gap-2">
                                <Plus size={18} /> Add Category
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-slate-600">
                                <thead className="bg-slate-50 text-slate-700 font-semibold uppercase tracking-wider text-xs">
                                    <tr>
                                        <th className="px-6 py-4">Category Name</th>
                                        <th className="px-6 py-4">Products Count</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {categories.map((category) => (
                                        <tr key={category.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-slate-800">{category.name}</td>
                                            <td className="px-6 py-4">--</td>
                                            <td className="px-6 py-4">
                                                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Active</span>
                                            </td>
                                            <td className="px-6 py-4 flex gap-2">
                                                <button
                                                    onClick={async () => {
                                                        if (window.confirm('Delete category?')) {
                                                            await deleteCategory(category.id);
                                                            loadData();
                                                        }
                                                    }}
                                                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Stock Tab */}
                {activeTab === 'stock' && (
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="text-lg font-semibold text-slate-800">Stock Management</h3>
                            <button className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 flex items-center gap-2">
                                <Plus size={18} /> Update Stock
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-slate-600">
                                <thead className="bg-slate-50 text-slate-700 font-semibold uppercase tracking-wider text-xs">
                                    <tr>
                                        <th className="px-6 py-4">Product Name</th>
                                        <th className="px-6 py-4">Category</th>
                                        <th className="px-6 py-4">Current Stock</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4">Last Updated</th>
                                        <th className="px-6 py-4">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {products.filter(p => p.id <= 10).map((product) => (
                                        <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-slate-800">{product.name}</td>
                                            <td className="px-6 py-4 capitalize">{product.category}</td>
                                            <td className="px-6 py-4">{((product.id * 17) % 50) + 1}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 rounded-full text-xs font-bold ${((product.id * 17) % 50) + 1 > 10 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                    {((product.id * 17) % 50) + 1 > 10 ? 'In Stock' : 'Low Stock'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">{new Date(2024, 0, 1 + (product.id % 28)).toLocaleDateString()}</td>
                                            <td className="px-6 py-4 flex gap-2">
                                                <button
                                                    onClick={() => { setEditingProduct(product); setIsProductModalOpen(true); }}
                                                    className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
                                                >
                                                    <Edit3 size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Offers Tab */}
                {activeTab === 'offers' && (
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="text-lg font-semibold text-slate-800">Dynamic Offers</h3>
                            <button
                                onClick={() => { setEditingOffer(null); setIsOfferModalOpen(true); }}
                                className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 flex items-center gap-2"
                            >
                                <Plus size={18} /> Add Offer
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-slate-600">
                                <thead className="bg-slate-50 text-slate-700 font-semibold uppercase tracking-wider text-xs">
                                    <tr>
                                        <th className="px-6 py-4">Offer Name</th>
                                        <th className="px-6 py-4">Discount</th>
                                        <th className="px-6 py-4">Code</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4">Expiry</th>
                                        <th className="px-6 py-4">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {offers.map((offer) => (
                                        <tr key={offer.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-slate-800">{offer.title}</td>
                                            <td className="px-6 py-4 text-red-600 font-bold">{offer.discount}</td>
                                            <td className="px-6 py-4 font-mono">{offer.code}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 rounded-full text-xs font-bold ${offer.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                    {offer.status || 'Active'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">{offer.expiry}</td>
                                            <td className="px-6 py-4 flex gap-2">
                                                <button onClick={() => { setEditingOffer(offer); setIsOfferModalOpen(true); }} className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg"><Edit3 size={16} /></button>
                                                <button onClick={() => handleDeleteOffer(offer.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={16} /></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Combos Tab */}
                {activeTab === 'combos' && (
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="text-lg font-semibold text-slate-800">Special Combos</h3>
                            <button
                                onClick={() => { setEditingCombo(null); setIsComboModalOpen(true); }}
                                className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 flex items-center gap-2"
                            >
                                <Plus size={18} /> Add Combo
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-slate-600">
                                <thead className="bg-slate-50 text-slate-700 font-semibold uppercase tracking-wider text-xs">
                                    <tr>
                                        <th className="px-6 py-4">Combo Name</th>
                                        <th className="px-6 py-4">Price</th>
                                        <th className="px-6 py-4">Original Price</th>
                                        <th className="px-6 py-4">Included Items</th>
                                        <th className="px-6 py-4">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {combos.map((combo) => (
                                        <tr key={combo.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-slate-800">{combo.name}</td>
                                            <td className="px-6 py-4 font-bold text-brand-700">₹{combo.price}</td>
                                            <td className="px-6 py-4 text-slate-400 line-through">₹{combo.originalPrice}</td>
                                            <td className="px-6 py-4 text-xs">{combo.items ? combo.items.join(', ') : 'No items'}</td>
                                            <td className="px-6 py-4 flex gap-2">
                                                <button onClick={() => { setEditingCombo(combo); setIsComboModalOpen(true); }} className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg"><Edit3 size={16} /></button>
                                                <button onClick={() => handleDeleteCombo(combo.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={16} /></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
                {/* Orders Tab */}
                {activeTab === 'orders' && (
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="text-lg font-semibold text-slate-800">Recent Orders</h3>
                            <div className="flex gap-2">
                                <button className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">Export</button>
                                <button className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">Filter</button>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-slate-600">
                                <thead className="bg-slate-50 text-slate-700 font-semibold uppercase tracking-wider text-xs">
                                    <tr>
                                        <th className="px-6 py-4">Order ID</th>
                                        <th className="px-6 py-4">Customer</th>
                                        <th className="px-6 py-4">Date</th>
                                        <th className="px-6 py-4">Total</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {orders.map((order) => (
                                        <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-slate-800">#{order.id}</td>
                                            <td className="px-6 py-4">{order.customer}</td>
                                            <td className="px-6 py-4">{order.date}</td>
                                            <td className="px-6 py-4 font-medium">{order.total}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 rounded-full text-xs font-bold ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                                    order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' :
                                                        'bg-amber-100 text-amber-700'
                                                    }`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 flex gap-2">
                                                <button className="text-brand-600 hover:underline">View</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Customers Tab */}
                {activeTab === 'customers' && (
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="text-lg font-semibold text-slate-800">Customers</h3>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input type="text" placeholder="Search customers..." className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-brand-500" />
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-slate-600">
                                <thead className="bg-slate-50 text-slate-700 font-semibold uppercase tracking-wider text-xs">
                                    <tr>
                                        <th className="px-6 py-4">Name</th>
                                        <th className="px-6 py-4">Email</th>
                                        <th className="px-6 py-4">Phone</th>
                                        <th className="px-6 py-4">Orders</th>
                                        <th className="px-6 py-4">Total Spent</th>
                                        <th className="px-6 py-4">Joined</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {customers.map((customer, idx) => (
                                        <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-slate-800">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold text-xs">
                                                        {customer.name.charAt(0)}
                                                    </div>
                                                    {customer.name}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">{customer.email}</td>
                                            <td className="px-6 py-4">{customer.phone}</td>
                                            <td className="px-6 py-4">{customer.orders}</td>
                                            <td className="px-6 py-4 font-medium">{customer.spent}</td>
                                            <td className="px-6 py-4">{customer.joined}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Settings Tab */}
                {activeTab === 'settings' && (
                    <div className="max-w-2xl bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                        <h3 className="text-lg font-semibold text-slate-800 mb-6">Store Settings</h3>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Store Name</label>
                                    <input type="text" defaultValue="Organico" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Support Email</label>
                                    <input type="email" defaultValue="support@organico.com" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500" />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Store Address</label>
                                    <textarea rows="3" defaultValue="123 Green Earth Way, Eco City, Mumbai, India" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"></textarea>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Currency</label>
                                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500">
                                        <option>INR (₹)</option>
                                        <option>USD ($)</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Timezone</label>
                                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500">
                                        <option>Asia/Kolkata</option>
                                        <option>UTC</option>
                                    </select>
                                </div>
                            </div>
                            <div className="pt-4 border-t border-slate-100 flex justify-end">
                                <button type="button" className="btn-primary">Save Changes</button>
                            </div>
                        </form>
                    </div>
                )}
            </main>
            {/* Product Modal */}
            {isProductModalOpen && (
                <ProductModal
                    product={editingProduct}
                    onClose={() => setIsProductModalOpen(false)}
                    onSave={() => { setIsProductModalOpen(false); loadData(); }}
                    categories={categories}
                />
            )}
        </div>
    );
};

const ProductModal = ({ product, onClose, onSave, categories }) => {
    const [formData, setFormData] = useState(product || {
        name: '', category: 'rice', price: '', description: '', image: '', stock: 100, is_best_seller: 0, is_new: 1
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (product) {
                await updateProduct(formData);
            } else {
                await createProduct(formData);
            }
            onSave();
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="text-xl font-bold text-brand-900">{product ? 'Edit Product' : 'Add New Product'}</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600">&times;</button>
                </div>
                <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[80vh] overflow-y-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-slate-700 mb-2">Product Name</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
                                placeholder="Organic Basmati Rice"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Category</label>
                            <select
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
                            >
                                <option value="">Select Category</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.name.toLowerCase()}>{cat.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Price (₹)</label>
                            <input
                                type="number"
                                required
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
                                placeholder="450"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-slate-700 mb-2">Image URL</label>
                            <input
                                type="text"
                                value={formData.image}
                                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
                                placeholder="https://example.com/image.jpg"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Stock</label>
                            <input
                                type="number"
                                value={formData.stock}
                                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
                                placeholder="100"
                            />
                        </div>
                        <div className="flex items-center gap-6">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.is_best_seller}
                                    onChange={(e) => setFormData({ ...formData, is_best_seller: e.target.checked ? 1 : 0 })}
                                    className="w-4 h-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                                />
                                <span className="text-sm font-medium text-slate-700">Best Seller</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.is_new}
                                    onChange={(e) => setFormData({ ...formData, is_new: e.target.checked ? 1 : 0 })}
                                    className="w-4 h-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                                />
                                <span className="text-sm font-medium text-slate-700">New Arrival</span>
                            </label>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
                            <textarea
                                rows="3"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
                                placeholder="Product description..."
                            ></textarea>
                        </div>
                    </div>
                    <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-6 py-3 rounded-xl font-bold border border-slate-200 hover:bg-slate-50">Cancel</button>
                        <button type="submit" className="px-8 py-3 rounded-xl font-bold bg-brand-600 text-white hover:bg-brand-700 shadow-lg shadow-brand-200">
                            {product ? 'Update Product' : 'Add Product'}
                        </button>
                    </div>
                </form>
            </div>

        </div>
    );
};

const OfferModal = ({ offer, onClose, onSave }) => {
    const [formData, setFormData] = useState(offer || {
        title: '', description: '', discount: '', code: '', expiry: '', image: '', categories: ['All Products'], status: 'Active'
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (offer) await updateOffer(formData);
            else await createOffer(formData);
            onSave();
        } catch (err) { alert(err.message); }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="text-xl font-bold text-brand-900">{offer ? 'Edit Offer' : 'Add New Offer'}</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600">&times;</button>
                </div>
                <form onSubmit={handleSubmit} className="p-8 space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Offer Title</label>
                        <input required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Code</label>
                        <input required value={formData.code} onChange={e => setFormData({ ...formData, code: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Discount</label>
                            <input required value={formData.discount} onChange={e => setFormData({ ...formData, discount: e.target.value })} className="w-full px-4 py-2 border rounded-lg" placeholder="20% OFF" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Expiry Date</label>
                            <input type="date" required value={formData.expiry} onChange={e => setFormData({ ...formData, expiry: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
                        <textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="w-full px-4 py-2 border rounded-lg" rows="2"></textarea>
                    </div>
                    <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 border rounded-lg">Cancel</button>
                        <button type="submit" className="px-6 py-2 bg-brand-600 text-white rounded-lg font-bold">Save</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const ComboModal = ({ combo, onClose, onSave }) => {
    const [formData, setFormData] = useState(combo || {
        name: '', description: '', price: '', originalPrice: '', image: '', items: []
    });
    const [itemInput, setItemInput] = useState('');

    const addItem = () => {
        if (itemInput) {
            setFormData({ ...formData, items: [...formData.items, itemInput] });
            setItemInput('');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (combo) await updateCombo(formData);
            else await createCombo(formData);
            onSave();
        } catch (err) { alert(err.message); }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="text-xl font-bold text-brand-900">{combo ? 'Edit Combo' : 'Add New Combo'}</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600">&times;</button>
                </div>
                <form onSubmit={handleSubmit} className="p-8 space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Combo Name</label>
                        <input required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Price (₹)</label>
                            <input type="number" required value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Original Price (₹)</label>
                            <input type="number" required value={formData.originalPrice} onChange={e => setFormData({ ...formData, originalPrice: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Included Items</label>
                        <div className="flex gap-2 mb-2">
                            <input value={itemInput} onChange={e => setItemInput(e.target.value)} className="flex-1 px-4 py-2 border rounded-lg" placeholder="Item name" />
                            <button type="button" onClick={addItem} className="px-4 py-2 bg-slate-100 rounded-lg"><Plus size={18} /></button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {formData.items.map((it, i) => (
                                <span key={i} className="px-2 py-1 bg-brand-50 text-brand-700 rounded-lg text-xs flex items-center gap-1">
                                    {it} <button onClick={() => setFormData({ ...formData, items: formData.items.filter((_, idx) => idx !== i) })} className="text-red-500">&times;</button>
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 border rounded-lg">Cancel</button>
                        <button type="submit" className="px-6 py-2 bg-brand-600 text-white rounded-lg font-bold">Save</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Admin;
