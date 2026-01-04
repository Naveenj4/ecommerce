import React, { useState, useEffect } from 'react';
import { Filter, ChevronDown, Check, Loader2 } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { fetchProducts, fetchCategories } from '../services/api';
import riceImg from '../assets/rice.png';

const AllProducts = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialCategory = queryParams.get('category');

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'all');
    const [priceRange, setPriceRange] = useState(2000);
    const [sortBy, setSortBy] = useState('default');
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [prods, cats] = await Promise.all([fetchProducts(), fetchCategories()]);
                setProducts(prods);
                setCategories(cats);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const cat = params.get('category');
        if (cat) setSelectedCategory(cat.toLowerCase());
    }, [location.search]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-12 h-12 text-brand-600 animate-spin" />
            </div>
        );
    }

    // Filter products
    const filteredProducts = products.filter(product => {
        const currentCat = selectedCategory ? selectedCategory.toLowerCase() : 'all';
        const productCat = product.category ? product.category.toLowerCase() : '';

        const matchCategory = currentCat === 'all' || productCat === currentCat;
        const matchPrice = (Number(product.price) || 0) <= priceRange;
        return matchCategory && matchPrice;
    }).sort((a, b) => {
        const priceA = Number(a.price) || 0;
        const priceB = Number(b.price) || 0;
        if (sortBy === 'price-low') return priceA - priceB;
        if (sortBy === 'price-high') return priceB - priceA;
        return 0;
    });



    return (
        <div className="min-h-screen pb-20 bg-brand-50/30">
            <div className="container mx-auto px-4 md:px-6">

                {/* Header */}
                <div className="mb-10 text-center">
                    <h1 className="text-4xl font-bold text-brand-900 mb-4">Our Collection</h1>
                    <p className="text-slate-600 max-w-2xl mx-auto">Handpicked organic essentials for a healthier lifestyle. Browse our wide range of chemically-free products.</p>
                </div>

                <div className="flex flex-col md:flex-row gap-8">

                    {/* Filters - Tablet/Desktop Sidebar */}
                    <aside className={`md:w-1/3 lg:w-1/4 bg-white p-6 rounded-2xl shadow-sm h-fit md:sticky md:top-24 ${isMobileFilterOpen ? 'fixed inset-0 z-50 overflow-y-auto m-0 rounded-none' : 'hidden md:block'}`}>
                        <div className="flex justify-between items-center mb-6 lg:mb-8">
                            <h3 className="font-bold text-xl text-brand-900 flex items-center gap-2">
                                <Filter size={20} /> Filters
                            </h3>
                            {isMobileFilterOpen && (
                                <button onClick={() => setIsMobileFilterOpen(false)} className="text-slate-500 hover:text-red-500 text-sm font-medium">
                                    Close
                                </button>
                            )}
                        </div>

                        {/* Categories Filter */}
                        <div className="mb-8">
                            <h4 className="font-semibold text-slate-800 mb-4">Categories</h4>
                            <div className="space-y-3">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${selectedCategory === 'all' ? 'bg-brand-600 border-brand-600' : 'border-slate-300 bg-white'}`}>
                                        {selectedCategory === 'all' && <Check size={14} className="text-white" />}
                                    </div>
                                    <input
                                        type="radio"
                                        name="category"
                                        className="hidden"
                                        checked={selectedCategory === 'all'}
                                        onChange={() => setSelectedCategory('all')}
                                    />
                                    <span className={`text-sm ${selectedCategory === 'all' ? 'text-brand-700 font-medium' : 'text-slate-600 group-hover:text-brand-600'}`}>All Products</span>
                                </label>

                                {categories.map((cat) => (
                                    <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                                        <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${selectedCategory === cat.id ? 'bg-brand-600 border-brand-600' : 'border-slate-300 bg-white'}`}>
                                            {selectedCategory === cat.id && <Check size={14} className="text-white" />}
                                        </div>
                                        <input
                                            type="radio"
                                            name="category"
                                            className="hidden"
                                            checked={selectedCategory === cat.id}
                                            onChange={() => setSelectedCategory(cat.id)}
                                        />
                                        <span className={`text-sm ${selectedCategory === cat.id ? 'text-brand-700 font-medium' : 'text-slate-600 group-hover:text-brand-600'}`}>{cat.name}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Price Range Filter */}
                        <div className="mb-8">
                            <div className="flex justify-between items-center mb-4">
                                <h4 className="font-semibold text-slate-800">Max Price</h4>
                                <span className="text-sm font-medium text-brand-600">₹{priceRange}</span>
                            </div>
                            <input
                                type="range"
                                min="100"
                                max="2000"
                                step="50"
                                value={priceRange}
                                onChange={(e) => setPriceRange(Number(e.target.value))}
                                className="w-full h-2 bg-brand-100 rounded-lg appearance-none cursor-pointer accent-brand-600"
                            />
                            <div className="flex justify-between text-xs text-slate-400 mt-2">
                                <span>₹100</span>
                                <span>₹2000+</span>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content Area (Sorting + Grid) */}
                    <div className="flex-1">
                        {/* Filter Toggle & Sort Bar */}
                        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                            <div className="flex items-center justify-between w-full md:w-auto gap-4">
                                <p className="font-semibold text-slate-700">{filteredProducts.length} Products</p>
                                <button
                                    onClick={() => setIsMobileFilterOpen(true)}
                                    className="md:hidden flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 shadow-sm"
                                >
                                    <Filter size={16} /> Filters
                                </button>
                            </div>

                            <div className="flex items-center gap-2 w-full md:w-auto">
                                <span className="text-slate-500 text-sm whitespace-nowrap">Sort by:</span>
                                <div className="relative w-full md:w-48">
                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        className="w-full appearance-none bg-white border border-slate-200 text-slate-700 py-2 px-4 pr-8 rounded-lg leading-tight focus:outline-none focus:border-brand-500 text-sm"
                                    >
                                        <option value="default">Best Selling</option>
                                        <option value="price-low">Price: Low to High</option>
                                        <option value="price-high">Price: High to Low</option>
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-700">
                                        <ChevronDown size={14} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Product Grid */}
                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                                {filteredProducts.map(product => (
                                    <ProductCard
                                        key={product.id}
                                        product={{
                                            ...product,
                                            image: product.image
                                        }}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-4">
                                    <Filter size={32} />
                                </div>
                                <h3 className="text-xl font-semibold text-slate-700 mb-2">No products found</h3>
                                <p className="text-slate-500 mb-6">Try adjusting your filters to find what you're looking for.</p>
                                <button
                                    onClick={() => { setSelectedCategory('all'); setPriceRange(2000); }}
                                    className="text-brand-600 font-medium hover:underline"
                                >
                                    Clear all filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AllProducts;
