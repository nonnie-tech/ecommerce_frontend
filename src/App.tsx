/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  HashRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
  useLocation
} from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShoppingBag,
  Home,
  Tag,
  ShoppingCart,
  User,
  Heart,
  Search,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowRight,
  SlidersHorizontal,
  ChevronDown,
  Trash2,
  Plus,
  Minus,
  CreditCard,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  History,
  FileSpreadsheet,
  Moon,
  Sun,
  LayoutDashboard,
  Star,
  Send,
  Lock,
  Wallet
} from 'lucide-react';

import {
  Product,
  CartItem,
  Order,
  UserProfile,
  ToastMessage,
  Address,
  SavedPaymentMethod,
  DeliveryStatus
} from './types';
import { DUMMY_PRODUCTS, INITIAL_PROFILE, DUMMY_ORDERS, CATEGORIES } from './data';
import { ToastContainer } from './components/Toast';
import { DashboardWidgets } from './components/DashboardWidgets';
import { OrderTracker } from './components/OrderTracker';
import { ReceiptView } from './components/ReceiptView';
import { ProductCard } from './components/ProductCard';

export default function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();

  // --- App States ---
  const [products, setProducts] = useState<Product[]>(DUMMY_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(DUMMY_ORDERS);
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isDark, setIsDark] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [searchVal, setSearchVal] = useState<string>('');

  // --- Theme Sync ---
  useEffect(() => {
    setIsDark(true);
    document.documentElement.classList.add('dark');
  }, []);

  const toggleTheme = () => {
    showToast('Sophisticated Dark is the default signature theme.', 'info');
  };

  // --- Toast Manager ---
  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // --- Cart Actions ---
  const handleAddToCart = (product: Product, quantity = 1) => {
    if (product.stock === 0) {
      showToast(`${product.name} is out of stock!`, 'error');
      return;
    }
    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.product.id === product.id);
      if (existingIdx > -1) {
        const currentQty = prev[existingIdx].quantity;
        if (currentQty + quantity > product.stock) {
          showToast(`Cannot add more. Only ${product.stock} items in stock.`, 'error');
          return prev;
        }
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        showToast(`Updated ${product.name} quantity in cart!`, 'success');
        return updated;
      } else {
        showToast(`Added ${product.name} to cart!`, 'success');
        return [...prev, { product, quantity }];
      }
    });
  };

  const handleUpdateCartQty = (productId: string, newQty: number) => {
    const targetItem = cart.find((item) => item.product.id === productId);
    if (!targetItem) return;

    if (newQty > targetItem.product.stock) {
      showToast(`Only ${targetItem.product.stock} items available in stock.`, 'error');
      return;
    }

    if (newQty <= 0) {
      handleRemoveFromCart(productId);
      return;
    }

    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    const item = cart.find((c) => c.product.id === productId);
    setCart((prev) => prev.filter((c) => c.product.id !== productId));
    if (item) {
      showToast(`Removed ${item.product.name} from cart.`, 'info');
    }
  };

  const handleBuyNow = (product: Product) => {
    if (product.stock === 0) {
      showToast(`${product.name} is out of stock!`, 'error');
      return;
    }
    // Clear and set cart with this single product, then go straight to checkout
    setCart([{ product, quantity: 1 }]);
    navigate('/checkout');
  };

  // --- Shipment Stage Simulation ---
  const handleAdvanceShipment = (orderId: string, currentStatus: DeliveryStatus) => {
    const statusSequence: DeliveryStatus[] = [
      'placed',
      'payment_confirmed',
      'processing',
      'packed',
      'shipped',
      'out_for_delivery',
      'delivered'
    ];
    const currentIdx = statusSequence.indexOf(currentStatus);
    if (currentIdx > -1 && currentIdx < statusSequence.length - 1) {
      const nextStatus = statusSequence[currentIdx + 1];
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, deliveryStatus: nextStatus } : o))
      );
      showToast(`Demo: Order stage advanced to ${nextStatus.replace(/_/g, ' ')}!`, 'info');
    }
  };

  // --- Subtotals ---
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const shipping = subtotal > 150 || subtotal === 0 ? 0.00 : 9.99;
  const total = subtotal + tax + shipping;

  // --- Search Submit ---
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchVal.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  return (
    <div id="app-root" className={`min-h-screen flex flex-col justify-between ${isDark ? 'dark bg-zinc-950 text-zinc-100' : 'bg-zinc-50/50 text-zinc-950'}`}>
      {/* Top Banner Alert */}
      <div id="promo-banner" className="bg-indigo-600 text-white text-xs py-2 px-4 font-semibold text-center select-none flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
        Enjoy FREE shipping on premium tech items over $150! Use Code: <span className="font-mono tracking-wider font-bold underline bg-white/20 px-1.5 py-0.5 rounded">ACC20</span> for 20% off accessories.
      </div>

      {/* --- Navigation Bar --- */}
      <nav id="app-navbar" className="sticky top-0 z-40 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-zinc-100 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <Link id="nav-logo" to="/" className="flex items-center gap-2 font-display text-xl font-bold text-indigo-600 dark:text-indigo-400">
            <ShoppingBag className="w-6 h-6" />
            <span>E-Commerce Hub</span>
          </Link>

          {/* Desktop Search Bar */}
          <form id="desktop-search-form" onSubmit={handleSearchSubmit} className="hidden md:flex items-center flex-1 max-w-md relative">
            <input
              id="desktop-search-input"
              type="text"
              placeholder="Search premium products, audio, categories..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 rounded-full py-1.5 pl-4 pr-10 text-xs text-zinc-800 dark:text-zinc-200 transition-all"
            />
            <button id="desktop-search-btn" type="submit" className="absolute right-3 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 cursor-pointer">
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-semibold text-zinc-600 dark:text-zinc-300">
            <Link id="nav-link-home" to="/" className={`hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors ${location.pathname === '/' ? 'text-indigo-600 dark:text-indigo-400' : ''}`}>Home</Link>
            <Link id="nav-link-products" to="/products" className={`hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors ${location.pathname === '/products' ? 'text-indigo-600 dark:text-indigo-400' : ''}`}>Products</Link>
            <Link id="nav-link-orders" to="/orders" className={`hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors ${location.pathname === '/orders' ? 'text-indigo-600 dark:text-indigo-400' : ''}`}>Orders</Link>
            <Link id="nav-link-receipts" to="/receipts" className={`hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors ${location.pathname === '/receipts' ? 'text-indigo-600 dark:text-indigo-400' : ''}`}>Receipts</Link>
            <Link id="nav-link-dashboard" to="/dashboard" className={`hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors ${location.pathname === '/dashboard' ? 'text-indigo-600 dark:text-indigo-400' : ''} flex items-center gap-1`}><LayoutDashboard className="w-3.5 h-3.5" /> Dashboard</Link>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={toggleTheme}
              className="p-2 bg-zinc-50 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 rounded-full transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Profile */}
            <Link
              id="nav-profile-btn"
              to="/profile"
              className="p-2 bg-zinc-50 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 rounded-full transition-colors hidden sm:inline-block"
              title="My Profile"
            >
              <User className="w-4 h-4" />
            </Link>

            {/* Shopping Cart Trigger */}
            <Link
              id="nav-cart-btn"
              to="/cart"
              className="relative p-2.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-full transition-all hover:scale-105"
            >
              <ShoppingCart className="w-4 h-4" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white font-mono text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cart.reduce((s, c) => s + c.quantity, 0)}
                </span>
              )}
            </Link>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* --- Mobile Drawer Navigation Menu --- */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              id="mobile-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs"
            />

            {/* Menu Drawer */}
            <motion.div
              id="mobile-drawer-content"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-80 max-w-[85vw] bg-white dark:bg-zinc-900 shadow-2xl flex flex-col justify-between"
            >
              <div className="p-6 space-y-6 overflow-y-auto">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-display text-lg font-bold text-indigo-600 dark:text-indigo-400">
                    <ShoppingBag className="w-5 h-5" />
                    <span>E-Commerce Menu</span>
                  </div>
                  <button
                    id="mobile-drawer-close"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Search Form */}
                <form id="mobile-search-form" onSubmit={handleSearchSubmit}>
                  <div className="relative">
                    <input
                      id="mobile-search-input"
                      type="text"
                      placeholder="Search store..."
                      value={searchVal}
                      onChange={(e) => setSearchVal(e.target.value)}
                      className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:outline-hidden rounded-xl py-2 pl-4 pr-10 text-xs"
                    />
                    <button id="mobile-search-btn" type="submit" className="absolute right-3 top-2.5 text-zinc-400">
                      <Search className="w-4 h-4" />
                    </button>
                  </div>
                </form>

                {/* Navigation links */}
                <div className="flex flex-col gap-4 font-semibold text-sm text-zinc-600 dark:text-zinc-300">
                  <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between hover:text-indigo-600 py-2 border-b border-zinc-50 dark:border-zinc-800">
                    <span className="flex items-center gap-2"><Home className="w-4 h-4 text-zinc-400" /> Home</span>
                    <ChevronRight className="w-4 h-4 text-zinc-400" />
                  </Link>
                  <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between hover:text-indigo-600 py-2 border-b border-zinc-50 dark:border-zinc-800">
                    <span className="flex items-center gap-2"><Tag className="w-4 h-4 text-zinc-400" /> Catalog</span>
                    <ChevronRight className="w-4 h-4 text-zinc-400" />
                  </Link>
                  <Link to="/orders" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between hover:text-indigo-600 py-2 border-b border-zinc-50 dark:border-zinc-800">
                    <span className="flex items-center gap-2"><History className="w-4 h-4 text-zinc-400" /> Previous Orders</span>
                    <ChevronRight className="w-4 h-4 text-zinc-400" />
                  </Link>
                  <Link to="/receipts" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between hover:text-indigo-600 py-2 border-b border-zinc-50 dark:border-zinc-800">
                    <span className="flex items-center gap-2"><FileSpreadsheet className="w-4 h-4 text-zinc-400" /> Invoices & Receipts</span>
                    <ChevronRight className="w-4 h-4 text-zinc-400" />
                  </Link>
                  <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between hover:text-indigo-600 py-2 border-b border-zinc-50 dark:border-zinc-800">
                    <span className="flex items-center gap-2"><LayoutDashboard className="w-4 h-4 text-zinc-400" /> Retail Dashboard</span>
                    <ChevronRight className="w-4 h-4 text-zinc-400" />
                  </Link>
                  <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between hover:text-indigo-600 py-2">
                    <span className="flex items-center gap-2"><User className="w-4 h-4 text-zinc-400" /> My Profile</span>
                    <ChevronRight className="w-4 h-4 text-zinc-400" />
                  </Link>
                </div>
              </div>

              {/* Drawer User Info */}
              <div className="p-6 border-t border-zinc-100 dark:border-zinc-800 flex items-center gap-3">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-bold text-zinc-800 dark:text-zinc-100">{profile.name}</p>
                  <p className="text-xs text-zinc-400">{profile.email}</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- Main Application Frame --- */}
      <main id="app-main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                products={products}
                onSelectProduct={(id) => navigate(`/product/${id}`)}
                onAddToCart={handleAddToCart}
                onBuyNow={handleBuyNow}
              />
            }
          />
          <Route
            path="/products"
            element={
              <ProductsPage
                products={products}
                onSelectProduct={(id) => navigate(`/product/${id}`)}
                onAddToCart={handleAddToCart}
                onBuyNow={handleBuyNow}
              />
            }
          />
          <Route
            path="/product/:id"
            element={
              <ProductDetailsPage
                products={products}
                setProducts={setProducts}
                onAddToCart={handleAddToCart}
                onBuyNow={handleBuyNow}
                showToast={showToast}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <CartPage
                cart={cart}
                onUpdateQty={handleUpdateCartQty}
                onRemove={handleRemoveFromCart}
                subtotal={subtotal}
                tax={tax}
                shipping={shipping}
                total={total}
              />
            }
          />
          <Route
            path="/checkout"
            element={
              <CheckoutPage
                cart={cart}
                setCart={setCart}
                orders={orders}
                setOrders={setOrders}
                profile={profile}
                setProfile={setProfile}
                subtotal={subtotal}
                tax={tax}
                shipping={shipping}
                total={total}
                showToast={showToast}
              />
            }
          />
          <Route
            path="/confirmation/:id"
            element={<OrderConfirmationPage orders={orders} />}
          />
          <Route
            path="/orders"
            element={
              <MyOrdersPage
                orders={orders}
                onTrackOrder={(id) => navigate(`/track/${id}`)}
                onViewReceipt={(id) => navigate(`/receipt/${id}`)}
              />
            }
          />
          <Route
            path="/track/:id"
            element={
              <OrderTrackerWrapper
                orders={orders}
                onAdvanceStatus={handleAdvanceShipment}
              />
            }
          />
          <Route
            path="/receipts"
            element={
              <ReceiptsDirectoryPage
                orders={orders}
                onViewReceipt={(id) => navigate(`/receipt/${id}`)}
              />
            }
          />
          <Route
            path="/receipt/:id"
            element={
              <ReceiptViewWrapper
                orders={orders}
                showToast={showToast}
              />
            }
          />
          <Route
            path="/dashboard"
            element={
              <DashboardWidgets
                cart={cart}
                orders={orders}
                onNavigateTo={(page, id) => {
                  if (id) {
                    navigate(`/${page}/${id}`);
                  } else {
                    navigate(`/${page}`);
                  }
                }}
                isDark={isDark}
              />
            }
          />
          <Route
            path="/profile"
            element={
              <ProfilePage
                profile={profile}
                setProfile={setProfile}
                orders={orders}
                showToast={showToast}
              />
            }
          />
        </Routes>
      </main>

      {/* --- Footer Area --- */}
      <footer id="app-footer" className="bg-white dark:bg-zinc-900 border-t border-zinc-100 dark:border-zinc-800 py-12 text-sm text-zinc-400 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Slogan */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-display text-lg font-bold text-zinc-800 dark:text-zinc-100">
              <ShoppingBag className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span>E-Commerce Hub</span>
            </div>
            <p className="text-xs leading-relaxed">
              Curating high-performance luxury tech, ambient wearables, and unified smart-home components with multi-tier encryption and carbon-neutral distribution.
            </p>
          </div>

          {/* Links 1 */}
          <div>
            <h5 className="font-bold text-zinc-700 dark:text-zinc-300 text-xs uppercase tracking-widest mb-4">Shop Directory</h5>
            <ul className="space-y-2 text-xs">
              <li><Link to="/products" className="hover:text-indigo-600 dark:hover:text-indigo-400">Audio Devices</Link></li>
              <li><Link to="/products" className="hover:text-indigo-600 dark:hover:text-indigo-400">Smart Wearables</Link></li>
              <li><Link to="/products" className="hover:text-indigo-600 dark:hover:text-indigo-400">Home Automation</Link></li>
              <li><Link to="/products" className="hover:text-indigo-600 dark:hover:text-indigo-400">Desk Accessories</Link></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h5 className="font-bold text-zinc-700 dark:text-zinc-300 text-xs uppercase tracking-widest mb-4">Support & Logistics</h5>
            <ul className="space-y-2 text-xs">
              <li><Link to="/orders" className="hover:text-indigo-600 dark:hover:text-indigo-400">Fulfillment Status</Link></li>
              <li><Link to="/receipts" className="hover:text-indigo-600 dark:hover:text-indigo-400">Tax Invoices</Link></li>
              <li><Link to="/profile" className="hover:text-indigo-600 dark:hover:text-indigo-400">My Addresses</Link></li>
              <li><Link to="/dashboard" className="hover:text-indigo-600 dark:hover:text-indigo-400">Spending Report</Link></li>
            </ul>
          </div>

          {/* Copyright info */}
          <div className="space-y-3">
            <h5 className="font-bold text-zinc-700 dark:text-zinc-300 text-xs uppercase tracking-widest mb-4">Authorized Verification</h5>
            <div className="flex items-center gap-1.5 text-xs text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 px-3 py-2 rounded-xl border border-emerald-100/20 w-fit">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>SSL 256-bit Encrypted Checkout</span>
            </div>
            <p className="text-[10px] text-zinc-400 leading-normal">
              © 2026 E-Commerce Hub Inc. Designed with premium visual hierarchy. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Toast Notification Area */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}

