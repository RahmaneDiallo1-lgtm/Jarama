/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  X, 
  Phone, 
  MapPin, 
  User, 
  ChevronRight, 
  ArrowLeft, 
  MessageCircle,
  Menu,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';
import { Product, OrderData } from './types';
import { PRODUCTS, SELLER_WHATSAPP } from './constants';

// --- Components ---

const Navbar = ({ onNavigate, currentView }: { onNavigate: (view: string) => void, currentView: string }) => (
  <nav className="sticky top-0 z-40 glass shadow-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <div 
          className="flex-shrink-0 flex items-center cursor-pointer" 
          onClick={() => onNavigate('home')}
        >
          <span className="text-2xl font-serif font-bold tracking-widest text-stone-900">JAARAMA</span>
        </div>
        <div className="hidden md:flex space-x-8">
          <button 
            onClick={() => onNavigate('home')}
            className={`text-sm font-medium transition-colors ${currentView === 'home' ? 'text-stone-900 border-b-2 border-stone-900' : 'text-stone-500 hover:text-stone-900'}`}
          >
            Accueil
          </button>
          <button 
            onClick={() => onNavigate('shop')}
            className={`text-sm font-medium transition-colors ${currentView === 'shop' ? 'text-stone-900 border-b-2 border-stone-900' : 'text-stone-500 hover:text-stone-900'}`}
          >
            Boutique
          </button>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => onNavigate('shop')}
            className="p-2 rounded-full hover:bg-stone-100 transition-colors"
          >
            <ShoppingBag className="w-5 h-5 text-stone-700" />
          </button>
          <button className="md:hidden p-2 rounded-full hover:bg-stone-100">
            <Menu className="w-5 h-5 text-stone-700" />
          </button>
        </div>
      </div>
    </div>
  </nav>
);

const Footer = () => (
  <footer className="bg-stone-900 text-stone-300 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-serif font-bold text-white mb-4 tracking-widest">JAARAMA</h3>
          <p className="text-sm leading-relaxed">
            Votre destination pour l'élégance et l'artisanat de qualité. 
            Nous célébrons la culture à travers des produits uniques.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4" /> +221 77 000 00 00
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4" /> Dakar, Sénégal
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Suivez-nous</h4>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-stone-800 text-center text-xs">
        &copy; {new Date().getFullYear()} JAARAMA. Tous droits réservés.
      </div>
    </div>
  </footer>
);

