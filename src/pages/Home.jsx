import React, { useState, useEffect } from 'react';
import { ArrowRight, Leaf, ShieldCheck, Truck, Heart, Play, X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Carousel from '../components/Carousel';
import { fetchProducts, fetchCategories } from '../services/api';
import heroImg from '../assets/hero.png';
import riceImg from '../assets/rice.png';


const Home = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedVideo, setSelectedVideo] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [prods, cats] = await Promise.all([fetchProducts(), fetchCategories()]);
                setProducts(prods);
                setCategories(cats);
            } catch (err) {
                console.error("Failed to load data", err);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const bestSellers = products.filter(p => p.isBestSeller).slice(0, 8);

    // Update categories with real image for rice
    const categoriesWithImages = categories.map(cat => ({
        ...cat,
        realImage: cat.id === 'rice' ? riceImg : null
    }));

    const slides = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2574&auto=format&fit=crop",
            title: "Pure & Organic Groceries",
            description: "From our farms directly to your kitchen. Experience the difference of 100% natural products."
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1615485925694-a035aa002a70?q=80&w=2670&auto=format&fit=crop",
            title: "Cold Pressed Oils",
            description: "Traditional extraction methods for maximum nutrition and authentic taste."
        },
        {
            id: 3,
            image: "https://images.unsplash.com/photo-1598155523122-38423bb346bf?q=80&w=2670&auto=format&fit=crop",
            title: "Natural Immunity Boosters",
            description: "Build your health with our range of herbs, honey, and spice infusions."
        }
    ];

    const videos = [
        { id: 1, title: "From Seed to Oil", image: "https://images.unsplash.com/photo-1474979266404-7caddfc61d54?q=80&w=2670&auto=format&fit=crop" },
        { id: 2, title: "Traditional Farming", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2832&auto=format&fit=crop" },
        { id: 3, title: "Our Quality Process", image: "https://images.unsplash.com/photo-1567306301408-9b74779a11af?q=80&w=2526&auto=format&fit=crop" },
        { id: 4, title: "Customer Stories", image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=2670&auto=format&fit=crop" },
    ];

    const newProducts = products.slice(0, 4).map(p => ({ ...p, isNew: true }));

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
    };

    const floatAnimation = {
        animate: {
            y: [0, -20, 0],
            rotate: [0, 1, 0, -1, 0],
            transition: {
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-12 h-12 text-brand-600 animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen overflow-x-hidden">
            {/* Hero Section */}
            {/* Hero Section */}
            <section className="relative pt-6 pb-12">
                <div className="container mx-auto px-4 md:px-6">
                    <Carousel slides={slides} />
                </div>
            </section>

            {/* Features Banner */}
            <section className="bg-white py-12 shadow-sm relative z-20 m-4 md:m-8 rounded-3xl border border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="flex overflow-x-auto pb-4 gap-4 md:grid md:grid-cols-3 lg:grid-cols-3 md:gap-8 scrollbar-hide snap-x snap-mandatory">
                        {[
                            { icon: Leaf, title: "100% Organic", desc: "Certified & natural" },
                            { icon: ShieldCheck, title: "Quality Checked", desc: "Lab tested purity" },
                            { icon: Truck, title: "Farm to Door", desc: "Direct to you" },
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.2 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-4 justify-start md:justify-center p-4 min-w-[240px] md:min-w-0 snap-center hover:scale-105 transition-transform duration-300"
                            >
                                <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-brand-50 flex items-center justify-center text-brand-600 shadow-inner shrink-0">
                                    <feature.icon size={28} className="md:w-8 md:h-8" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-base md:text-lg text-brand-900 whitespace-nowrap">{feature.title}</h3>
                                    <p className="text-xs md:text-sm text-slate-500 whitespace-nowrap">{feature.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-3xl md:text-4xl font-bold text-brand-900 mb-4"
                        >
                            Shop by Category
                        </motion.h2>
                        <div className="w-24 h-1.5 bg-brand-500 mx-auto rounded-full"></div>
                    </div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={containerVariants}
                        className="flex overflow-x-auto pb-4 gap-4 md:grid md:grid-cols-4 lg:grid-cols-6 md:gap-6 scrollbar-hide snap-x"
                    >
                        {categoriesWithImages.map((cat, idx) => (
                            <motion.div variants={itemVariants} key={cat.id} className="min-w-[160px] snap-center">
                                <Link to={`/products?category=${cat.id}`} className="group block text-center">
                                    <div className="aspect-square rounded-full overflow-hidden mb-4 border-4 border-slate-50 group-hover:border-brand-100 transition-all duration-300 relative shadow-md group-hover:shadow-xl">
                                        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors z-10"></div>
                                        <img
                                            src={cat.realImage || `https://placehold.co/300x300/f4f9f4/2f6d2f?text=${cat.name}`}
                                            alt={cat.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                    </div>
                                    <h3 className="font-bold text-slate-700 group-hover:text-brand-600 transition-colors text-lg">{cat.name}</h3>
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Shop By Videos */}
            <section className="py-20 bg-brand-900 text-white overflow-hidden">
                <div className="container mx-auto px-4 md:px-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="flex items-end justify-between mb-12"
                    >
                        <div>
                            <h2 className="text-3xl md:text-5xl font-bold mb-2">Shop By Videos</h2>
                            <p className="text-brand-200 text-lg">See the purity in action</p>
                        </div>
                    </motion.div>

                    <div className="flex overflow-x-auto pb-4 gap-4 md:grid md:grid-cols-2 gap-6 scrollbar-hide snap-x">
                        {videos.map((video, idx) => (
                            <motion.div
                                key={video.id}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="min-w-[300px] md:min-w-[400px] snap-center relative group cursor-pointer rounded-xl overflow-hidden aspect-video shadow-2xl border border-brand-700"
                                onClick={() => setSelectedVideo(video)}
                            >
                                <img src={video.image} alt={video.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <Play className="text-white fill-white ml-1" size={32} />
                                    </div>
                                </div>
                                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
                                    <h3 className="text-xl font-bold">{video.title}</h3>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Video Modal */}
            <AnimatePresence>
                {selectedVideo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
                        onClick={() => setSelectedVideo(null)}
                    >
                        <div className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                            <button
                                onClick={() => setSelectedVideo(null)}
                                className="absolute top-4 right-4 z-10 text-white/50 hover:text-white transition-colors"
                            >
                                <X size={32} />
                            </button>
                            <iframe
                                width="100%"
                                height="100%"
                                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                                title="Video Player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* New Products */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                        <div>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                className="text-3xl md:text-5xl font-bold text-brand-900 mb-2"
                            >
                                New Arrivals
                            </motion.h2>
                            <p className="text-slate-600 text-lg">Fresh from the farm to your table</p>
                        </div>
                        <Link to="/products" className="text-brand-600 font-bold hover:text-brand-800 flex items-center gap-2 group bg-white px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all">
                            View All <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
                        {newProducts.map((product) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                className="min-w-[160px] md:min-w-0 snap-center"
                            >
                                <ProductCard product={product} />
                            </motion.div>
                        ))}
                    </div>

                </div>
            </section>

            {/* Best Sellers */}
            <section className="py-24 bg-slate-50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent"></div>

                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                        <div>
                            <motion.h2
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                className="text-3xl md:text-5xl font-bold text-brand-900 mb-2"
                            >
                                Best Sellers
                            </motion.h2>
                            <p className="text-slate-600 text-lg">Customer favorites that you'll love</p>
                        </div>
                        <Link to="/best-sellers" className="text-brand-600 font-bold hover:text-brand-800 flex items-center gap-2 group bg-white px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all">
                            View All <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        variants={containerVariants}
                        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8"
                    >
                        {bestSellers.map((product) => (
                            <motion.div variants={itemVariants} key={product.id} className="min-w-[160px] md:min-w-0 snap-center">
                                <ProductCard product={product} />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Special Combos */}
            <section className="py-24 bg-brand-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-700 rounded-full blur-[100px]"></div>
                <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-brand-500 rounded-full blur-[100px]"></div>

                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-3xl md:text-4xl font-bold mb-4"
                        >
                            Special Combos
                        </motion.h2>
                        <p className="text-brand-200 text-lg max-w-2xl mx-auto">Curated bundles offering great value and savings.</p>
                    </div>

                    <div className="flex overflow-x-auto pb-4 gap-4 md:grid md:grid-cols-2 md:gap-8 max-w-5xl mx-auto scrollbar-hide snap-x">
                        {[
                            {
                                id: 'c1',
                                name: 'Healthy Breakfast Combo',
                                items: ['Foxtail Millet', 'Wild Forest Honey', 'Organic Brown Rice'],
                                price: 1100,
                                originalPrice: 1300,
                                desc: 'Start your day with energy and purity.'
                            },
                            {
                                id: 'c2',
                                name: 'Immunity Booster Pack',
                                items: ['Organic Turmeric Powder', 'Raw Honey', 'A2 Gir Cow Ghee'],
                                price: 1950,
                                originalPrice: 2300,
                                desc: 'Essential superfoods for your family.'
                            }
                        ].map((combo, idx) => (
                            <motion.div
                                key={combo.id}
                                initial={{ opacity: 0, x: idx === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                                className="min-w-[85vw] md:min-w-0 snap-center bg-white/10 backdrop-blur-md rounded-3xl overflow-hidden border border-white/10 hover:border-white/20 transition-all flex flex-col md:flex-row shadow-2xl"
                            >
                                <div className="md:w-2/5 relative group overflow-hidden h-48 md:h-auto block">
                                    <div className="absolute inset-0 bg-brand-800/20 group-hover:bg-transparent transition-colors z-10"></div>
                                    <img
                                        src={`https://placehold.co/800x600/e1f0e1/2f6d2f?text=${combo.name.split(' ')[0]}`}
                                        alt={combo.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                </div>
                                <div className="p-6 md:p-8 md:w-3/5 flex flex-col">
                                    <div className="mb-4">
                                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{combo.name}</h3>
                                        <p className="text-brand-200 text-sm md:text-base">{combo.desc}</p>
                                    </div>

                                    <ul className="space-y-2 mb-6">
                                        {combo.items.map((item, i) => (
                                            <li key={i} className="flex items-center gap-2 text-brand-100 text-sm">
                                                <div className="w-1.5 h-1.5 bg-brand-400 rounded-full"></div>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="mt-auto flex items-center justify-between">
                                        <div>
                                            <span className="text-brand-300 text-sm line-through block">₹{combo.originalPrice}</span>
                                            <span className="text-2xl font-bold text-white">₹{combo.price}</span>
                                        </div>
                                        <button className="bg-white text-brand-900 px-6 py-2 rounded-full font-bold hover:bg-brand-50 transition-colors shadow-lg text-sm">
                                            View Deal
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter Container - Wrapped sections */}
            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="bg-white rounded-[2.5rem] p-4 md:p-10 shadow-sm border border-slate-100 mb-12">
                        {/* Why Choose Us (Description Section) */}
                        <section className="mb-16">
                            <div className="text-center mb-8">
                                <h2 className="text-2xl md:text-4xl font-bold text-brand-900 mb-2">Why Choose Us?</h2>
                                <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto">
                                    Commitment to purity, transparency, and health.
                                </p>
                            </div>

                            <div className="flex overflow-x-auto pb-4 gap-4 md:grid md:grid-cols-3 md:gap-8 scrollbar-hide snap-x">
                                {[
                                    { icon: Leaf, title: "100% Organic", desc: "No chemicals or pesticides" },
                                    { icon: ShieldCheck, title: "Quality Assured", desc: "Rigorous testing protocols" },
                                    { icon: Truck, title: "Fast Delivery", desc: "Straight to your doorstep" },
                                ].map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        className="min-w-[200px] md:min-w-0 snap-center text-center p-4"
                                    >
                                        <div className="w-16 h-16 md:w-20 md:h-20 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner border border-brand-100 group-hover:bg-brand-100 transition-colors">
                                            <item.icon size={32} />
                                        </div>
                                        <h3 className="font-bold text-brand-900 mb-1">{item.title}</h3>
                                        <p className="text-slate-500 text-xs md:text-sm">{item.desc}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </section>

                        {/* How It Works (Order Flow Section) */}
                        <section>
                            <div className="text-center mb-10">
                                <h2 className="text-2xl md:text-4xl font-bold text-brand-900 mb-2">How It Works</h2>
                                <p className="text-slate-500 text-sm md:text-base">Experience the simplest ordering process</p>
                            </div>

                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                                {[
                                    { step: '01', title: 'Browse', desc: 'Find your essentials' },
                                    { step: '02', title: 'Bag', desc: 'Add items to cart' },
                                    { step: '03', title: 'Pay', desc: 'Secure payment' },
                                    { step: '04', title: 'Relax', desc: 'Quick delivery' }
                                ].map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="min-w-[140px] md:min-w-0 snap-center text-center"
                                    >
                                        <div className="w-16 h-16 bg-gradient-to-tr from-brand-600 to-green-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 shadow-lg shadow-brand-200">
                                            {item.step}
                                        </div>
                                        <h3 className="font-bold text-brand-900 mb-1">{item.title}</h3>
                                        <p className="text-slate-500 text-xs">{item.desc}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Testimonials Section (Customer Review) */}
                    <section className="mb-20">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-brand-900 mb-2">What Our Customers Say</h2>
                            <p className="text-slate-500 text-sm md:text-base">Trust from thousands of happy families</p>
                        </div>

                        <div className="flex overflow-x-auto pb-4 gap-4 md:grid md:grid-cols-3 md:gap-8 scrollbar-hide snap-x">
                            {[
                                { name: 'Priya S.', role: 'Health Coach', text: 'Exceptional quality! The cold-pressed oils are a game changer for my kitchen.', img: 'https://i.pravatar.cc/150?u=priya' },
                                { name: 'Rajesh K.', role: 'Fitness Trainer', text: 'Highly recommend their millets and honey. Absolute purity guaranteed.', img: 'https://i.pravatar.cc/150?u=rajesh' },
                                { name: 'Anita D.', role: 'Home Chef', text: 'The spices are so aromatic. My recipes have never tasted better!', img: 'https://i.pravatar.cc/150?u=anita' }
                            ].map((testimonial, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="min-w-[280px] md:min-w-0 snap-center bg-white p-6 rounded-3xl shadow-lg border border-brand-50"
                                >
                                    <div className="flex items-center gap-4 mb-4">
                                        <img src={testimonial.img} alt={testimonial.name} className="w-12 h-12 rounded-full border-2 border-brand-100" />
                                        <div>
                                            <p className="font-bold text-brand-900 text-sm">{testimonial.name}</p>
                                            <p className="text-[10px] text-brand-600 font-medium uppercase tracking-wider">{testimonial.role}</p>
                                        </div>
                                    </div>
                                    <p className="text-slate-600 text-sm leading-relaxed italic">"{testimonial.text}"</p>
                                    <div className="flex text-amber-400 mt-4 text-xs">
                                        {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>

                    {/* Newsletter Section */}
                    <section className="container mx-auto px-0 md:px-6 mb-20">
                        <div className="bg-gradient-to-br from-brand-700 to-green-600 rounded-3xl p-8 md:p-12 text-center text-white shadow-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-400/20 rounded-full -ml-16 -mb-16 blur-2xl"></div>

                            <h2 className="text-2xl md:text-4xl font-bold mb-3">Join Organic Club</h2>
                            <p className="text-brand-100 mb-8 text-sm md:text-lg max-w-xl mx-auto">
                                Subscribe for exclusive deals and 10% off your first order!
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex-1 px-6 py-3 rounded-2xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-400 text-sm"
                                />
                                <button className="px-8 py-3 bg-white text-brand-700 rounded-2xl font-bold hover:bg-brand-50 transition-all text-sm shadow-md active:scale-95">
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </section>
                </div>
            </section>
        </div>
    );
};

export default Home;
