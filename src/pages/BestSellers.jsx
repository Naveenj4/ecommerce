import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../services/api';
import riceImg from '../assets/rice.png';

const BestSellers = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts().then((data) => {
            setProducts(data);
            setLoading(false);
        });
    }, []);

    if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-brand-600" /></div>;

    // Filter best sellers and maybe sort by rating
    const bestSellers = products.filter(p => p.isBestSeller).slice(0, 8);
    const otherFavorites = products.filter(p => !p.isBestSeller && p.rating >= 4.8);

    return (
        <div className="min-h-screen pb-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">

                <div className="text-center mb-16">
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-bold mb-4">
                        <Sparkles size={16} /> CLIENT FAVORITES
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold text-brand-900 mb-4">Best Sellers</h1>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        Tried, tested, and loved by thousands. Discover the products that our community can't get enough of.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                    {bestSellers.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={{
                                ...product,
                                image: product.category === 'rice' ? riceImg : undefined
                            }}
                        />
                    ))}
                </div>

                {/* Highly Rated Section */}
                <div className="bg-brand-50 rounded-3xl p-8 md:p-12">
                    <div className="flex justify-between items-center mb-10">
                        <h2 className="text-3xl font-bold text-brand-900">Highly Rated Gems</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {otherFavorites.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={{
                                    ...product,
                                    image: product.category === 'rice' ? riceImg : undefined
                                }}
                            />
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default BestSellers;
