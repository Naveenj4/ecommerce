import React, { useState } from 'react';
import { Package, Truck, CheckCircle, MapPin, Search } from 'lucide-react';
import { motion } from 'framer-motion';
const orderTimeline = [
    { status: 'Placed', date: 'Oct 24, 2023', completed: true },
    { status: 'Packed', date: 'Oct 25, 2023', completed: true },
    { status: 'Shipped', date: 'Oct 25, 2023', completed: false },
    { status: 'Delivered', date: 'Expected Oct 28', completed: false },
];

const TrackOrder = () => {
    const [orderId, setOrderId] = useState('');
    const [isTracking, setIsTracking] = useState(false);
    const [showResult, setShowResult] = useState(false);

    const handleTrack = (e) => {
        e.preventDefault();
        if (!orderId) return;

        setIsTracking(true);
        // Simulate API call
        setTimeout(() => {
            setIsTracking(false);
            setShowResult(true);
        }, 1500);
    };

    return (
        <div className="min-h-screen pb-20 bg-brand-50/50">
            <div className="container mx-auto px-4 md:px-6">

                <div className="max-w-2xl mx-auto">
                    <div className="text-center mb-10">
                        <h1 className="text-3xl md:text-4xl font-bold text-brand-900 mb-4">Track Your Order</h1>
                        <p className="text-slate-600">Enter your order ID to see the current status of your shipment.</p>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-brand-100 mb-8">
                        <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4">
                            <div className="flex-1 relative">
                                <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Order ID (e.g. ORG-123456)"
                                    value={orderId}
                                    onChange={(e) => setOrderId(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={isTracking || !orderId}
                                className="bg-brand-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-brand-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isTracking ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        Finding...
                                    </>
                                ) : (
                                    <>
                                        <Search size={20} /> Track
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    {showResult && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-8 rounded-2xl shadow-lg border border-brand-100"
                        >
                            <div className="flex justify-between items-start mb-8 border-b border-gray-100 pb-6">
                                <div>
                                    <p className="text-sm text-slate-500 mb-1">Order ID</p>
                                    <h3 className="text-xl font-bold text-brand-900">{orderId.toUpperCase()}</h3>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-slate-500 mb-1">Expected Delivery</p>
                                    <h3 className="text-xl font-bold text-brand-600">Oct 28, 2023</h3>
                                </div>
                            </div>

                            <div className="space-y-8 relative">
                                {/* Vertical Line */}
                                <div className="absolute left-6 top-3 bottom-10 w-0.5 bg-slate-100 -z-10"></div>

                                {orderTimeline.map((step, idx) => (
                                    <div key={idx} className="flex gap-6">
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 border-4 transition-colors ${step.completed
                                            ? 'bg-brand-600 border-brand-100 text-white'
                                            : step.status === 'Shipped' && !step.completed // Active state
                                                ? 'bg-white border-brand-600 text-brand-600 animate-pulse'
                                                : 'bg-slate-100 border-white text-slate-400'
                                            }`}>
                                            {idx === 0 && <Package size={20} />}
                                            {idx === 1 && <CheckCircle size={20} />}
                                            {idx === 2 && <Truck size={20} />}
                                            {idx === 3 && <MapPin size={20} />}
                                        </div>
                                        <div className="pt-2">
                                            <h4 className={`font-bold ${step.completed ? 'text-brand-900' : 'text-slate-700'}`}>{step.status}</h4>
                                            <p className="text-sm text-slate-500">{step.date}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default TrackOrder;
