import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Layout, Search, Filter, ShoppingBag, Eye, Copy, ArrowRight, Loader2, Sparkles, Star } from 'lucide-react';
import { generateSourceCode } from '../utils/siteGenerator';
import { useNavigate } from 'react-router-dom';

const Marketplace = () => {
  const [websites, setWebsites] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const categories = ['All', 'Business', 'Portfolio', 'Landing Page', 'E-commerce', 'Creative'];

  useEffect(() => {
    fetchMarketplaceWebsites();
  }, []);

  const fetchMarketplaceWebsites = async () => {
    try {
      const response = await axios.get('/api/websites/marketplace');
      setWebsites(response.data);
    } catch (error) {
      console.error('Error fetching marketplace:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClone = async (id) => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` },
      };
      const response = await axios.post(`/api/websites/${id}/clone`, {}, config);
      navigate(`/editor/${response.data._id}`);
    } catch (error) {
       console.error('Error cloning website:', error);
       alert('Failed to clone website. Please try again.');
    }
  };

  const handlePreview = (website) => {
    const html = generateSourceCode(website);
    const newWindow = window.open();
    newWindow.document.write(html);
    newWindow.document.close();
  };

  const filteredWebsites = websites.filter(site => {
    const matchesSearch = site.businessName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         site.businessType.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || site.businessType === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
        <div className="max-w-2xl text-center md:text-left">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black mb-6 leading-tight"
          >
            Design <span className="text-gradient">Marketplace</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-dark-400"
          >
            Explore, clone, and deploy professional website templates created by the community.
          </motion.p>
        </div>
        
        <div className="flex flex-col gap-4 w-full md:w-auto">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500 group-focus-within:text-primary-500 transition-colors" />
            <input 
              type="text"
              placeholder="Search designs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-80 bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 outline-none focus:border-primary-500 transition-all text-sm"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide md:justify-end">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  selectedCategory === cat 
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/20' 
                  : 'bg-white/5 text-dark-400 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-40 gap-4">
          <Loader2 className="w-12 h-12 text-primary-500 animate-spin" />
          <p className="text-dark-400 font-bold uppercase tracking-[0.3em] text-xs">Loading marketplace...</p>
        </div>
      ) : filteredWebsites.length === 0 ? (
        <div className="text-center py-40 glass rounded-[40px] border-dashed border-2 border-white/10">
          <Layout className="w-20 h-20 text-dark-500 mx-auto mb-6 opacity-20" />
          <h2 className="text-2xl font-bold mb-2">No designs found</h2>
          <p className="text-dark-400">Try adjusting your filters or search query.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredWebsites.map((site, index) => (
              <motion.div
                layout
                key={site._id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.05 }}
                className="glass rounded-[40px] overflow-hidden group hover:border-primary-500/30 transition-all flex flex-col hover:shadow-2xl hover:shadow-primary-500/5"
              >
                {/* Site Preview Image/Icon Area */}
                <div className="aspect-video bg-[#0f0f0f] flex items-center justify-center border-b border-white/10 group-hover:bg-white/5 transition-colors relative overflow-hidden">
                   <Layout className="w-16 h-16 text-white/5 group-hover:scale-110 transition-transform duration-700" />
                   <div className="absolute top-6 right-6">
                      <div className="px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-black/80 backdrop-blur-md border border-white/10 text-white flex items-center gap-2">
                        <Sparkles className="w-3 h-3 text-primary-400" />
                        AI GENERATED
                      </div>
                   </div>
                   
                   {/* Hover Overlay */}
                   <div className="absolute inset-0 bg-primary-600/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                      <button 
                        onClick={() => handlePreview(site)}
                        className="w-12 h-12 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-xl hover:scale-110 transition-all"
                        title="Quick Preview"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                   </div>
                </div>

                {/* Info Area */}
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-black mb-1 group-hover:text-primary-400 transition-colors">{site.businessName}</h3>
                      <div className="text-xs font-bold text-dark-500 uppercase tracking-widest">{site.businessType}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black text-white">
                        {site.price === 0 || !site.price ? 'FREE' : `$${site.price}`}
                      </div>
                      <div className="text-[10px] font-bold text-green-500 tracking-widest">ONE-TIME</div>
                    </div>
                  </div>

                  <p className="text-sm text-dark-400 mb-8 line-clamp-2 leading-relaxed">
                    {site.description || 'A stunning, high-performance website template optimized for growth and modern user experiences.'}
                  </p>

                  {/* Actions */}
                  <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex -space-x-2">
                         {[1,2,3].map(i => (
                           <div key={i} className="w-7 h-7 rounded-full bg-dark-800 border-2 border-dark-900 flex items-center justify-center text-[8px] font-black">
                              {String.fromCharCode(64 + i)}
                           </div>
                         ))}
                      </div>
                      <span className="text-[10px] font-bold text-dark-500 uppercase tracking-widest">4.8 (120+)</span>
                    </div>
                    
                    <button 
                      onClick={() => handleClone(site._id)}
                      className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-slate-950 hover:bg-primary-500 hover:text-white font-black text-xs uppercase tracking-widest transition-all shadow-lg active:scale-95"
                    >
                      <Copy className="w-4 h-4" />
                      Use Template
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default Marketplace;
