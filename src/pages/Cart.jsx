import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Plus, Minus, X, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useCart } from '../context/CartContext';

import CheckoutProgress from '../components/CheckoutProgress';

const Cart = () => {
  const { items, total, updateQuantity, removeFromCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen pb-20 flex items-center justify-center bg-brand-50">
        <div className="text-center">
          <div className="w-24 h-24 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart size={48} className="text-brand-600" />
          </div>
          <h2 className="text-2xl font-bold text-brand-900 mb-4">Your cart is empty</h2>
          <p className="text-slate-600 mb-8">Looks like you haven't added anything to your cart yet</p>
          <Link to="/products" className="btn-primary inline-flex items-center gap-2">
            Continue Shopping <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 bg-brand-50">
      <div className="container mx-auto px-4 md:px-6 pt-8">
        <CheckoutProgress step={1} />
        <h1 className="text-3xl font-bold text-brand-900 mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-brand-100 flex gap-6"
              >
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-brand-50 flex-shrink-0">
                  <img
                    src={item.image || 'https://placehold.co/100x100/e1f0e1/2f6d2f?text=Product'}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-slate-800">{item.name}</h3>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <p className="text-slate-500 text-sm mb-3">{item.selectedWeight || item.weight}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center hover:bg-brand-50 transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center hover:bg-brand-50 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-xl font-bold text-brand-700">₹{item.price * item.quantity}</span>
                      {item.originalPrice && (
                        <div className="text-sm text-slate-400 line-through">₹{item.originalPrice * item.quantity}</div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-100 sticky top-24">
              <h3 className="text-xl font-bold text-brand-900 mb-6">Order Summary</h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="font-medium">₹{total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Shipping</span>
                  <span className="font-medium">₹50</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Tax</span>
                  <span className="font-medium">₹{Math.round(total * 0.05)}</span>
                </div>
                <div className="border-t border-slate-200 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-lg">Total</span>
                    <span className="font-bold text-xl text-brand-700">₹{total + 50 + Math.round(total * 0.05)}</span>
                  </div>
                </div>
              </div>

              <Link to="/checkout" className="btn-primary w-full flex items-center justify-center gap-2">
                Proceed to Checkout <ArrowRight size={20} />
              </Link>

              <div className="mt-4 text-center">
                <Link to="/products" className="text-brand-600 hover:underline text-sm">
                  ← Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;