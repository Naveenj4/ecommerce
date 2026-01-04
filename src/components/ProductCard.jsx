import React from 'react';
import { ShoppingCart, Heart, Star, Eye } from 'lucide-react';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const navigate = useNavigate();

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart({
            ...product,
            quantity: 1
        });
    };

    const handleWishlistToggle = (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(product);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-brand-100 group hover:shadow-xl hover:border-brand-200 transition-all duration-300 relative cursor-pointer"
            onClick={() => navigate(`/product/${product.id}`)}
        >
            {/* Product Image */}
            <div className="relative h-40 md:h-64 overflow-hidden bg-brand-50">
                <img
                    src={product.image || 'https://placehold.co/600x600/e1f0e1/2f6d2f?text=Product'}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => { e.target.src = 'https://placehold.co/600x600/e1f0e1/2f6d2f?text=Product' }}
                />

                {/* Badges - Compact for mobile */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {product.isBestSeller && (
                        <span className="bg-amber-400 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
                            BESTSELLER
                        </span>
                    )}
                    {product.originalPrice && product.price && (
                        <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
                            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                        </span>
                    )}
                </div>

                {/* Desktop Hover Actions */}
                <div className="hidden md:flex absolute top-3 right-3 flex-col gap-2 translate-x-10 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                    <button
                        className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-colors ${isInWishlist(product.id)
                            ? 'bg-brand-600 text-white'
                            : 'bg-white text-slate-600 hover:bg-brand-600 hover:text-white'
                            }`}
                        onClick={handleWishlistToggle}
                    >
                        <Heart size={20} className={isInWishlist(product.id) ? 'fill-current' : ''} />
                    </button>
                </div>
            </div>

            {/* Content - Compact */}
            <div className="p-3 md:p-5">
                <div className="mb-1">
                    <h3 className="font-bold text-sm md:text-lg text-slate-800 leading-tight group-hover:text-brand-700 transition-colors line-clamp-1">
                        {product.name}
                    </h3>
                    <p className="text-[10px] md:text-sm text-slate-500">{product.weight}</p>
                </div>

                <div className="flex items-center gap-1 mb-2">
                    <div className="flex items-center bg-green-50 px-1.5 py-0.5 rounded border border-green-100">
                        <span className="text-[10px] md:text-xs font-bold text-green-700">{product.rating}</span>
                        <Star className="text-green-700 fill-green-700 ml-0.5" size={10} />
                    </div>
                    <span className="text-[10px] md:text-xs text-slate-400">({product.reviews})</span>
                </div>

                <div className="flex items-baseline gap-2">
                    <span className="text-base md:text-xl font-bold text-brand-900">₹{product.price}</span>
                    {product.originalPrice && (
                        <span className="textxs md:text-sm text-slate-400 line-through">₹{product.originalPrice}</span>
                    )}
                </div>

                {/* Mobile Add Button - Visible */}
                <button
                    onClick={handleAddToCart}
                    className="md:hidden w-full mt-3 py-2 bg-brand-50 text-brand-700 border border-brand-200 rounded-lg text-xs font-bold active:scale-95 transition-transform"
                >
                    ADD
                </button>
            </div>
        </motion.div>
    );
};

export default ProductCard;