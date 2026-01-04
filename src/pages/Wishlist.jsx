import React from 'react';
import { Heart, ShoppingCart, Star, ArrowRight, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Wishlist = () => {
  const { addToCart } = useCart();
  const { items: wishlistItems, removeFromWishlist } = useWishlist();

  const handleAddToCart = (product) => {
    addToCart({
      ...product,
      quantity: 1
    });
  };

  return (
    <div className="min-h-screen pb-20 bg-brand-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center mb-8 pt-8">
          <h1 className="text-3xl font-bold text-brand-900">My Wishlist</h1>
          <p className="text-slate-600">{wishlistItems.length} items</p>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-brand-100">
            <div className="w-24 h-24 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart size={48} className="text-brand-600" />
            </div>
            <h2 className="text-2xl font-bold text-brand-900 mb-4">Your wishlist is empty</h2>
            <p className="text-slate-600 mb-8">Save items to your wishlist to purchase them later</p>
            <Link to="/products" className="bg-brand-600 text-white px-8 py-3 rounded-full font-bold hover:bg-brand-700 transition-colors inline-flex items-center gap-2">
              Browse Products <ArrowRight size={20} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistItems.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-brand-100 group hover:shadow-xl hover:border-brand-200 transition-all duration-300">
                <Link to={`/product/${product.id}`} className="block relative h-64 overflow-hidden bg-brand-50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.isBestSeller && (
                      <span className="bg-amber-400 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                        BEST SELLER
                      </span>
                    )}
                  </div>

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      removeFromWishlist(product.id);
                    }}
                    className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center text-red-500 hover:bg-red-50 shadow-md transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>

                  <div className="absolute bottom-0 left-0 w-full p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleAddToCart(product);
                      }}
                      className="w-full bg-brand-600 text-white py-3 rounded-xl font-medium shadow-lg hover:bg-brand-700 flex items-center justify-center gap-2"
                    >
                      <ShoppingCart size={18} />
                      Add to Cart
                    </button>
                  </div>
                </Link>

                <div className="p-5">
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="text-amber-400 fill-amber-400" size={14} />
                    <span className="text-sm font-medium text-slate-600">{product.rating || '4.5'} ({product.reviews || '50+'})</span>
                  </div>
                  <Link to={`/product/${product.id}`} className="block">
                    <h3 className="font-bold text-lg text-slate-800 mb-1 group-hover:text-brand-700 transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-sm text-slate-500 mb-3">{product.weight}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-brand-700">₹{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-slate-400 line-through">₹{product.originalPrice}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;