import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Search, Heart, MapPin, ChevronDown, Home, Store, Tag, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { fetchProducts, fetchCategories } from '../services/api';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [showSearchResults, setShowSearchResults] = useState(false);
    const [allProducts, setAllProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        Promise.all([
            fetchProducts().then(setAllProducts),
            fetchCategories().then(setCategories)
        ]).catch(console.error);
    }, []);

    const { cartCount } = useCart();
    const { user, isAuthenticated } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (searchQuery.trim()) {
            const filtered = allProducts.filter(product =>
                product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()))
            ).slice(0, 5);
            setSearchResults(filtered);
            setShowSearchResults(true);
        } else {
            setSearchResults([]);
            setShowSearchResults(false);
        }
    }, [searchQuery]);

    const handleSearchSelect = (productId) => {
        navigate(`/product/${productId}`);
        setSearchQuery('');
        setShowSearchResults(false);
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'All Categories', path: '/products' },
        { name: 'Best Sellers', path: '/best-sellers' },
        { name: 'Combos', path: '/combos' },
        { name: 'Track Order', path: '/track-order' },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-white shadow-sm py-5'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
                <div className="flex justify-between items-center gap-8">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
                        <div className="w-10 h-10 bg-gradient-to-r from-brand-600 to-green-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg transition-transform group-hover:scale-105 group-hover:rotate-3">
                            O
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-brand-900">
                            Organico
                        </span>
                    </Link>

                    {/* Desktop/Tablet Navigation - Centered */}
                    <div className="hidden md:flex items-center gap-4 lg:gap-6 flex-1 justify-center">
                        <Link
                            to="/"
                            className={`text-sm font-medium transition-colors relative group whitespace-nowrap ${location.pathname === '/' ? 'text-brand-700' : 'text-slate-700 hover:text-brand-600'}`}
                        >
                            Home
                            {location.pathname === '/' && (
                                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-brand-600 to-green-600 rounded-full"></span>
                            )}
                        </Link>

                        {/* All Categories Dropdown */}
                        <div className="relative group/dropdown">
                            <button className="flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-brand-600 transition-colors py-4">
                                Categories
                                <ChevronDown size={14} className="group-hover/dropdown:rotate-180 transition-transform duration-300" />
                            </button>
                            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-0 w-64 bg-white rounded-xl shadow-xl border border-brand-100 overflow-hidden opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all duration-300 transform origin-top translate-y-2 group-hover/dropdown:translate-y-0 z-50">
                                <div className="py-2">
                                    <Link
                                        to="/products?category=all"
                                        className="block px-4 py-2.5 text-sm text-slate-600 hover:bg-brand-50 hover:text-brand-600 transition-colors"
                                    >
                                        All Products
                                    </Link>
                                    {categories.map((cat) => (
                                        <Link
                                            key={cat.id}
                                            to={`/products?category=${cat.id}`}
                                            className="block px-4 py-2.5 text-sm text-slate-600 hover:bg-brand-50 hover:text-brand-600 transition-colors"
                                        >
                                            {cat.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <Link
                            to="/best-sellers"
                            className={`hidden lg:block text-sm font-medium transition-colors relative group whitespace-nowrap ${location.pathname === '/best-sellers' ? 'text-brand-700' : 'text-slate-700 hover:text-brand-600'}`}
                        >
                            Best Selling
                        </Link>
                        <Link
                            to="/combos"
                            className={`hidden lg:block text-sm font-medium transition-colors relative group whitespace-nowrap ${location.pathname === '/combos' ? 'text-brand-700' : 'text-slate-700 hover:text-brand-600'}`}
                        >
                            Combos
                        </Link>
                        <Link
                            to="/track-order"
                            className={`text-sm font-medium transition-colors relative group whitespace-nowrap ${location.pathname === '/track-order' ? 'text-brand-700' : 'text-slate-700 hover:text-brand-600'}`}
                        >
                            Track
                        </Link>
                    </div>

                    {/* Search & Actions - Right Side */}
                    <div className="flex items-center gap-3 flex-shrink-0">
                        {/* Search Bar */}
                        <div className="hidden md:block relative">
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onFocus={() => searchQuery.trim() && setShowSearchResults(true)}
                                onBlur={() => setTimeout(() => setShowSearchResults(false), 200)}
                                className="w-48 px-4 py-2 pl-10 bg-brand-50 border border-brand-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all focus:w-64"
                            />
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-600" size={16} />

                            {/* Search Results Dropdown */}
                            {showSearchResults && searchResults.length > 0 && (
                                <div className="absolute top-full mt-2 w-full bg-white rounded-xl shadow-xl border border-brand-100 overflow-hidden z-50">
                                    {searchResults.map((product) => (
                                        <button
                                            key={product.id}
                                            onMouseDown={() => handleSearchSelect(product.id)}
                                            className="w-full px-4 py-3 hover:bg-brand-50 flex items-center gap-3 text-left transition-colors"
                                        >
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-10 h-10 object-cover rounded-lg"
                                            />
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-brand-900">{product.name}</p>
                                                <p className="text-xs text-slate-500">₹{product.price}</p>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <Link to="/wishlist" className="p-2 text-slate-600 hover:text-brand-600 hover:bg-brand-50 rounded-full transition-all relative">
                            <Heart size={20} />
                        </Link>

                        <Link to="/cart" className="p-2 text-slate-600 hover:text-brand-600 hover:bg-brand-50 rounded-full transition-all relative">
                            <ShoppingCart size={20} />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-brand-600 to-green-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {isAuthenticated ? (
                            <Link to="/my-profile" className="p-2 text-slate-600 hover:text-brand-600 hover:bg-brand-50 rounded-full transition-all">
                                <User size={20} />
                            </Link>
                        ) : (
                            <Link to="/auth" className="hidden md:block px-5 py-2 bg-gradient-to-r from-brand-600 to-green-600 text-white rounded-full font-medium hover:shadow-lg transition-all text-sm">
                                Login
                            </Link>
                        )}

                        {/* Mobile: Hidden Hamburger (Using Bottom Nav) */}
                        {/* <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="lg:hidden p-2 text-slate-600 hover:text-brand-600 hover:bg-brand-50 rounded-full transition-all"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button> */}
                    </div>
                </div>

                {/* Mobile Search Bar - Visible below logo on small screens */}
                <div className="md:hidden mt-3 pb-1">
                    <div className="relative w-full">
                        <input
                            type="text"
                            placeholder="Search for products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onFocus={() => searchQuery.trim() && setShowSearchResults(true)}
                            className="w-full px-4 py-2.5 pl-10 bg-slate-100 border border-transparent rounded-xl text-sm focus:bg-white focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 transition-all shadow-sm"
                        />
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        {/* Mobile Search Results */}
                        {showSearchResults && searchResults.length > 0 && (
                            <div className="absolute top-full mt-2 w-full bg-white rounded-xl shadow-xl border border-brand-100 overflow-hidden z-50">
                                {searchResults.map((product) => (
                                    <button
                                        key={product.id}
                                        onMouseDown={() => handleSearchSelect(product.id)}
                                        className="w-full px-4 py-3 hover:bg-brand-50 flex items-center gap-3 text-left transition-colors border-b border-gray-50 last:border-0"
                                    >
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-10 h-10 object-cover rounded-lg"
                                        />
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-brand-900 line-clamp-1">{product.name}</p>
                                            <p className="text-xs text-slate-500 font-bold">₹{product.price}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-white border-b border-gray-100 shadow-lg overflow-hidden"
                        >
                            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-4 w-full">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        className="px-4 py-3 rounded-lg hover:bg-brand-50 text-slate-700 font-medium hover:text-brand-600 transition-colors"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                                <div className="h-px bg-gray-100 my-2"></div>
                                <div className="flex items-center justify-between px-4">
                                    {isAuthenticated ? (
                                        <Link to="/my-profile" className="flex items-center gap-2 text-slate-700 font-medium">
                                            <User size={20} />
                                            <span>Profile</span>
                                        </Link>
                                    ) : (
                                        <Link to="/auth" className="flex items-center gap-2 text-slate-700 font-medium">
                                            <User size={20} />
                                            <span>Account</span>
                                        </Link>
                                    )}
                                    <Link to="/cart" className="flex items-center gap-2 text-brand-600 font-medium">
                                        <ShoppingCart size={20} />
                                        <span>Cart ({cartCount})</span>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div >
            {/* Mobile Bottom Navigation - Hidden on md and above */}
            <div className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 z-50 flex justify-between items-center px-6 py-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
                <Link to="/" className={`flex flex-col items-center gap-1 ${location.pathname === '/' ? 'text-green-600' : 'text-slate-500'}`}>
                    <div className="relative">
                        {location.pathname === '/' && <motion.div layoutId="nav-pill" className="absolute -inset-2 bg-green-50 rounded-full -z-10" />}
                        <Home size={24} />
                    </div>
                    <span className="text-[10px] font-medium">Home</span>
                </Link>

                <Link to="/products" className={`flex flex-col items-center gap-1 ${location.pathname.startsWith('/products') ? 'text-green-600' : 'text-slate-500'}`}>
                    <div className="relative">
                        <Store size={24} />
                    </div>
                    <span className="text-[10px] font-medium">Shop</span>
                </Link>

                <Link to="/offers" className={`flex flex-col items-center gap-1 ${location.pathname === '/offers' ? 'text-green-600' : 'text-slate-500'}`}>
                    <div className="relative">
                        <Tag size={24} />
                    </div>
                    <span className="text-[10px] font-medium">Offers</span>
                </Link>

                <Link to="/my-profile" className={`flex flex-col items-center gap-1 ${location.pathname === '/my-profile' ? 'text-green-600' : 'text-slate-500'}`}>
                    <div className="relative">
                        <User size={24} />
                    </div>
                    <span className="text-[10px] font-medium">Profile</span>
                </Link>

                <Link to="/cart" className={`flex flex-col items-center gap-1 ${location.pathname === '/cart' ? 'text-green-600' : 'text-slate-500'}`}>
                    <div className="relative">
                        <ShoppingBag size={24} />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-2 w-4 h-4 bg-red-500 text-white text-[9px] rounded-full flex items-center justify-center font-bold border border-white">
                                {cartCount}
                            </span>
                        )}
                    </div>
                    <span className="text-[10px] font-medium">Bag</span>
                </Link>
            </div>
        </nav >
    );
};

export default Navbar;