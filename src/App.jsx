import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { WishlistProvider } from './context/WishlistContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AllProducts from './pages/AllProducts';
import BestSellers from './pages/BestSellers';
import SpecialCombos from './pages/SpecialCombos';
import TrackOrder from './pages/TrackOrder';
import Auth from './pages/Auth';
import Admin from './admin/Admin';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import UserProfile from './pages/UserProfile';
import Wishlist from './pages/Wishlist';
import Offers from './pages/Offers';
// import ProtectedRoute from './components/ProtectedRoute';

function App() {
  console.log('App component rendering...');
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');
  console.log('Current pathname:', pathname, 'isAdmin:', isAdmin);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <AuthProvider>
      <WishlistProvider>
        <CartProvider>
          <div className="font-sans text-slate-800 bg-white">
            {!isAdmin && <Navbar />}
            <main className="pt-20">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<AllProducts />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-success" element={<OrderSuccess />} />
                <Route path="/my-profile" element={<UserProfile />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/offers" element={<Offers />} />
                <Route path="/best-sellers" element={<BestSellers />} />
                <Route path="/combos" element={<SpecialCombos />} />
                <Route path="/track-order" element={<TrackOrder />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/admin" element={<Admin />} />
              </Routes>
            </main>
            {!isAdmin && <Footer />}
          </div>
        </CartProvider>
      </WishlistProvider>
    </AuthProvider>
  );
}

export default App;