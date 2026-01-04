import React, { useState, useEffect } from 'react';
import { Percent, Tag, Clock, Calendar, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { fetchOffers } from '../services/api';

const Offers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOffers().then(data => {
      setOffers(data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-brand-600" size={48} />
      </div>
    );
  }

  const activeOffers = offers.filter(o => o.status === 'Active' || !o.status);
  const expiredOffers = offers.filter(o => o.status === 'Expired');

  return (
    <div className="min-h-screen pb-20 bg-brand-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-brand-900 mb-4">Special Offers</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Discover our latest deals and promotions. Save more on premium organic products.
          </p>
        </div>

        {/* Active Offers */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Percent size={32} className="text-brand-600" />
            <h2 className="text-2xl font-bold text-brand-900">Active Offers</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {activeOffers.length > 0 ? activeOffers.map((offer, index) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all border border-brand-100"
              >
                <div className="h-64 relative overflow-hidden">
                  <img
                    src={offer.image || `https://placehold.co/400x300/e1f0e1/2f6d2f?text=${offer.title.replace(/ /g, '+')}`}
                    alt={offer.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm">
                    {offer.discount}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-brand-900 mb-2">{offer.title}</h3>
                  <p className="text-slate-600 mb-4">{offer.description}</p>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Tag size={16} className="text-slate-500" />
                      <span className="text-sm font-medium text-slate-700">{offer.code}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-slate-500" />
                      <span className="text-sm text-slate-600">Expires: {offer.expiry}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {offer.categories && offer.categories.map((category, idx) => (
                      <span key={idx} className="px-3 py-1 bg-brand-100 text-brand-700 rounded-full text-xs font-medium">
                        {category}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 bg-brand-600 text-white py-3 rounded-xl font-bold hover:bg-brand-700 transition-colors">
                      Apply Offer
                    </button>
                    <button className="px-6 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                      Details
                    </button>
                  </div>
                </div>
              </motion.div>
            )) : (
              <div className="col-span-2 text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200">
                <p className="text-slate-400">No active offers at the moment.</p>
              </div>
            )}
          </div>
        </div>

        {/* Expired Offers */}
        {expiredOffers.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Calendar size={32} className="text-slate-400" />
              <h2 className="text-2xl font-bold text-slate-600">Expired Offers</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {expiredOffers.map((offer) => (
                <div key={offer.id} className="bg-slate-100 rounded-2xl overflow-hidden shadow-sm border border-slate-200 opacity-60">
                  <div className="h-48 relative overflow-hidden">
                    <img
                      src={offer.image || 'https://placehold.co/400x300'}
                      alt={offer.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-slate-500 text-white px-4 py-2 rounded-full font-bold text-sm">
                      EXPIRED
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-500 mb-2">{offer.title}</h3>
                    <p className="text-slate-400 mb-4">{offer.description}</p>

                    <div className="flex items-center gap-2 mb-4">
                      <Clock size={16} className="text-slate-400" />
                      <span className="text-sm text-slate-400">Expired: {offer.expiry}</span>
                    </div>

                    <button
                      disabled
                      className="w-full bg-slate-300 text-slate-500 py-3 rounded-xl font-bold cursor-not-allowed"
                    >
                      Expired
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-brand-900 mb-4">Don't Miss Our Next Offer!</h3>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter to get notified about upcoming deals and special promotions.
          </p>
          <Link to="/" className="btn-primary inline-flex items-center gap-2">
            Subscribe Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Offers;