// ==========================================
// --- PAGES COMPONENTS & WRAPPERS ---
// ==========================================

// --- 1. HOME PAGE ---
interface HomePageProps {
  products: Product[];
  onSelectProduct: (id: string) => void;
  onAddToCart: (p: Product) => void;
  onBuyNow: (p: Product) => void;
}
const HomePage: React.FC<HomePageProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  onBuyNow
}) => {
  const navigate = useNavigate();

  // Featured lists
  const featured = products.filter((p) => p.isPopular).slice(0, 3);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 3);

  return (
    <div id="home-page" className="space-y-12">
      {/* Hero promo slider / Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-zinc-950 text-white min-h-[420px] flex items-center p-8 sm:p-12 md:p-16 shadow-xl">
        {/* Ambient abstract background */}
        <div className="absolute inset-0 z-0 opacity-40 mix-blend-color-dodge">
          <img
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1500&q=80"
            alt="Hero Tech backdrop"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent z-10" />

        <div className="relative z-20 max-w-xl space-y-6">
          <span className="px-3 py-1 bg-indigo-600/90 text-[10px] font-extrabold uppercase tracking-widest rounded-lg border border-indigo-400/20">
            Exclusive Summer Launch
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold font-display tracking-tight leading-tight">
            The Future of Acoustic High Fidelity
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Discover the Elite Hybrid ANC Series. Shut out external distractions with dual-sensor feedback active noise cancellation. Enjoy 40 hours of calibrated studio audio.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => onSelectProduct('prod-1')}
              className="px-6 py-3 bg-white hover:bg-zinc-100 text-zinc-950 rounded-xl font-bold text-sm transition-all shadow-lg hover:scale-[1.02] cursor-pointer flex items-center gap-2"
            >
              Explore Elite ANC <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('/products')}
              className="px-6 py-3 bg-zinc-800/80 hover:bg-zinc-800 border border-zinc-700 text-white rounded-xl font-bold text-sm transition-all cursor-pointer"
            >
              Browse Full Catalog
            </button>
          </div>
        </div>
      </div>

      {/* Featured Product Categories */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold font-display text-zinc-800 dark:text-zinc-100">Product Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Audio', img: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=300&q=80', desc: 'True wireless buds & studio headsets' },
            { name: 'Wearables', img: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=300&q=80', desc: 'AMOLED health tracking watches' },
            { name: 'Smart Home', img: 'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&w=300&q=80', desc: 'Central hubs & ambient LED sync' },
            { name: 'Accessories', img: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=300&q=80', desc: 'Keyboards, wireless mice & docks' },
          ].map((cat) => (
            <motion.div
              key={cat.name}
              whileHover={{ y: -4 }}
              onClick={() => navigate(`/products?category=${cat.name}`)}
              className="relative overflow-hidden rounded-2xl h-48 bg-zinc-900 border border-zinc-800 group cursor-pointer flex flex-col justify-end p-5"
            >
              <div className="absolute inset-0">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
              </div>
              <div className="relative z-10 text-white space-y-1">
                <h4 className="font-bold text-lg font-display">{cat.name}</h4>
                <p className="text-[10px] text-zinc-300">{cat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Featured Products Section (Popular) */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold font-display text-zinc-800 dark:text-zinc-100">Featured Popular Units</h2>
            <p className="text-xs text-zinc-400">Award-winning choices evaluated by customer reviews</p>
          </div>
          <button
            onClick={() => navigate('/products')}
            className="text-xs text-indigo-600 dark:text-indigo-400 font-bold hover:underline cursor-pointer flex items-center gap-1"
          >
            All Products <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onSelect={() => onSelectProduct(p.id)}
              onAddToCart={onAddToCart}
              onBuyNow={onBuyNow}
            />
          ))}
        </div>
      </div>

      {/* New Arrivals Section */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold font-display text-zinc-800 dark:text-zinc-100">Fresh Additions</h2>
          <p className="text-xs text-zinc-400">The newest releases in modern engineering</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newArrivals.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onSelect={() => onSelectProduct(p.id)}
              onAddToCart={onAddToCart}
              onBuyNow={onBuyNow}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// --- 2. PRODUCTS CATALOG PAGE ---
interface ProductsPageProps {
  products: Product[];
  onSelectProduct: (id: string) => void;
  onAddToCart: (p: Product) => void;
  onBuyNow: (p: Product) => void;
}
const ProductsPage: React.FC<ProductsPageProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  onBuyNow
}) => {
  const [searchParams] = useLocation().search ? [new URLSearchParams(useLocation().search)] : [null];
  
  // URL queries
  const urlQuery = searchParams?.get('q') || '';
  const urlCategory = searchParams?.get('category') || 'All';

  // Filters State
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(350);
  const [sortBy, setSortBy] = useState<string>('popular');
  const [filterVal, setFilterVal] = useState<string>('');

  // Sync state if URL changes
  useEffect(() => {
    if (urlCategory) setSelectedCategory(urlCategory);
    if (urlQuery) setFilterVal(urlQuery);
  }, [urlCategory, urlQuery]);

  // Combined search input (URL + Local filter)
  const finalSearch = filterVal.toLowerCase().trim();

  // Apply filtering
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(finalSearch) || p.description.toLowerCase().includes(finalSearch);
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesPrice = p.price <= maxPrice;
    return matchesSearch && matchesCategory && matchesPrice;
  });

  // Apply sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'low_high') return a.price - b.price;
    if (sortBy === 'high_low') return b.price - a.price;
    if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    return b.rating - a.rating; // default: popular/rating
  });

  return (
    <div id="products-page" className="space-y-8">
      {/* Title */}
      <div>
        <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Store Directory</span>
        <h1 className="text-3xl font-bold font-display text-zinc-800 dark:text-zinc-100">Premium Tech Directory</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Side: Filter Panels */}
        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl h-fit space-y-6">
          <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800/80 pb-4">
            <SlidersHorizontal className="w-4.5 h-4.5 text-indigo-500" />
            <h3 className="font-bold font-display text-zinc-800 dark:text-zinc-100">Filters & Controls</h3>
          </div>

          {/* Search bar (Catalog view) */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Find Products</label>
            <div className="relative">
              <input
                id="catalog-search"
                type="text"
                placeholder="Type keyword..."
                value={filterVal}
                onChange={(e) => setFilterVal(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 rounded-xl py-2 pl-4 pr-10 text-xs text-zinc-800 dark:text-zinc-200"
              />
              <Search className="w-4 h-4 text-zinc-400 absolute right-3 top-2.5" />
            </div>
          </div>

          {/* Categories Selector */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Category</label>
            <div className="flex flex-wrap lg:flex-col gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold text-left transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white'
                      : 'bg-zinc-50 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-bold">
              <label className="text-zinc-400 uppercase tracking-wider">Max Price</label>
              <span className="text-indigo-600 dark:text-indigo-400 font-mono">${maxPrice}</span>
            </div>
            <input
              id="price-range-slider"
              type="range"
              min="20"
              max="350"
              step="10"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
              <span>$20</span>
              <span>$350</span>
            </div>
          </div>

          {/* Sort selection */}
          <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800/80">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Sort Sequence</label>
            <div className="relative">
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs rounded-xl py-2 px-3 focus:outline-hidden appearance-none pr-8 cursor-pointer font-semibold text-zinc-700 dark:text-zinc-300"
              >
                <option value="popular">Popular & Rating</option>
                <option value="low_high">Price: Low to High</option>
                <option value="high_low">Price: High to Low</option>
                <option value="newest">Fresh Arrivals First</option>
              </select>
              <ChevronDown className="w-4 h-4 text-zinc-400 absolute right-3 top-2.5 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Right Side: Grid of results */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between text-xs text-zinc-400 font-bold">
            <p>Showing {sortedProducts.length} premium systems</p>
            {(selectedCategory !== 'All' || maxPrice < 350 || filterVal) && (
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setMaxPrice(350);
                  setFilterVal('');
                }}
                className="text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                Clear all filters
              </button>
            )}
          </div>

          {sortedProducts.length === 0 ? (
            <div id="catalog-empty" className="p-16 text-center bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl">
              <AlertTriangle className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mx-auto mb-4" />
              <h4 className="text-lg font-bold font-display text-zinc-800 dark:text-zinc-100">No Products Found</h4>
              <p className="text-zinc-500 text-xs mt-2 max-w-sm mx-auto leading-relaxed">
                We couldn't locate products fitting those search criteria. Expand your price range or try a different keyword.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onSelect={() => onSelectProduct(p.id)}
                  onAddToCart={onAddToCart}
                  onBuyNow={onBuyNow}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- 3. PRODUCT DETAILS PAGE ---
interface ProductDetailsPageProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  onAddToCart: (p: Product, q: number) => void;
  onBuyNow: (p: Product) => void;
  showToast: (m: string, t?: 'success' | 'info' | 'error') => void;
}
const ProductDetailsPage: React.FC<ProductDetailsPageProps> = ({
  products,
  setProducts,
  onAddToCart,
  onBuyNow,
  showToast
}) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === id);

  // Gallery slider state
  const [activeImgIdx, setActiveImgIdx] = useState<number>(0);
  const [buyQty, setBuyQty] = useState<number>(1);

  // Custom reviews submission state
  const [newReviewer, setNewReviewer] = useState<string>('');
  const [newComment, setNewComment] = useState<string>('');
  const [newRating, setNewRating] = useState<number>(5);

  if (!product) {
    return (
      <div className="p-8 text-center bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl max-w-xl mx-auto my-12">
        <AlertTriangle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold font-display text-zinc-800 dark:text-zinc-100">Acoustic Unit Missing</h3>
        <p className="text-zinc-500 mt-2">The product listing does not exist in our catalog database.</p>
        <button onClick={() => navigate('/products')} className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-medium transition-all">
          Back to Store Catalog
        </button>
      </div>
    );
  }

  const isOutOfStock = product.stock === 0;

  const handleQtyChange = (val: number) => {
    if (val < 1) return;
    if (val > product.stock) {
      showToast(`Only ${product.stock} units available in stock.`, 'error');
      return;
    }
    setBuyQty(val);
  };

  // Submission of a real new review that modifies the product in real-time
  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewer.trim() || !newComment.trim()) {
      showToast('Please provide your name and comment.', 'error');
      return;
    }

    const createdReview = {
      id: `rev-sub-${Date.now()}`,
      reviewerName: newReviewer.trim(),
      rating: newRating,
      date: new Date().toISOString().split('T')[0],
      comment: newComment.trim()
    };

    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === product.id) {
          const updatedReviews = [createdReview, ...p.reviews];
          const averageRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length;
          return {
            ...p,
            reviews: updatedReviews,
            reviewsCount: updatedReviews.length,
            rating: Number(averageRating.toFixed(1))
          };
        }
        return p;
      })
    );

    setNewReviewer('');
    setNewComment('');
    setNewRating(5);
    showToast('Your customer evaluation has been submitted!', 'success');
  };

  return (
    <div id="product-details-page" className="space-y-12">
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Go Back
        </button>
      </div>

      {/* Main product columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left column: Gallery */}
        <div className="space-y-4">
          <div className="aspect-video w-full overflow-hidden bg-zinc-50 dark:bg-zinc-950 rounded-3xl border border-zinc-100 dark:border-zinc-800">
            <img
              src={product.images[activeImgIdx]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Thumbnail row */}
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImgIdx(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImgIdx === idx ? 'border-indigo-600 scale-95' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right column: Purchase Actions & Specs */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-xs font-bold rounded-lg uppercase tracking-wider">
              {product.category}
            </span>
            <h1 className="text-3xl font-bold font-display text-zinc-800 dark:text-zinc-100 tracking-tight leading-tight">
              {product.name}
            </h1>

            {/* Rating summary */}
            <div className="flex items-center gap-2 text-sm">
              <div className="flex text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 fill-current ${
                      i < Math.floor(product.rating) ? 'text-amber-500' : 'text-zinc-200 dark:text-zinc-800'
                    }`}
                  />
                ))}
              </div>
              <span className="font-bold text-zinc-800 dark:text-zinc-100">{product.rating}</span>
              <span className="text-zinc-400">({product.reviewsCount} customer reviews)</span>
            </div>
          </div>

          <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
            {product.longDescription || product.description}
          </p>

          <div className="p-6 bg-zinc-50 dark:bg-zinc-900/40 rounded-2xl border border-zinc-100/50 dark:border-zinc-800/50 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs text-zinc-400 uppercase tracking-widest block font-medium">Retail Price</span>
                <span className="text-3xl font-bold font-display text-zinc-800 dark:text-zinc-100">${product.price.toFixed(2)}</span>
              </div>

              <div>
                {isOutOfStock ? (
                  <span className="px-3 py-1 bg-rose-50 dark:bg-rose-950/20 text-rose-500 font-bold rounded-xl text-xs">
                    Currently Sold Out
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 font-bold rounded-xl text-xs">
                    {product.stock} units left in stock
                  </span>
                )}
              </div>
            </div>

            {/* Quantity Selector & Action row */}
            {!isOutOfStock && (
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div className="flex items-center border border-zinc-200 dark:border-zinc-700 rounded-xl bg-white dark:bg-zinc-800">
                  <button
                    onClick={() => handleQtyChange(buyQty - 1)}
                    className="p-2.5 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 font-mono font-bold text-sm text-zinc-800 dark:text-zinc-100">
                    {buyQty}
                  </span>
                  <button
                    onClick={() => handleQtyChange(buyQty + 1)}
                    className="p-2.5 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex-1 flex gap-3 min-w-[200px]">
                  <button
                    id="details-add-to-cart-btn"
                    onClick={() => onAddToCart(product, buyQty)}
                    className="flex-1 py-3 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-bold text-sm rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-4 h-4" /> Add to Cart
                  </button>
                  <button
                    id="details-buy-now-btn"
                    onClick={() => {
                      onAddToCart(product, buyQty);
                      navigate('/checkout');
                    }}
                    className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl transition-all cursor-pointer shadow-md shadow-indigo-500/10"
                  >
                    Buy It Now
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Specifications & Review Cards Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Specs Table */}
        <div className="lg:col-span-1 p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl h-fit space-y-4">
          <h4 className="text-lg font-bold font-display text-zinc-800 dark:text-zinc-100">Specifications</h4>
          <div className="divide-y divide-zinc-50 dark:divide-zinc-800 text-xs">
            {Object.entries(product.specifications).map(([key, val]) => (
              <div key={key} className="py-2.5 flex items-center justify-between">
                <span className="text-zinc-400 font-medium">{key}</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200 text-right max-w-[160px]">{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="lg:col-span-2 space-y-6">
          <h4 className="text-lg font-bold font-display text-zinc-800 dark:text-zinc-100">Customer Evaluations</h4>

          {/* New Review Writer */}
          <form id="new-review-form" onSubmit={handleSubmitReview} className="p-5 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl space-y-4">
            <h5 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Share Your Experience</h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Your Name</label>
                <input
                  id="review-name"
                  type="text"
                  placeholder="e.g. Liam Sterling"
                  value={newReviewer}
                  onChange={(e) => setNewReviewer(e.target.value)}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs focus:outline-hidden"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Rating Star</label>
                <div className="relative">
                  <select
                    id="review-rating"
                    value={newRating}
                    onChange={(e) => setNewRating(Number(e.target.value))}
                    className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs focus:outline-hidden font-bold"
                  >
                    <option value="5">★★★★★ (5 Stars)</option>
                    <option value="4">★★★★☆ (4 Stars)</option>
                    <option value="3">★★★☆☆ (3 Stars)</option>
                    <option value="2">★★☆☆☆ (2 Stars)</option>
                    <option value="1">★☆☆☆☆ (1 Star)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Your Comment</label>
              <textarea
                id="review-comment"
                rows={3}
                placeholder="Describe soundscapes, material quality, or package transit details..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs focus:outline-hidden"
              />
            </div>

            <button
              id="submit-review-btn"
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl cursor-pointer shadow-xs"
            >
              <Send className="w-3.5 h-3.5" /> Submit Review
            </button>
          </form>

          {/* List of Reviews */}
          <div className="space-y-4">
            {product.reviews.map((rev) => (
              <div key={rev.id} className="p-5 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-bold text-sm text-zinc-800 dark:text-zinc-100">{rev.reviewerName}</h5>
                    <p className="text-[10px] text-zinc-400 font-mono mt-0.5">{rev.date}</p>
                  </div>
                  <div className="flex text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 fill-current ${
                          i < rev.rating ? 'text-amber-500' : 'text-zinc-100 dark:text-zinc-800'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
                  {rev.comment}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

// --- 4. SHOPPING CART PAGE ---
interface CartPageProps {
  cart: CartItem[];
  onUpdateQty: (pId: string, q: number) => void;
  onRemove: (pId: string) => void;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
}
const CartPage: React.FC<CartPageProps> = ({
  cart,
  onUpdateQty,
  onRemove,
  subtotal,
  tax,
  shipping,
  total
}) => {
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div id="cart-empty" className="p-16 text-center bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl max-w-xl mx-auto my-12">
        <ShoppingCart className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mx-auto mb-4 animate-bounce" />
        <h3 className="text-xl font-bold font-display text-zinc-800 dark:text-zinc-100">Your Cart is Empty</h3>
        <p className="text-zinc-500 text-xs mt-2 max-w-xs mx-auto leading-relaxed">
          Looks like you haven't added any items to your shopping cart yet. Explore our high-tech collections.
        </p>
        <button
          onClick={() => navigate('/products')}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-all cursor-pointer"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div id="cart-page" className="space-y-8">
      <div>
        <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Fulfillment Stage 1</span>
        <h1 className="text-3xl font-bold font-display text-zinc-800 dark:text-zinc-100">Your Shopping Cart</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left list of items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.product.id}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl"
            >
              {/* Product Info Block */}
              <div className="flex items-center gap-4">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-zinc-100 dark:border-zinc-800"
                />
                <div className="space-y-1">
                  <h4
                    onClick={() => navigate(`/product/${item.product.id}`)}
                    className="font-bold text-sm text-zinc-800 dark:text-zinc-100 hover:text-indigo-600 cursor-pointer"
                  >
                    {item.product.name}
                  </h4>
                  <p className="text-[10px] text-zinc-400 font-semibold uppercase tracking-wider">{item.product.category}</p>
                  <p className="text-xs text-zinc-500 font-bold font-mono">${item.product.price.toFixed(2)}</p>
                </div>
              </div>

              {/* Counter and delete controls */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-none pt-3 sm:pt-0">
                <div className="flex items-center border border-zinc-200 dark:border-zinc-700 rounded-xl bg-zinc-50 dark:bg-zinc-800">
                  <button
                    onClick={() => onUpdateQty(item.product.id, item.quantity - 1)}
                    className="p-1.5 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 font-mono font-bold text-xs text-zinc-800 dark:text-zinc-100">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
                    className="p-1.5 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-bold text-sm text-zinc-800 dark:text-zinc-100 font-mono w-20 text-right">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                  <button
                    id={`remove-cart-item-${item.product.id}`}
                    onClick={() => onRemove(item.product.id)}
                    className="p-2 text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Continues button */}
          <button
            onClick={() => navigate('/products')}
            className="text-xs text-indigo-600 dark:text-indigo-400 font-bold hover:underline cursor-pointer"
          >
            ← Continue Shopping and Add More Units
          </button>
        </div>

        {/* Right order summary */}
        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl h-fit space-y-6">
          <h3 className="font-bold font-display text-zinc-800 dark:text-zinc-100 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            Financial Ledger
          </h3>

          <div className="space-y-3.5 text-xs text-zinc-500 dark:text-zinc-400 font-semibold">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-mono text-zinc-800 dark:text-zinc-200">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Sales Tax (8%)</span>
              <span className="font-mono text-zinc-800 dark:text-zinc-200">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping Charge</span>
              <span className="font-mono text-zinc-800 dark:text-zinc-200">
                {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between border-t border-zinc-100 dark:border-zinc-800/80 pt-3 text-sm font-bold text-zinc-800 dark:text-zinc-100">
              <span>Grand Total</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400 text-base">${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            id="proceed-checkout-btn"
            onClick={() => navigate('/checkout')}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm transition-all shadow-md shadow-indigo-500/10 cursor-pointer"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

// --- 5. CHECKOUT PAGE ---
interface CheckoutPageProps {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  showToast: (m: string, t?: 'success' | 'info' | 'error') => void;
}
const CheckoutPage: React.FC<CheckoutPageProps> = ({
  cart,
  setCart,
  orders,
  setOrders,
  profile,
  setProfile,
  subtotal,
  tax,
  shipping,
  total,
  showToast
}) => {
  const navigate = useNavigate();

  // Selected Address State
  const [selectedAddrId, setSelectedAddrId] = useState<string>(profile.addresses[0]?.id || '');
  const [showNewAddrForm, setShowNewAddrForm] = useState<boolean>(false);

  // New Address Inputs
  const [fullName, setFullName] = useState<string>('');
  const [street, setStreet] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [state, setState] = useState<string>('');
  const [zip, setZip] = useState<string>('');
  const [country, setCountry] = useState<string>('United States');

  // Selected Payment Method
  const [payMethod, setPayMethod] = useState<'card' | 'paypal' | 'mobile_money' | 'bank_transfer'>('card');
  const [cardNo, setCardNo] = useState<string>('');
  const [cardExpiry, setCardExpiry] = useState<string>('');
  const [cardCvv, setCardCvv] = useState<string>('');
  const [payEmail, setPayEmail] = useState<string>('');
  const [mobileNo, setMobileNo] = useState<string>('');
  const [bankAcc, setBankAcc] = useState<string>('');

  const activeAddress = profile.addresses.find((a) => a.id === selectedAddrId) || profile.addresses[0];

  const handleAddNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !street.trim() || !city.trim() || !state.trim() || !zip.trim()) {
      showToast('Please fill out all address fields.', 'error');
      return;
    }

    const newAddr: Address = {
      id: `addr-sub-${Date.now()}`,
      fullName: fullName.trim(),
      street: street.trim(),
      city: city.trim(),
      state: state.trim(),
      zipCode: zip.trim(),
      country,
      isDefault: false
    };

    setProfile((prev) => ({
      ...prev,
      addresses: [...prev.addresses, newAddr]
    }));

    setSelectedAddrId(newAddr.id);
    setShowNewAddrForm(false);
    // Reset inputs
    setFullName('');
    setStreet('');
    setCity('');
    setState('');
    setZip('');
    showToast('Delivery address added and saved to profile!', 'success');
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) {
      showToast('Your cart is empty. Cannot place order.', 'error');
      return;
    }

    // Input verification based on selected payment method
    if (payMethod === 'card' && (!cardNo || cardNo.length < 12)) {
      showToast('Please enter a valid credit card number.', 'error');
      return;
    }
    if (payMethod === 'paypal' && !payEmail.includes('@')) {
      showToast('Please enter a valid PayPal account email.', 'error');
      return;
    }
    if (payMethod === 'mobile_money' && !mobileNo) {
      showToast('Please enter your mobile money transaction handle.', 'error');
      return;
    }
    if (payMethod === 'bank_transfer' && !bankAcc) {
      showToast('Please enter bank details for reference identification.', 'error');
      return;
    }

    // Generate Order Entry
    const orderId = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;
    const newOrder: Order = {
      id: orderId,
      date: new Date().toISOString().split('T')[0],
      items: cart,
      subtotal,
      tax,
      shipping,
      total,
      shippingAddress: activeAddress,
      paymentMethod:
        payMethod === 'card'
          ? `Visa (**** ${cardNo.slice(-4) || '4242'})`
          : payMethod === 'paypal'
          ? `PayPal (${payEmail})`
          : payMethod === 'mobile_money'
          ? `Mobile Money (${mobileNo})`
          : `Bank Wire (${bankAcc})`,
      paymentStatus: 'paid',
      deliveryStatus: 'placed',
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 5 days out
      trackingNumber: `TRK-US-${Math.floor(1000000 + Math.random() * 9000000)}`,
      courierName: 'DHL Global Express',
      transactionId: `TXN-${orderId.split('-')[1]}-${Math.floor(10000 + Math.random() * 90000)}`
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]); // Reset Cart
    showToast('Payment successful and order registered!', 'success');
    navigate(`/confirmation/${orderId}`);
  };

  return (
    <div id="checkout-page" className="space-y-8">
      <div>
        <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Fulfillment Stage 2</span>
        <h1 className="text-3xl font-bold font-display text-zinc-800 dark:text-zinc-100">Checkout Dispatch</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Form column (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* 1. SHIPPING ADDRESS */}
          <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl space-y-4">
            <h3 className="font-bold text-lg font-display text-zinc-800 dark:text-zinc-100 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-rose-500" /> Shipping Destination
            </h3>

            {/* Saved addresses options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {profile.addresses.map((addr) => (
                <div
                  key={addr.id}
                  onClick={() => setSelectedAddrId(addr.id)}
                  className={`p-4 rounded-2xl border-2 text-xs cursor-pointer transition-all ${
                    selectedAddrId === addr.id
                      ? 'border-indigo-600 bg-indigo-50/20'
                      : 'border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/25 hover:border-zinc-300'
                  }`}
                >
                  <p className="font-bold text-zinc-800 dark:text-zinc-200">{addr.fullName}</p>
                  <p className="text-zinc-500 mt-1">{addr.street}</p>
                  <p className="text-zinc-500">{addr.city}, {addr.state} {addr.zipCode}</p>
                  <p className="text-zinc-400">{addr.country}</p>
                </div>
              ))}
            </div>

            {/* Form Toggle button */}
            {!showNewAddrForm ? (
              <button
                onClick={() => setShowNewAddrForm(true)}
                className="text-xs text-indigo-600 dark:text-indigo-400 font-bold hover:underline cursor-pointer"
              >
                + Dispatch to a new address instead
              </button>
            ) : (
              <form onSubmit={handleAddNewAddress} className="border-t border-zinc-100 dark:border-zinc-800 pt-4 space-y-3.5">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">New Shipping Account</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase">Receiver Full Name</label>
                    <input
                      id="addr-fullname"
                      type="text"
                      placeholder="e.g. Sarah Jenkins"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase">Street Address</label>
                    <input
                      id="addr-street"
                      type="text"
                      placeholder="e.g. 482 Maplewood Ave"
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase">City</label>
                    <input
                      id="addr-city"
                      type="text"
                      placeholder="San Francisco"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase">State</label>
                      <input
                        id="addr-state"
                        type="text"
                        placeholder="CA"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase">ZIP Code</label>
                      <input
                        id="addr-zip"
                        type="text"
                        placeholder="94107"
                        value={zip}
                        onChange={(e) => setZip(e.target.value)}
                        className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 text-white font-bold text-xs rounded-xl cursor-pointer"
                  >
                    Save & Use Address
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowNewAddrForm(false)}
                    className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 rounded-xl font-bold text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* 2. PAYMENT METHODS (Tabs) */}
          <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl space-y-6">
            <h3 className="font-bold text-lg font-display text-zinc-800 dark:text-zinc-100 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-indigo-500" /> Transaction Gateway
            </h3>

            {/* Methods Selection Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { type: 'card', label: 'Credit Card', icon: <CreditCard className="w-4 h-4" /> },
                { type: 'paypal', label: 'PayPal', icon: <Wallet className="w-4 h-4" /> },
                { type: 'mobile_money', label: 'Mobile Money', icon: <Sparkles className="w-4 h-4" /> },
                { type: 'bank_transfer', label: 'Wire Bank', icon: <History className="w-4 h-4" /> },
              ].map((method) => (
                <button
                  key={method.type}
                  type="button"
                  onClick={() => setPayMethod(method.type as any)}
                  className={`p-3.5 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                    payMethod === method.type
                      ? 'border-indigo-600 bg-indigo-50/10 text-indigo-600 dark:text-indigo-400'
                      : 'border-zinc-100 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:border-zinc-200'
                  }`}
                >
                  {method.icon}
                  {method.label}
                </button>
              ))}
            </div>

            {/* Methods form wrappers */}
            <div className="p-5 bg-zinc-50 dark:bg-zinc-800/25 border border-zinc-100 dark:border-zinc-800 rounded-2xl">
              {payMethod === 'card' && (
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Credit Card Credentials</h4>
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-zinc-400 block uppercase">Card Number</label>
                      <div className="relative">
                        <input
                          id="pay-cardno"
                          type="text"
                          placeholder="4111 2222 3333 4242"
                          value={cardNo}
                          onChange={(e) => setCardNo(e.target.value)}
                          className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs"
                        />
                        <CreditCard className="w-4 h-4 text-zinc-400 absolute right-3 top-2.5" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-400 block uppercase">Expiry Date</label>
                        <input
                          id="pay-expiry"
                          type="text"
                          placeholder="MM/YY"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-400 block uppercase">CVV</label>
                        <input
                          id="pay-cvv"
                          type="password"
                          placeholder="***"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {payMethod === 'paypal' && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">PayPal Account Handle</h4>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 block uppercase">PayPal Email</label>
                    <input
                      id="pay-email"
                      type="email"
                      placeholder="e.g. s.jenkins@example.com"
                      value={payEmail}
                      onChange={(e) => setPayEmail(e.target.value)}
                      className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs"
                    />
                  </div>
                </div>
              )}

              {payMethod === 'mobile_money' && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Mobile Wallet</h4>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 block uppercase">Registered Mobile Number</label>
                    <input
                      id="pay-mobileno"
                      type="text"
                      placeholder="e.g. +1 (555) 019-2834"
                      value={mobileNo}
                      onChange={(e) => setMobileNo(e.target.value)}
                      className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs"
                    />
                  </div>
                </div>
              )}

              {payMethod === 'bank_transfer' && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Reference Identification Account</h4>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 block uppercase">Your Bank Account Number</label>
                    <input
                      id="pay-bankacc"
                      type="text"
                      placeholder="e.g. IBAN / routing sequence..."
                      value={bankAcc}
                      onChange={(e) => setBankAcc(e.target.value)}
                      className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Cart Review Summary column */}
        <div className="space-y-6">
          <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl space-y-4">
            <h3 className="font-bold font-display text-zinc-800 dark:text-zinc-100 pb-3 border-b border-zinc-100 dark:border-zinc-800">
              Order Review
            </h3>

            {/* List of items being checked out */}
            <div className="divide-y divide-zinc-50 dark:divide-zinc-800/50 max-h-48 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.product.id} className="py-2.5 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 line-clamp-1">{item.product.name}</span>
                    <span className="text-zinc-400 mt-0.5">Qty: {item.quantity}</span>
                  </div>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200 font-mono">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Price breakdown */}
            <div className="space-y-3 text-xs border-t border-zinc-100 dark:border-zinc-800 pt-3">
              <div className="flex justify-between">
                <span className="text-zinc-500">Subtotal</span>
                <span className="font-mono text-zinc-800 dark:text-zinc-200">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Sales Tax (8%)</span>
                <span className="font-mono text-zinc-800 dark:text-zinc-200">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Shipping</span>
                <span className="font-mono text-zinc-800 dark:text-zinc-200">
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-zinc-100 dark:border-zinc-800 pt-2 font-bold text-sm text-zinc-800 dark:text-zinc-100">
                <span>Grand Total</span>
                <span className="font-mono text-indigo-600 dark:text-indigo-400">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              id="confirm-checkout-btn"
              onClick={handlePlaceOrder}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm transition-all shadow-md shadow-indigo-500/10 cursor-pointer flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" /> Authorize & Pay ${total.toFixed(2)}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

// --- 6. ORDER CONFIRMATION PAGE ---
const OrderConfirmationPage: React.FC<{ orders: Order[] }> = ({ orders }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const currentOrder = orders.find((o) => o.id === id);

  if (!currentOrder) {
    return (
      <div className="p-8 text-center bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl max-w-xl mx-auto my-12">
        <AlertTriangle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold font-display text-zinc-800 dark:text-zinc-100">Invoice Missing</h3>
        <p className="text-zinc-500 mt-2">Could not locate registered checkout details.</p>
        <button onClick={() => navigate('/')} className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-medium transition-all">
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div id="order-confirmation-page" className="max-w-2xl mx-auto space-y-8 py-6 text-center">
      {/* Visual Success Ring */}
      <div className="flex flex-col items-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border-4 border-emerald-100/20">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold font-display text-zinc-800 dark:text-zinc-100">Transaction Authorized!</h1>
        <p className="text-sm text-zinc-500 max-w-md leading-relaxed">
          Your order has been safely placed. Payment was validated and receipt has been logged.
        </p>
      </div>

      {/* Summary Box */}
      <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl text-left space-y-4">
        <h3 className="font-bold text-zinc-800 dark:text-zinc-100 border-b border-zinc-50 dark:border-zinc-800 pb-3 font-display">
          Order Credentials
        </h3>

        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <span className="text-zinc-400 font-medium">Order Number</span>
            <p className="font-mono font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">{currentOrder.id}</p>
          </div>
          <div>
            <span className="text-zinc-400 font-medium">Tracking Number</span>
            <p className="font-mono font-bold text-zinc-800 dark:text-zinc-200 mt-0.5">{currentOrder.trackingNumber}</p>
          </div>
          <div>
            <span className="text-zinc-400 font-medium">Estimated Delivery</span>
            <p className="font-semibold text-zinc-800 dark:text-zinc-200 mt-0.5">{currentOrder.estimatedDelivery}</p>
          </div>
          <div>
            <span className="text-zinc-400 font-medium">Total Amount Paid</span>
            <p className="font-bold text-zinc-800 dark:text-zinc-200 mt-0.5">${currentOrder.total.toFixed(2)}</p>
          </div>
        </div>

        {/* Display purchased list */}
        <div className="border-t border-zinc-50 dark:border-zinc-800/80 pt-4 space-y-2 text-xs">
          <span className="text-zinc-400 font-medium block">Purchased Systems</span>
          {currentOrder.items.map((item) => (
            <div key={item.product.id} className="flex justify-between items-center py-1">
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                {item.product.name} <span className="text-zinc-400">x{item.quantity}</span>
              </span>
              <span className="font-mono text-zinc-500">${(item.product.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation redirects */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={() => navigate(`/track/${currentOrder.id}`)}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm transition-all shadow-md shadow-indigo-500/10 cursor-pointer"
        >
          Track Shipment Timeline
        </button>
        <button
          onClick={() => navigate('/products')}
          className="px-6 py-3 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-200 rounded-xl font-bold text-sm transition-all cursor-pointer"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

// --- 7. MY ORDERS DIRECTORY ---
interface MyOrdersPageProps {
  orders: Order[];
  onTrackOrder: (id: string) => void;
  onViewReceipt: (id: string) => void;
}
const MyOrdersPage: React.FC<MyOrdersPageProps> = ({
  orders,
  onTrackOrder,
  onViewReceipt
}) => {
  return (
    <div id="my-orders-page" className="space-y-8">
      <div>
        <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Order Administration</span>
        <h1 className="text-3xl font-bold font-display text-zinc-800 dark:text-zinc-100">Fulfillment Directory</h1>
      </div>

      {orders.length === 0 ? (
        <div className="p-16 text-center bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl">
          <History className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mx-auto mb-4 animate-spin" />
          <h4 className="text-lg font-bold font-display text-zinc-800 dark:text-zinc-100">No Orders Registered</h4>
          <p className="text-zinc-500 text-xs mt-2">All previous checkout and active delivery orders will list here.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((o) => (
            <div
              key={o.id}
              className="p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl space-y-6 shadow-xs hover:shadow-md transition-shadow"
            >
              {/* Top summary row */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800/80 pb-4">
                <div className="flex items-center gap-4">
                  <div>
                    <span className="text-[10px] text-zinc-400 font-bold block uppercase">Order Number</span>
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 text-sm">{o.id}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-400 font-bold block uppercase">Date Placed</span>
                    <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">{o.date}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-400 font-bold block uppercase">Grand Total</span>
                    <span className="text-xs font-bold font-mono text-zinc-800 dark:text-zinc-200">${o.total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex gap-2">
                  <span className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold rounded-lg border border-emerald-100/20">
                    Paid
                  </span>
                  <span className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-700 dark:text-indigo-400 text-[10px] font-bold rounded-lg uppercase">
                    {o.deliveryStatus.replace(/_/g, ' ')}
                  </span>
                </div>
              </div>

              {/* Items row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                {/* Product miniatures */}
                <div className="md:col-span-2 space-y-3">
                  {o.items.map((item) => (
                    <div key={item.product.id} className="flex items-center gap-3">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-12 h-12 rounded-xl object-cover border border-zinc-100 dark:border-zinc-800"
                      />
                      <div>
                        <p className="text-xs font-bold text-zinc-800 dark:text-zinc-100">{item.product.name}</p>
                        <p className="text-[10px] text-zinc-400">Qty: {item.quantity} • Category: {item.product.category}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Navigation actions */}
                <div className="flex gap-3 justify-end">
                  <button
                    id={`track-btn-${o.id}`}
                    onClick={() => onTrackOrder(o.id)}
                    className="px-4 py-2 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Track Progress
                  </button>
                  <button
                    id={`receipt-btn-${o.id}`}
                    onClick={() => onViewReceipt(o.id)}
                    className="px-4 py-2 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-850 dark:text-zinc-300 text-zinc-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    View Receipt
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// --- 8. RECEIPTS DIRECTORY PAGE ---
interface ReceiptsDirectoryPageProps {
  orders: Order[];
  onViewReceipt: (id: string) => void;
}
const ReceiptsDirectoryPage: React.FC<ReceiptsDirectoryPageProps> = ({ orders, onViewReceipt }) => {
  return (
    <div id="receipts-directory-page" className="space-y-8">
      <div>
        <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Invoices Directory</span>
        <h1 className="text-3xl font-bold font-display text-zinc-800 dark:text-zinc-100">Tax Invoices</h1>
      </div>

      <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl space-y-4">
        {orders.length === 0 ? (
          <p className="text-sm text-zinc-400 text-center py-6">No paid transaction receipts found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-zinc-100 dark:border-zinc-800 text-zinc-400 font-medium">
                  <th className="py-3 px-4">Receipt ID</th>
                  <th className="py-3 px-4">Transaction Reference</th>
                  <th className="py-3 px-4">Purchase Date</th>
                  <th className="py-3 px-4">Tax Paid</th>
                  <th className="py-3 px-4">Grand Total</th>
                  <th className="py-3 px-4 text-right">Invoices</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50 dark:divide-zinc-800/50 text-zinc-700 dark:text-zinc-300">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20">
                    <td className="py-4 px-4 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      INV-{o.id.split('-')[1] || o.id}
                    </td>
                    <td className="py-4 px-4 font-mono text-xs text-zinc-500">{o.transactionId}</td>
                    <td className="py-4 px-4 text-xs font-medium">{o.date}</td>
                    <td className="py-4 px-4 font-mono text-xs">${o.tax.toFixed(2)}</td>
                    <td className="py-4 px-4 font-semibold text-zinc-800 dark:text-zinc-100">${o.total.toFixed(2)}</td>
                    <td className="py-4 px-4 text-right">
                      <button
                        onClick={() => onViewReceipt(o.id)}
                        className="px-3 py-1.5 bg-zinc-50 hover:bg-indigo-50 dark:bg-zinc-800 hover:text-indigo-600 text-xs font-bold rounded-lg transition-all cursor-pointer"
                      >
                        View & Print
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

// --- 9. PROFILE PAGE ---
interface ProfilePageProps {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  orders: Order[];
  showToast: (m: string, t?: 'success' | 'info' | 'error') => void;
}
const ProfilePage: React.FC<ProfilePageProps> = ({
  profile,
  setProfile,
  orders,
  showToast
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'profile' | 'addresses' | 'payments'>('profile');

  // Profile fields editing
  const [userName, setUserName] = useState<string>(profile.name);
  const [userEmail, setUserEmail] = useState<string>(profile.email);
  const [userPhone, setUserPhone] = useState<string>(profile.phone);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile((prev) => ({
      ...prev,
      name: userName,
      email: userEmail,
      phone: userPhone
    }));
    showToast('Personal profile information has been updated!', 'success');
  };

  const handleDeleteAddress = (id: string) => {
    if (profile.addresses.length <= 1) {
      showToast('You must keep at least one primary shipping address.', 'error');
      return;
    }
    setProfile((prev) => ({
      ...prev,
      addresses: prev.addresses.filter((a) => a.id !== id)
    }));
    showToast('Shipping address deleted from account.', 'info');
  };

  return (
    <div id="profile-page" className="space-y-8">
      <div>
        <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Account Registry</span>
        <h1 className="text-3xl font-bold font-display text-zinc-800 dark:text-zinc-100">User Profile</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left column options tabs */}
        <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl h-fit space-y-4">
          <div className="flex flex-col gap-1">
            <button
              onClick={() => setActiveSubTab('profile')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold text-left transition-all cursor-pointer ${
                activeSubTab === 'profile'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800'
              }`}
            >
              Personal Details
            </button>
            <button
              onClick={() => setActiveSubTab('addresses')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold text-left transition-all cursor-pointer ${
                activeSubTab === 'addresses'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800'
              }`}
            >
              Saved Addresses ({profile.addresses.length})
            </button>
            <button
              onClick={() => setActiveSubTab('payments')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold text-left transition-all cursor-pointer ${
                activeSubTab === 'payments'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800'
              }`}
            >
              Saved Payment Methods ({profile.paymentMethods.length})
            </button>
          </div>
        </div>

        {/* Right sub-view panels */}
        <div className="lg:col-span-3">
          
          {/* PROFILE FORM */}
          {activeSubTab === 'profile' && (
            <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl space-y-6">
              <div className="flex items-center gap-4 border-b border-zinc-50 dark:border-zinc-800 pb-5">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-indigo-600"
                />
                <div>
                  <h3 className="font-bold text-lg font-display text-zinc-800 dark:text-zinc-100">{profile.name}</h3>
                  <p className="text-xs text-zinc-400">SARAH_JENKINS_PREMIUM_ACCOUNT_MEMBER</p>
                </div>
              </div>

              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase">Your Display Name</label>
                    <input
                      id="profile-name"
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-800 dark:text-zinc-200 focus:outline-hidden"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase">Email Address</label>
                    <input
                      id="profile-email"
                      type="email"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-800 dark:text-zinc-200 focus:outline-hidden"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase">Mobile Number</label>
                    <input
                      id="profile-phone"
                      type="text"
                      value={userPhone}
                      onChange={(e) => setUserPhone(e.target.value)}
                      className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-800 dark:text-zinc-200 focus:outline-hidden"
                    />
                  </div>
                </div>

                <button
                  id="profile-save-btn"
                  type="submit"
                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs cursor-pointer shadow-xs"
                >
                  Save Profile Changes
                </button>
              </form>
            </div>
          )}

          {/* ADDRESS LISTING */}
          {activeSubTab === 'addresses' && (
            <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl space-y-4">
              <h3 className="font-bold text-lg font-display text-zinc-800 dark:text-zinc-100 pb-3 border-b border-zinc-50 dark:border-zinc-800">
                Registered Addresses
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {profile.addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/30 dark:bg-zinc-800/20 text-xs flex flex-col justify-between h-40"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-zinc-800 dark:text-zinc-200">{addr.fullName}</p>
                        {addr.isDefault && (
                          <span className="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-extrabold rounded text-[9px] uppercase tracking-wider">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-zinc-500 mt-2">{addr.street}</p>
                      <p className="text-zinc-500">{addr.city}, {addr.state} {addr.zipCode}</p>
                      <p className="text-zinc-400">{addr.country}</p>
                    </div>

                    <button
                      id={`delete-address-${addr.id}`}
                      onClick={() => handleDeleteAddress(addr.id)}
                      className="text-rose-500 hover:underline font-bold text-left pt-2 border-t border-zinc-100 dark:border-zinc-800/80 cursor-pointer"
                    >
                      Remove Address
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PAYMENT METHODS */}
          {activeSubTab === 'payments' && (
            <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl space-y-4">
              <h3 className="font-bold text-lg font-display text-zinc-800 dark:text-zinc-100 pb-3 border-b border-zinc-50 dark:border-zinc-800">
                Transaction Authorizations
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {profile.paymentMethods.map((pm) => (
                  <div
                    key={pm.id}
                    className="p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/30 dark:bg-zinc-800/20 text-xs flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-xl">
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-zinc-800 dark:text-zinc-200">{pm.providerName}</p>
                        <p className="text-zinc-400 font-mono mt-0.5">{pm.details}</p>
                      </div>
                    </div>

                    {pm.isDefault && (
                      <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 font-bold rounded text-[9px] uppercase tracking-wider">
                        Default
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

// ==========================================
// --- WRAPPER COMPONENTS FOR PARAMETERS ---
// ==========================================
function OrderTrackerWrapper({
  orders,
  onAdvanceStatus
}: {
  orders: Order[];
  onAdvanceStatus: (orderId: string, currentStatus: DeliveryStatus) => void;
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const order = orders.find((o) => o.id === id);
  return (
    <OrderTracker
      order={order}
      onBackToOrders={() => navigate('/orders')}
      onAdvanceStatus={onAdvanceStatus}
    />
  );
}

function ReceiptViewWrapper({
  orders,
  showToast
}: {
  orders: Order[];
  showToast: (m: string, t?: 'success' | 'info' | 'error') => void;
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const order = orders.find((o) => o.id === id);
  return (
    <ReceiptView
      order={order}
      onBackToDashboard={() => navigate('/dashboard')}
      onDownloadToast={() => showToast('Receipt PDF downloaded successfully!', 'success')}
    />
  );
}
