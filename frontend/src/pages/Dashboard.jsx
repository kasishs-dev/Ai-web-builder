import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Layout as LayoutIcon, Globe, Trash2, ExternalLink, Loader2, Sparkles, Wand2, Download, Eye } from 'lucide-react';
import AiPrompt from '../components/AiPrompt';
import { generateSourceCode } from '../utils/siteGenerator';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [websites, setWebsites] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showPrompt, setShowPrompt] = useState(false);

  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    fetchWebsites();
  }, []);

  const fetchWebsites = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await axios.get('/api/websites', config);
      setWebsites(response.data);
    } catch (error) {
      console.error('Error fetching websites:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteWebsite = async (id) => {
    if (!window.confirm('Are you sure you want to delete this website?')) return;

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      await axios.delete(`/api/websites/${id}`, config);
      setWebsites(websites.filter((w) => w._id !== id));
    } catch (error) {
      console.error('Error deleting website:', error);
    }
  };

  const onWebsiteGenerated = (newWebsite) => {
    setWebsites([newWebsite, ...websites]);
    setShowPrompt(false);
  };

  const handleDownload = (website) => {
    const html = generateSourceCode(website);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${website.businessName.replace(/\s+/g, '-').toLowerCase()}-website.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePreview = (website) => {
    const html = generateSourceCode(website);
    const newWindow = window.open();
    newWindow.document.write(html);
    newWindow.document.close();
  };

  return (
    <div className="pt-28 pb-12 px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-4xl font-bold mb-2">My Websites</h1>
          <p className="text-dark-400">Manage and create your AI-powered sites</p>
        </div>
        <button
          onClick={() => setShowPrompt(true)}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary-600 hover:bg-primary-500 text-white font-bold transition-all shadow-lg shadow-primary-500/20"
        >
          <Plus className="w-5 h-5" />
          <span>Create New</span>
        </button>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <Loader2 className="w-10 h-10 text-primary-500 animate-spin" />
          <p className="text-dark-400">Loading your projects...</p>
        </div>
      ) : websites.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {websites.map((website) => (
            <motion.div
              layout
              key={website._id}
              onClick={() => navigate(`/editor/${website._id}`)}
              className="glass rounded-3xl overflow-hidden group hover:border-primary-500/30 transition-all flex flex-col cursor-pointer hover:shadow-2xl hover:shadow-primary-500/10 active:scale-[0.98]"
            >
              <div className="aspect-video bg-white/5 flex items-center justify-center border-b border-white/10 group-hover:bg-white/10 transition-colors relative">
                <LayoutIcon className="w-12 h-12 text-white/20 group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-black/60 border border-white/10 text-white">
                  {website.businessType}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                   <span className="text-xs font-bold text-white/80">Click to edit design</span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-xl font-black">{website.businessName}</h3>
                  <div className="flex items-center gap-1">
                     <div className="w-2 h-2 rounded-full bg-green-500" />
                     <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">Free</span>
                  </div>
                </div>
                <p className="text-sm text-dark-400 mb-6 line-clamp-2">{website.description || 'Professional AI generated website template.'}</p>

                <div className="mt-auto flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={(e) => { e.stopPropagation(); handlePreview(website); }}
                      className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-dark-400 hover:text-white transition-all"
                      title="Open Preview"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleDownload(website); }}
                      className="p-2.5 rounded-xl bg-white/5 hover:bg-primary-500/20 text-dark-400 hover:text-primary-400 transition-all border border-transparent hover:border-primary-500/30"
                      title="Download HTML"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); deleteWebsite(website._id); }}
                      className="p-2.5 rounded-xl bg-white/5 hover:bg-red-500/10 text-dark-400 hover:text-red-400 transition-all"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    className="px-5 py-2 rounded-xl bg-primary-600 hover:bg-primary-500 text-white text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-primary-500/20"
                  >
                    Edit Site
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="glass rounded-[40px] p-20 flex flex-col items-center text-center gap-6">
          <div className="w-20 h-20 rounded-3xl bg-primary-500/10 flex items-center justify-center">
            <Wand2 className="w-10 h-10 text-primary-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-2">No websites yet</h2>
            <p className="text-dark-400 max-w-sm">
              Use our AI to generate your first professional website in just seconds.
            </p>
          </div>
          <button
            onClick={() => setShowPrompt(true)}
            className="px-8 py-3 rounded-full bg-white text-black font-bold hover:bg-primary-50 transition-colors"
          >
            Generate Now
          </button>
        </div>
      )}

      {/* AI Prompt Modal */}
      <AnimatePresence>
        {showPrompt && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 sm:p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isLoading && setShowPrompt(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl"
            >
              <AiPrompt
                onSuccess={onWebsiteGenerated}
                onClose={() => setShowPrompt(false)}
                user={user}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
