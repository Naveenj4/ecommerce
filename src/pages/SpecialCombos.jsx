import React, { useState, useEffect } from 'react';
import { ShoppingBag, Star, Loader2, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { fetchCombos } from '../services/api';

const SpecialCombos = () => {
    const { addToCart } = useCart();
    const navigate = useNavigate();
    const [allCombos, setAllCombos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCombos().then((data) => {
            setAllCombos(data);
            setLoading(false);
        }).catch(err => {
            console.error(err);
            setLoading(false);
        });
    }, []);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <Loader2 className="animate-spin text-brand-600" size={48} />
        </div>
    );

    const handleBuyCombo = (combo) => {
        addToCart({
            id: `combo-${combo.id}`,
            name: combo.name,
            price: combo.price,
            originalPrice: combo.originalPrice,
            image: combo.image || '',
            quantity: 1,
            isCombo: true,
            items: combo.items
        });
        navigate('/cart');
    };

    return (
        <div className="min-h-screen pb-20 bg-brand-50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-brand-900 mb-4">Value Combos</h1>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        Curated bundles for your daily needs. Save more when you buy together.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {allCombos.length > 0 ? allCombos.map((combo) => (
                        <div key={combo.id} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all border border-brand-100 flex flex-col">
                            <div className="h-64 bg-slate-200 relative overflow-hidden group">
                                <img
                                    src={combo.image || `https://placehold.co/800x600/e1f0e1/2f6d2f?text=${combo.name.replace(/ /g, '+')}`}
                                    alt={combo.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                {combo.originalPrice > combo.price && (
                                    <div className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                                        SAVE ₹{combo.originalPrice - combo.price}
                                    </div>
                                )}
                            </div>

                            <div className="p-8 flex-1 flex flex-col">
                                <h3 className="text-2xl font-bold text-brand-900 mb-2">{combo.name}</h3>
                                <p className="text-slate-500 mb-6">{combo.description}</p>

                                <div className="mb-8">
                                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Includes</h4>
                                    <ul className="space-y-2">
                                        {combo.items && combo.items.map((item, i) => (
                                            <li key={i} className="flex items-center gap-2 text-slate-700">
                                                <Star size={14} className="text-amber-400 fill-amber-400" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-6">
                                    <div className="flex flex-col">
                                        {combo.originalPrice > combo.price && (
                                            <span className="text-slate-400 text-sm line-through">₹{combo.originalPrice}</span>
                                        )}
                                        <span className="text-3xl font-bold text-brand-700">₹{combo.price}</span>
                                    </div>
                                    <button
                                        onClick={() => handleBuyCombo(combo)}
                                        className="bg-brand-600 text-white px-6 py-3 rounded-full font-bold hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/20 flex items-center gap-2"
                                    >
                                        <ShoppingBag size={18} /> Buy Combo
                                    </button>
                                </div>
                            </div>
                        </div>
                    )) : (
                        <div className="col-span-2 text-center py-20 bg-white rounded-3xl border border-dashed border-brand-200">
                            <Package size={48} className="mx-auto text-brand-200 mb-4" />
                            <p className="text-brand-900 font-medium text-lg">No combos available right now.</p>
                            <p className="text-slate-500">Check back later for exciting bundles!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SpecialCombos;
