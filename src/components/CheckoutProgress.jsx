import React from 'react';
import { Check } from 'lucide-react';

const CheckoutProgress = ({ step }) => {
    const steps = [
        { id: 1, name: 'Cart' },
        { id: 2, name: 'Shipping' },
        { id: 3, name: 'Payment' },
        { id: 4, name: 'Confirmation' }
    ];

    return (
        <div className="w-full max-w-3xl mx-auto mb-8 px-4">
            <div className="flex justify-between items-center relative">
                {/* Progress Bar Background */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 -z-10"></div>

                {/* Active Progress Bar */}
                <div
                    className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-brand-600 -z-10 transition-all duration-500"
                    style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
                ></div>

                {steps.map((s) => (
                    <div key={s.id} className="flex flex-col items-center gap-2">
                        <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300 ${step > s.id
                                    ? 'bg-brand-600 border-brand-600 text-white'
                                    : step === s.id
                                        ? 'bg-brand-600 border-brand-600 text-white ring-4 ring-brand-100'
                                        : 'bg-white border-slate-300 text-slate-400'
                                }`}
                        >
                            {step > s.id ? <Check size={16} /> : s.id}
                        </div>
                        <span className={`text-xs font-bold uppercase tracking-wider ${step >= s.id ? 'text-brand-900' : 'text-slate-400'
                            }`}>
                            {s.name}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CheckoutProgress;
