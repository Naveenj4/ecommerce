import React from 'react';
import { CheckCircle, Package, Truck, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import CheckoutProgress from '../components/CheckoutProgress';

const OrderSuccess = () => {
  const orderNumber = 'ORG-' + Math.floor(Math.random() * 1000000);
  const estimatedDelivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen pb-20 flex flex-col items-center justify-center bg-brand-50 pt-10">
      <CheckoutProgress step={4} />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto text-center"
      >
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={48} className="text-green-600" />
        </div>

        <h1 className="text-3xl font-bold text-brand-900 mb-4">Order Placed Successfully!</h1>
        <p className="text-slate-600 mb-8">
          Thank you for your order. Your order number is <span className="font-bold text-brand-700">{orderNumber}</span>
        </p>

        <div className="bg-white rounded-2xl p-8 shadow-sm border border-brand-100 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Package size={24} className="text-brand-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-1">Order Confirmed</h3>
              <p className="text-sm text-slate-500">We've received your order</p>
            </div>

            <div>
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Truck size={24} className="text-amber-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-1">Processing</h3>
              <p className="text-sm text-slate-500">Your order is being prepared</p>
            </div>

            <div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <MapPin size={24} className="text-green-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-1">Delivery</h3>
              <p className="text-sm text-slate-500">Expected on {estimatedDelivery}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/track-order" className="btn-primary">
            Track Order
          </Link>
          <Link to="/products" className="btn-secondary">
            Continue Shopping
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default OrderSuccess;