const OrderModal = ({ product, onClose }: { product: Product, onClose: () => void }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    paymentMethod: 'Wave' as 'Wave' | 'Orange Money'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `*Nouvelle Commande JAARAMA*%0A%0A` +
      `*Client:* ${formData.name}%0A` +
      `*Téléphone:* ${formData.phone}%0A` +
      `*Adresse:* ${formData.address}%0A` +
      `*Produit:* ${product.name}%0A` +
      `*Prix:* ${product.price.toLocaleString()} FCFA%0A` +
      `*Paiement:* ${formData.paymentMethod}%0A%0A` +
      `_Envoyé depuis le site JAARAMA_`;

    window.open(`https://wa.me/${SELLER_WHATSAPP}?text=${message}`, '_blank');
    onClose();
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
      >
        <div className="p-6 border-b border-stone-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-stone-900">Finaliser ma commande</h3>
          <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="flex items-center gap-4 p-3 bg-stone-50 rounded-xl mb-4">
            <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-lg" />
            <div>
              <p className="text-sm font-bold text-stone-900">{product.name}</p>
              <p className="text-sm text-stone-500">{product.price.toLocaleString()} FCFA</p>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Nom complet</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input 
                required
                type="text"
                placeholder="Votre nom"
                className="w-full pl-10 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-stone-900 focus:border-transparent outline-none transition-all"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Téléphone</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input 
                required
                type="tel"
                placeholder="Votre numéro"
                className="w-full pl-10 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-stone-900 focus:border-transparent outline-none transition-all"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Adresse de livraison</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input 
                required
                type="text"
                placeholder="Votre adresse"
                className="w-full pl-10 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-stone-900 focus:border-transparent outline-none transition-all"
                value={formData.address}
                onChange={e => setFormData({...formData, address: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Mode de paiement</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData({...formData, paymentMethod: 'Wave'})}
                className={`py-2 px-4 rounded-xl border text-sm font-medium transition-all ${formData.paymentMethod === 'Wave' ? 'bg-stone-900 text-white border-stone-900' : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'}`}
              >
                Wave
              </button>
              <button
                type="button"
                onClick={() => setFormData({...formData, paymentMethod: 'Orange Money'})}
                className={`py-2 px-4 rounded-xl border text-sm font-medium transition-all ${formData.paymentMethod === 'Orange Money' ? 'bg-stone-900 text-white border-stone-900' : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'}`}
              >
                Orange Money
              </button>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-stone-900 text-white rounded-xl font-bold hover:bg-stone-800 transition-all flex items-center justify-center gap-2 mt-4"
          >
            Confirmer sur WhatsApp
            <ChevronRight className="w-4 h-4" />
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
};

// --- Views ---

const HomeView = ({ onNavigate }: { onNavigate: (view: string) => void }) => (
  <div className="space-y-20 pb-20">
    {/* Hero Section */}
    <section className="relative h-[80vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" 
          alt="Hero" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 tracking-tight">
            L'élégance à votre <br /> <span className="italic">portée.</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-lg text-stone-200">
            Découvrez notre collection exclusive de pièces artisanales conçues pour sublimer votre quotidien.
          </p>
          <button 
            onClick={() => onNavigate('shop')}
            className="px-8 py-4 bg-white text-stone-900 rounded-full font-bold hover:bg-stone-100 transition-all flex items-center gap-2"
          >
            Découvrir la boutique
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>

    {/* Featured Products */}
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-xs font-bold text-stone-400 uppercase tracking-[0.2em] mb-2">Sélection</h2>
          <h3 className="text-3xl font-serif font-bold">Produits Vedettes</h3>
        </div>
        <button 
          onClick={() => onNavigate('shop')}
          className="text-sm font-bold border-b-2 border-stone-900 pb-1 hover:text-stone-600 hover:border-stone-600 transition-all"
        >
          Voir tout
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {PRODUCTS.slice(0, 3).map((product) => (
          <motion.div 
            key={product.id}
            whileHover={{ y: -10 }}
            className="group cursor-pointer"
            onClick={() => onNavigate(`product-${product.id}`)}
          >
            <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-4 bg-stone-200">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <h4 className="text-lg font-bold text-stone-900">{product.name}</h4>
            <p className="text-stone-500 text-sm mb-2">{product.category}</p>
            <p className="font-bold text-stone-900">{product.price.toLocaleString()} FCFA</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* About Section */}
    <section className="bg-stone-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="rounded-3xl overflow-hidden aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=1000" 
              alt="Artisanat" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-xs font-bold text-stone-400 uppercase tracking-[0.2em]">Notre Histoire</h2>
            <h3 className="text-4xl font-serif font-bold leading-tight">L'art de la création <br /> <span className="italic">authentique.</span></h3>
            <p className="text-stone-600 leading-relaxed">
              JAARAMA est né d'une passion pour l'artisanat local et le désir de partager des créations uniques avec le monde. Chaque pièce de notre collection est sélectionnée avec soin pour sa qualité, son design et son histoire.
            </p>
            <p className="text-stone-600 leading-relaxed">
              Nous travaillons main dans la main avec des artisans talentueux pour vous offrir le meilleur de la mode et des accessoires contemporains.
            </p>
            <div className="pt-4">
              <button 
                onClick={() => onNavigate('shop')}
                className="px-8 py-4 bg-stone-900 text-white rounded-full font-bold hover:bg-stone-800 transition-all"
              >
                En savoir plus
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

const ShopView = ({ onNavigate }: { onNavigate: (view: string) => void }) => {
  const [filter, setFilter] = useState('Tous');
  const categories = ['Tous', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];
  
  const filteredProducts = filter === 'Tous' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-serif font-bold">Notre Boutique</h1>
        <p className="text-stone-500 max-w-2xl mx-auto">
          Explorez notre sélection complète et trouvez la pièce qui vous correspond.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${filter === cat ? 'bg-stone-900 text-white' : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-400'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredProducts.map((product) => (
          <motion.div 
            layout
            key={product.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="group"
          >
            <div 
              className="aspect-[4/5] overflow-hidden rounded-2xl mb-4 bg-stone-200 cursor-pointer relative"
              onClick={() => onNavigate(`product-${product.id}`)}
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-white text-stone-900 px-6 py-2 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform">
                  Voir détails
                </span>
              </div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-lg font-bold text-stone-900">{product.name}</h4>
                <p className="text-stone-500 text-sm">{product.category}</p>
              </div>
              <p className="font-bold text-stone-900">{product.price.toLocaleString()} FCFA</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const ProductDetailView = ({ productId, onNavigate, onOrder }: { productId: string, onNavigate: (view: string) => void, onOrder: (product: Product) => void }) => {
  const product = PRODUCTS.find(p => p.id === productId);
  
  if (!product) return <div>Produit non trouvé</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={() => onNavigate('shop')}
        className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors mb-8 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Retour à la boutique
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-3xl overflow-hidden aspect-[4/5]"
        >
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div>
            <p className="text-xs font-bold text-stone-400 uppercase tracking-[0.2em] mb-2">{product.category}</p>
            <h1 className="text-4xl font-serif font-bold mb-4">{product.name}</h1>
            <p className="text-2xl font-bold text-stone-900">{product.price.toLocaleString()} FCFA</p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-stone-500">Description</h3>
            <p className="text-stone-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="pt-8 border-t border-stone-100">
            <button 
              onClick={() => onOrder(product)}
              className="w-full py-5 bg-stone-900 text-white rounded-2xl font-bold hover:bg-stone-800 transition-all flex items-center justify-center gap-3 shadow-lg shadow-stone-200"
            >
              Commander maintenant
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-100">
              <p className="text-xs font-bold text-stone-400 uppercase mb-1">Livraison</p>
              <p className="text-sm text-stone-700">Rapide à Dakar & partout</p>
            </div>
            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-100">
              <p className="text-xs font-bold text-stone-400 uppercase mb-1">Paiement</p>
              <p className="text-sm text-stone-700">Wave & Orange Money</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const handleOrder = (product: Product) => {
    setSelectedProduct(product);
    setIsOrderModalOpen(true);
  };

  const renderView = () => {
    if (currentView === 'home') return <HomeView onNavigate={setCurrentView} />;
    if (currentView === 'shop') return <ShopView onNavigate={setCurrentView} />;
    if (currentView.startsWith('product-')) {
      const id = currentView.split('-')[1];
      return <ProductDetailView productId={id} onNavigate={setCurrentView} onOrder={handleOrder} />;
    }
    return <HomeView onNavigate={setCurrentView} />;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onNavigate={setCurrentView} currentView={currentView} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      {/* WhatsApp Floating Button */}
      <a 
        href={`https://wa.me/${SELLER_WHATSAPP}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all hover:scale-110 active:scale-95 group"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute right-full mr-3 bg-white text-stone-900 px-3 py-1 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg border border-stone-100">
          Contactez-nous
        </span>
      </a>

      {/* Order Modal */}
      <AnimatePresence>
        {isOrderModalOpen && selectedProduct && (
          <OrderModal 
            product={selectedProduct} 
            onClose={() => setIsOrderModalOpen(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
