import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Share2, Plus, Minus } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { fetchProducts } from '../services/api';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedWeight, setSelectedWeight] = useState(null);
  const [activeTab, setActiveTab] = useState('Description');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const allProducts = await fetchProducts();
        if (!allProducts || !Array.isArray(allProducts)) {
          throw new Error("Failed to load products data");
        }

        // Ensure ID comparison is safe
        const foundProduct = allProducts.find(p => String(p.id) === String(id));
        setProduct(foundProduct || null);

        if (foundProduct) {
          setRelatedProducts(allProducts.filter(p => p.category === foundProduct.category && p.id !== foundProduct.id).slice(0, 4));
        }
      } catch (error) {
        console.error("Product Load Error:", error);
        setError("Something went wrong loading this product.");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  // Helper to generate variants
  const variants = useMemo(() => {
    if (!product) return [];
    if (product.variants && Array.isArray(product.variants)) return product.variants;

    try {
      const basePrice = Number(product.price) || 0;
      const baseOriginal = Number(product.originalPrice) || Math.round(basePrice * 1.2);
      const category = product.category || 'other';
      const baseWeightStr = product.weight || '1kg';

      let baseUnitVal = 1000;
      const strWeight = String(baseWeightStr);
      if (strWeight.includes('kg')) baseUnitVal = parseFloat(strWeight) * 1000;
      else if (strWeight.includes('g')) baseUnitVal = parseFloat(strWeight);
      else if (strWeight.includes('L')) baseUnitVal = parseFloat(strWeight) * 1000;
      else if (strWeight.includes('ml')) baseUnitVal = parseFloat(strWeight);

      if (isNaN(baseUnitVal) || baseUnitVal === 0) baseUnitVal = 1000;

      const pricePerUnit = basePrice / baseUnitVal;
      const originalPrePerUnit = baseOriginal / baseUnitVal;

      let targets = [];
      if (['rice', 'millets'].includes(category)) {
        targets = [{ l: '500g', v: 500 }, { l: '1kg', v: 1000 }, { l: '5kg', v: 5000 }, { l: '10kg', v: 10000 }];
      } else if (['spices', 'snacks'].includes(category)) {
        targets = [{ l: '100g', v: 100 }, { l: '250g', v: 250 }, { l: '500g', v: 500 }, { l: '1kg', v: 1000 }];
      } else if (['oils', 'honey'].includes(category)) {
        targets = [{ l: '250ml', v: 250 }, { l: '500ml', v: 500 }, { l: '1L', v: 1000 }, { l: '5L', v: 5000 }];
        if (strWeight.includes('g') || strWeight.includes('kg')) {
          targets = targets.map(t => ({ l: t.l.replace('ml', 'g').replace('L', 'kg'), v: t.v }));
        }
      } else {
        targets = [{ l: baseWeightStr, v: baseUnitVal }];
      }

      return targets.map(t => ({
        weight: t.l,
        price: Math.round(t.v * pricePerUnit),
        originalPrice: Math.round(t.v * originalPrePerUnit)
      }));
    } catch (e) {
      console.error("Variant generation error", e);
      return [{ weight: product.weight || 'Standard', price: product.price, originalPrice: product.originalPrice }];
    }
  }, [product]);

  // Set default selection
  useEffect(() => {
    if (variants && variants.length > 0) {
      setSelectedWeight(variants[0].weight);
    }
  }, [variants]);

  const currentVariant = useMemo(() => {
    if (!variants.length) return null;
    return variants.find(v => v.weight === selectedWeight) || variants[0];
  }, [variants, selectedWeight]);

  const handleAddToCart = () => {
    if (!currentVariant || !product) return;
    addToCart({
      ...product,
      selectedWeight: currentVariant.weight,
      quantity,
      price: currentVariant.price,
      originalPrice: currentVariant.originalPrice
    });
    navigate('/cart');
  };

  const handleWishlistToggle = () => {
    toggleWishlist(product);
  };

  const increaseQuantity = () => setQuantity(prev => prev + 1);
  const decreaseQuantity = () => setQuantity(prev => Math.max(1, prev - 1));

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-50">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 bg-brand-200 rounded-full mb-4"></div>
          <div className="h-4 w-32 bg-brand-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-50">
        <div className="text-center p-8 bg-white rounded-2xl shadow-xl">
          <h2 className="text-2xl font-bold text-red-500 mb-2">Oops!</h2>
          <p className="text-slate-600 mb-6">{error || "Product not found"}</p>
          <button onClick={() => navigate('/products')} className="px-6 py-2 bg-brand-600 text-white rounded-full">
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 bg-brand-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-3xl shadow-lg overflow-hidden mt-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-8">
            {/* Images */}
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100">
                <img
                  src={product.image || 'https://placehold.co/600x600/e1f0e1/2f6d2f?text=Product'}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-brand-900 mb-2">{product.name}</h1>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} className={i < Math.floor(Number(product.rating)) ? 'fill-current' : 'text-slate-200'} />
                    ))}
                  </div>
                  <span className="text-slate-500 text-sm">({product.reviews} reviews)</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-3xl font-bold text-brand-700">₹{currentVariant?.price}</span>
                {currentVariant?.originalPrice && (
                  <span className="text-lg text-slate-400 line-through">₹{currentVariant.originalPrice}</span>
                )}
              </div>

              <p className="text-slate-600">{product.description}</p>

              {/* Variants */}
              <div>
                <h4 className="font-semibold text-slate-800 mb-3">Select Size</h4>
                <div className="flex flex-wrap gap-2">
                  {variants.map(v => (
                    <button
                      key={v.weight}
                      onClick={() => setSelectedWeight(v.weight)}
                      className={`px - 4 py - 2 rounded - lg border transition - all ${selectedWeight === v.weight
                        ? 'bg-brand-600 text-white border-brand-600'
                        : 'border-slate-200 hover:border-brand-500'
                        } `}
                    >
                      {v.weight}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-6">
                <div className="flex items-center border border-slate-200 rounded-lg">
                  <button onClick={decreaseQuantity} className="p-3 hover:text-brand-600"><Minus size={18} /></button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <button onClick={increaseQuantity} className="p-3 hover:text-brand-600"><Plus size={18} /></button>
                </div>
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-brand-600 text-white rounded-lg font-bold hover:bg-brand-700 transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={20} /> Add to Cart
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p - 3 border rounded - lg ${isInWishlist(product.id) ? 'text-red-500 border-red-200 bg-red-50' : 'text-slate-400 border-slate-200'} `}
                >
                  <Heart size={24} className={isInWishlist(product.id) ? 'fill-current' : ''} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs Section */}
        <div className="mt-12">
          <div className="flex border-b border-slate-200 mb-8 overflow-x-auto scrollbar-hide">
            {['Description', 'Reviews', 'FAQ'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-4 font-bold text-sm md:text-base transition-all relative ${activeTab === tab ? 'text-brand-600' : 'text-slate-500'}`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-brand-600 rounded-full" />
                )}
              </button>
            ))}
          </div>

          <div className="bg-white p-6 md:p-10 rounded-3xl shadow-sm border border-slate-100 min-h-[300px]">
            {activeTab === 'Description' && (
              <div className="prose max-w-none text-slate-600">
                <p>{product.description}</p>
                <ul className="mt-4 space-y-2">
                  <li>Organic and chemical-free</li>
                  <li>Sourced directly from certified farms</li>
                  <li>Packed with nutrition and natural flavor</li>
                  <li>Rigorous quality checks performed</li>
                </ul>
              </div>
            )}
            {activeTab === 'Reviews' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-brand-900">Customer Reviews</h3>
                  <button className="text-brand-600 font-bold text-sm">Write a Review</button>
                </div>
                <div className="divide-y divide-slate-100">
                  {[1, 2].map((i) => (
                    <div key={i} className="py-6">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex text-amber-400">
                          {[...Array(5)].map((_, star) => <Star key={star} size={14} className="fill-current" />)}
                        </div>
                        <span className="font-bold text-sm">Great Quality!</span>
                      </div>
                      <p className="text-slate-600 text-sm">This is the best organic product I've used. Highly recommend it! Definitely worth every penny. The packing was excellent as well.</p>
                      <div className="mt-2 text-slate-400 text-xs">By Rahul Sharma on Oct 12, 2023</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeTab === 'FAQ' && (
              <div className="space-y-4">
                {[
                  { q: "Is this product 100% natural?", a: "Yes, all our products are certified 100% natural and organic." },
                  { q: "What is the shelf life?", a: "The shelf life is typically 6-12 months from the date of packaging." }
                ].map((item, i) => (
                  <div key={i} className="p-4 bg-brand-50 rounded-xl">
                    <h4 className="font-bold text-brand-900 mb-1">{item.q}</h4>
                    <p className="text-sm text-slate-600">{item.a}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-20">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-900 mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {relatedProducts.length > 0 ? (
              relatedProducts.map((p) => (
                <div key={p.id} className="min-w-[160px] md:min-w-0 snap-center">
                  <div
                    onClick={() => { navigate(`/product/${p.id}`); window.scrollTo(0, 0); }}
                    className="cursor-pointer hover:scale-105 transition-transform"
                  >
                    <div className="aspect-square bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 mb-3">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                    <h3 className="font-bold text-brand-900 text-sm truncate">{p.name}</h3>
                    <p className="text-brand-600 font-bold text-sm">₹{p.price}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-slate-500 italic">No related products found.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;