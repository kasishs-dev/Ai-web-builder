import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout, Save, ChevronLeft, Type, Palette, Smartphone, Monitor, Code, Copy, ArrowLeft, Loader2, CheckCircle, Eye, Globe, Share2, ShoppingBag, Sparkles } from 'lucide-react';
import { generateSourceCode } from '../utils/siteGenerator';

const WebsiteEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const [website, setWebsite] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('content'); // content, styles
  const [viewMode, setViewMode] = useState('visual'); // visual, code
  const [saveStatus, setSaveStatus] = useState('idle'); // idle, saved
  const [previewDevice, setPreviewDevice] = useState('desktop'); // desktop, mobile
  const [customHtml, setCustomHtml] = useState(''); // For live code editing
  const [isEditingCode, setIsEditingCode] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [publishPrice, setPublishPrice] = useState(0);

  useEffect(() => {
    fetchWebsite();
  }, [id]);

  useEffect(() => {
    if (website && !isEditingCode) {
      setCustomHtml(generateSourceCode(website));
    }
  }, [website, isEditingCode]);

  const fetchWebsite = async () => {
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` },
      };
      const response = await axios.get(`/api/websites/${id}`, config);
      setWebsite(response.data);
    } catch (error) {
      console.error('Error fetching website:', error);
      navigate('/dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` },
      };
      await axios.put(`/api/websites/${id}`, website, config);
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 3000);
    } catch (error) {
      console.error('Error saving website:', error);
      alert('Failed to save changes');
    } finally {
      setIsSaving(false);
    }
  };

  const handlePublish = async () => {
    setIsSaving(true);
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` },
      };
      const updatedWebsite = { 
        ...website, 
        isPublished: true, 
        price: Number(publishPrice) 
      };
      await axios.put(`/api/websites/${id}`, updatedWebsite, config);
      setWebsite(updatedWebsite);
      setShowPublishModal(false);
      alert('🎉 Website published to Marketplace!');
    } catch (error) {
       console.error('Error publishing:', error);
       alert('Failed to publish. Check your connection.');
    } finally {
      setIsSaving(false);
    }
  };

  const updateContent = (section, field, value) => {
    setWebsite({
      ...website,
      content: {
        ...website.content,
        [section]: {
          ...website.content[section],
          [field]: value,
        },
      },
    });
  };

  const copyCode = () => {
    navigator.clipboard.writeText(customHtml);
    alert('Code copied to clipboard!');
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(`preview-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (isLoading || !website) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-primary-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen flex flex-col md:flex-row">
      {/* Sidebar Editor */}
      <div className="w-full md:w-80 lg:w-96 glass border-r border-white/10 flex flex-col shrink-0">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-white/5 rounded-xl transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            <button
               onClick={() => setShowPublishModal(true)}
               className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all border ${
                 website?.isPublished 
                 ? 'bg-green-500/10 border-green-500/30 text-green-500 hover:bg-green-500/20' 
                 : 'bg-white/5 border-white/10 text-dark-300 hover:bg-white/10'
               }`}
            >
              <Globe className="w-4 h-4" />
              <span>{website?.isPublished ? 'Published' : 'Publish'}</span>
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-500 disabled:bg-white/10 rounded-xl text-sm font-bold transition-all"
            >
              {isSaving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : saveStatus === 'saved' ? (
                <CheckCircle className="w-4 h-4" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>{saveStatus === 'saved' ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>

        <div className="flex border-b border-white/10">
          <button
            onClick={() => setActiveTab('content')}
            className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${
              activeTab === 'content' ? 'border-primary-500 text-primary-500' : 'border-transparent text-dark-400'
            }`}
          >
            Content
          </button>
          <button
            onClick={() => setActiveTab('styles')}
            className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${
              activeTab === 'styles' ? 'border-primary-500 text-primary-500' : 'border-transparent text-dark-400'
            }`}
          >
            Styles
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {activeTab === 'content' ? (
            <>
              {/* Hero Section */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-dark-400 uppercase tracking-widest px-1">Hero Section</h3>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs text-dark-300 ml-1">Title</label>
                    <input
                      value={website.content.hero.title}
                      onChange={(e) => updateContent('hero', 'title', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 focus:border-primary-500 outline-none transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-dark-300 ml-1">Subtitle</label>
                    <textarea
                      value={website.content.hero.subtitle}
                      onChange={(e) => updateContent('hero', 'subtitle', e.target.value)}
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 focus:border-primary-500 outline-none transition-all text-sm resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* About Section */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-dark-400 uppercase tracking-widest px-1">About Section</h3>
                <div className="space-y-1">
                  <label className="text-xs text-dark-300 ml-1">About Text</label>
                  <textarea
                    value={website.content.about.text}
                    onChange={(e) => updateContent('about', 'text', e.target.value)}
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 focus:border-primary-500 outline-none transition-all text-sm resize-none"
                  />
                </div>
              </div>

              {/* Statistics Section (NEW) */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-dark-400 uppercase tracking-widest px-1">Statistics</h3>
                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-1">
                    <label className="text-xs text-dark-300 ml-1">Happy Clients</label>
                    <input
                      value={website.content.stats?.clients || '500+'}
                      onChange={(e) => setWebsite({...website, content: {...website.content, stats: {...website.content.stats, clients: e.target.value}}})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-4 focus:border-primary-500 outline-none text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-dark-300 ml-1">Projects Done</label>
                    <input
                      value={website.content.stats?.projects || '1.2k'}
                      onChange={(e) => setWebsite({...website, content: {...website.content, stats: {...website.content.stats, projects: e.target.value}}})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-4 focus:border-primary-500 outline-none text-sm"
                    />
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-dark-400 uppercase tracking-widest px-1">Theme Colors</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-dark-300 ml-1">Primary Color</label>
                    <div className="flex gap-2">
                       <input
                        type="color"
                        value={website.theme.primaryColor}
                        onChange={(e) => setWebsite({...website, theme: {...website.theme, primaryColor: e.target.value}})}
                        className="w-10 h-10 bg-transparent border-none outline-none cursor-pointer"
                      />
                      <input
                        value={website.theme.primaryColor}
                        onChange={(e) => setWebsite({...website, theme: {...website.theme, primaryColor: e.target.value}})}
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 text-xs outline-none focus:border-primary-500"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-dark-300 ml-1">Secondary Color</label>
                    <div className="flex gap-2">
                       <input
                        type="color"
                        value={website.theme.secondaryColor}
                        onChange={(e) => setWebsite({...website, theme: {...website.theme, secondaryColor: e.target.value}})}
                        className="w-10 h-10 bg-transparent border-none outline-none cursor-pointer"
                      />
                      <input
                        value={website.theme.secondaryColor}
                        onChange={(e) => setWebsite({...website, theme: {...website.theme, secondaryColor: e.target.value}})}
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 text-xs outline-none focus:border-primary-500"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-bold text-dark-400 uppercase tracking-widest px-1">Typography</h3>
                <div className="space-y-1">
                  <label className="text-xs text-dark-300 ml-1">Font Family</label>
                  <select
                    value={website.theme.fontFamily}
                    onChange={(e) => setWebsite({...website, theme: {...website.theme, fontFamily: e.target.value}})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 focus:border-primary-500 outline-none transition-all text-sm appearance-none"
                  >
                    <option value="Inter">Inter</option>
                    <option value="Roboto">Roboto</option>
                    <option value="Playfair Display">Playfair Display</option>
                    <option value="Montserrat">Montserrat</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Preview */}
      <div className="flex-1 bg-dark-950/50 p-4 md:p-10 overflow-hidden flex flex-col">
        <div className="mb-4 flex items-center justify-between px-2">
          <div className="flex items-center gap-2 text-dark-400">
            <div className="w-3 h-3 rounded-full bg-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
            <div className="w-3 h-3 rounded-full bg-green-500/50" />
            <span className="ml-4 text-xs font-medium tracking-wide">PREVIEW MODE</span>
          </div>
          <div className="flex bg-white/5 rounded-lg p-1">
            <button 
              onClick={() => setViewMode('visual')}
              className={`p-1 px-3 rounded-md shadow-sm transition-all ${viewMode === 'visual' ? 'bg-white/10 text-white' : 'text-dark-400'}`}
            >
              <Layout className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewMode('code')}
              className={`p-1 px-3 rounded-md shadow-sm transition-all ${viewMode === 'code' ? 'bg-white/10 text-white' : 'text-dark-400'}`}
            >
              <Code className={`w-4 h-4 ${isEditingCode ? 'text-primary-400' : ''}`} />
            </button>
          </div>
          {viewMode === 'code' && (
            <div className="ml-4 flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
               <span className="text-[10px] font-bold text-primary-500 uppercase tracking-widest">Live Editor</span>
            </div>
          )}
          <div className="flex bg-white/5 rounded-lg p-1 ml-2">
            <button 
              onClick={() => setPreviewDevice('desktop')}
              className={`p-1 px-3 rounded-md shadow-sm transition-all ${previewDevice === 'desktop' ? 'bg-white/10 text-white' : 'text-dark-400'}`}
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setPreviewDevice('mobile')}
              className={`p-1 px-3 rounded-md shadow-sm transition-all ${previewDevice === 'mobile' ? 'bg-white/10 text-white' : 'text-dark-400'}`}
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className={`flex-1 flex flex-col items-center justify-start overflow-hidden`}>
          <motion.div 
            initial={false}
            animate={{ 
              width: previewDevice === 'mobile' ? '375px' : '100%',
              borderRadius: previewDevice === 'mobile' ? '40px' : '16px'
            }}
            className="flex-1 bg-white text-black overflow-y-auto shadow-2xl relative border-8 border-dark-900/50"
          >
            {viewMode === 'visual' ? (
              <div style={{ fontFamily: website.theme.fontFamily }} className="min-h-full scroll-smooth">
                {/* Visual Preview Content */}
                <nav className="fixed top-0 w-full z-10 bg-white/80 backdrop-blur-md border-b flex justify-between items-center px-10 h-20">
                  <span className="font-extrabold text-2xl" style={{ color: website.theme.primaryColor }}>{website.businessName}</span>
                  <div className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-widest text-gray-500">
                    <span onClick={() => scrollToSection('home')} className="cursor-pointer hover:text-black transition-colors">Home</span>
                    <span onClick={() => scrollToSection('about')} className="cursor-pointer hover:text-black transition-colors">About</span>
                    <span onClick={() => scrollToSection('services')} className="cursor-pointer hover:text-black transition-colors">Services</span>
                    <span onClick={() => scrollToSection('contact-us')} className="cursor-pointer hover:text-black transition-colors">Contact</span>
                  </div>
                  <button 
                    onClick={() => scrollToSection('contact-us')}
                    className="px-6 py-2.5 rounded-full text-white text-sm font-bold shadow-lg hover:scale-105 transition-all outline-none" 
                    style={{ backgroundColor: website.theme.primaryColor }}
                  >
                    Connect
                  </button>
                </nav>

                <header id="preview-home" className="pt-48 pb-24 px-10 text-center relative overflow-hidden">
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 -z-10 blur-[100px] opacity-20"
                    style={{ background: `radial-gradient(circle, ${website.theme.primaryColor} 0%, transparent 70%)` }}
                  />
                  <h1 className="text-5xl md:text-7xl font-black mb-8 leading-[1.1] text-slate-900 tracking-tight">
                    {website.content.hero.title}
                  </h1>
                  <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed mb-12 font-medium">
                    {website.content.hero.subtitle}
                  </p>
                  <div className="flex justify-center gap-4">
                    <button className="px-10 py-5 rounded-full text-white font-black text-lg shadow-2xl hover:scale-105 active:scale-95 transition-all" style={{ backgroundColor: website.theme.primaryColor }}>
                      Get Started
                    </button>
                    <button onClick={() => scrollToSection('about')} className="px-10 py-5 rounded-full border-2 border-slate-200 text-slate-900 font-bold text-lg hover:bg-slate-50 transition-all">
                      Learn More
                    </button>
                  </div>
                </header>

                <section id="preview-about" className="py-24 px-10 bg-slate-50">
                  <div className="max-w-5xl mx-auto">
                    <div className="text-sm font-black uppercase tracking-[0.3em] mb-4 text-center" style={{ color: website.theme.primaryColor }}>About Us</div>
                    <p className="text-2xl md:text-3xl leading-relaxed text-center font-bold text-slate-800">
                      {website.content.about.text}
                    </p>
                  </div>
                </section>

                <section id="preview-services" className="py-24 px-10">
                  <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl font-black mb-16 text-center">Our Expertise</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                      {website.content.services.map((s, i) => (
                        <motion.div 
                          key={i} 
                          whileHover={{ y: -10 }}
                          className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100 hover:shadow-2xl transition-all duration-500"
                        >
                          <div className="text-4xl mb-6">🎯</div>
                          <h3 className="text-2xl font-black mb-4">{s.title}</h3>
                          <p className="text-slate-500 leading-relaxed font-medium">{s.description}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Statistics Section */}
                <section id="preview-stats" className="py-20 px-10 relative overflow-hidden text-white" style={{ background: `linear-gradient(135deg, ${website.theme.primaryColor}, ${website.theme.secondaryColor})` }}>
                  <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                    <div>
                      <div className="text-5xl font-black mb-2">{website.content.stats?.clients || '500+'}</div>
                      <div className="text-sm font-bold uppercase tracking-widest opacity-80">Happy Clients</div>
                    </div>
                    <div>
                      <div className="text-5xl font-black mb-2">{website.content.stats?.projects || '1.2k'}</div>
                      <div className="text-sm font-bold uppercase tracking-widest opacity-80">Projects Done</div>
                    </div>
                    <div>
                      <div className="text-5xl font-black mb-2">99%</div>
                      <div className="text-sm font-bold uppercase tracking-widest opacity-80">Satisfaction</div>
                    </div>
                    <div>
                      <div className="text-5xl font-black mb-2">24/7</div>
                      <div className="text-sm font-bold uppercase tracking-widest opacity-80">Support</div>
                    </div>
                  </div>
                </section>

                {/* Testimonial Section */}
                <section id="preview-testimonials" className="py-24 px-10 bg-white">
                  <div className="max-w-4xl mx-auto text-center">
                    <div className="text-6xl text-slate-200 font-serif mb-8">“</div>
                    <p className="text-2xl md:text-3xl font-bold text-slate-800 leading-relaxed mb-10 italic">
                      "This business completely transformed the way we handle our daily operations. The quality and dedication are unmatched."
                    </p>
                    <div className="flex items-center justify-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-xl">👤</div>
                      <div className="text-left">
                        <div className="font-bold text-slate-900">Alex Johnson</div>
                        <div className="text-sm text-slate-500">CEO, TechVision</div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Modern CTA */}
                <section id="preview-cta" className="py-24 px-10">
                  <div className="max-w-6xl mx-auto rounded-[60px] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl" style={{ backgroundColor: website.theme.primaryColor }}>
                     <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
                     <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full -ml-48 -mb-48 blur-3xl"></div>
                     <h2 className="text-4xl md:text-6xl font-black mb-8 relative z-10">Ready to take off?</h2>
                     <p className="text-xl opacity-90 mb-12 max-w-2xl mx-auto relative z-10">Join hundreds of successful partners who have elevated their business to new heights.</p>
                     <button className="px-12 py-5 bg-white text-slate-900 rounded-full font-black text-xl shadow-xl hover:scale-105 transition-all relative z-10">Get Started Today</button>
                  </div>
                </section>
                
                {/* Contact Us Section */}
                <section id="preview-contact-us" className="py-24 px-10 bg-slate-50">
                  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
                    <div>
                      <small className="text-sm font-black uppercase tracking-[0.3em] mb-4 block" style={{ color: website.theme.primaryColor }}>Get in Touch</small>
                      <h2 className="text-4xl font-black mb-8 leading-tight">Let's start your next project together.</h2>
                      <div className="space-y-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-xl">📧</div>
                          <div>
                            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email</div>
                            <div className="font-bold">{website.content.contact.email}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-xl">📞</div>
                          <div>
                            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Phone</div>
                            <div className="font-bold">{website.content.contact.phone}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white p-8 rounded-[40px] shadow-xl border border-slate-100">
                       <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                             <input className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-sm" placeholder="First Name" />
                             <input className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-sm" placeholder="Last Name" />
                          </div>
                          <input className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-sm" placeholder="Email Address" />
                          <textarea className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-sm resize-none" rows={3} placeholder="How can we help?" />
                          <button className="w-full py-4 rounded-xl text-white font-black text-sm uppercase tracking-widest shadow-lg" style={{ backgroundColor: website.theme.primaryColor }}>
                             Send Message
                          </button>
                       </div>
                    </div>
                  </div>
                </section>

                <footer className="py-20 px-10 bg-slate-900 text-white text-center">
                  <h2 className="text-4xl font-black mb-10">Ready to build something great?</h2>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-4">
                    &copy; 2026 {website.businessName}. All rights reserved.
                  </p>
                </footer>
              </div>
            ) : (
              <div className="h-full bg-[#1e1e1e] flex flex-col">
                <div className="flex items-center justify-between p-4 px-6 border-b border-white/5 bg-white/5">
                  <span className="text-xs font-bold text-dark-400 flex items-center gap-2">
                    <Code className="w-4 h-4" /> index.html
                  </span>
                  <button 
                    onClick={copyCode}
                    className="flex items-center gap-2 px-3 py-1.5 bg-primary-600 hover:bg-primary-500 rounded-lg text-xs font-bold text-white transition-all shadow-lg"
                  >
                    <Copy className="w-3.5 h-3.5" /> Copy Code
                  </button>
                </div>
                <div className="flex-1 relative">
                  <textarea 
                    value={customHtml}
                    onChange={(e) => {
                      setCustomHtml(e.target.value);
                      setIsEditingCode(true);
                    }}
                    spellCheck="false"
                    className="absolute inset-0 w-full h-full p-6 bg-transparent text-primary-300 font-mono text-sm outline-none resize-none custom-scrollbar leading-relaxed"
                  />
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {showPublishModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPublishModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass rounded-[40px] p-10 border border-white/10 shadow-2xl"
            >
              <div className="flex items-center gap-4 mb-8">
                 <div className="w-14 h-14 rounded-2xl bg-primary-500/20 flex items-center justify-center">
                    <ShoppingBag className="w-7 h-7 text-primary-500" />
                 </div>
                 <div>
                    <h2 className="text-3xl font-black">Publish to Marketplace</h2>
                    <p className="text-dark-400 text-sm">Share your masterpiece with the community.</p>
                 </div>
              </div>

              <div className="space-y-6">
                 <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-widest text-dark-500 ml-1">Listing Price (USD)</label>
                    <div className="relative">
                       <span className="absolute left-6 top-1/2 -translate-y-1/2 text-xl font-black text-dark-500">$</span>
                       <input 
                         type="number" 
                         value={publishPrice}
                         onChange={(e) => setPublishPrice(e.target.value)}
                         className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-12 pr-6 outline-none focus:border-primary-500 transition-all font-black text-2xl"
                         placeholder="0"
                       />
                    </div>
                    <p className="text-xs text-dark-500 px-1 italic">Set to 0 if you want to share it for free.</p>
                 </div>

                 <div className="bg-primary-500/5 border border-primary-500/10 rounded-3xl p-6 flex gap-4">
                    <Sparkles className="w-6 h-6 text-primary-400 shrink-0" />
                    <p className="text-xs text-dark-400 leading-relaxed">
                       Once published, your design will be visible to all users. Users can clone it, preview it, or buy it if you set a price.
                    </p>
                 </div>

                 <div className="flex gap-4 pt-4">
                    <button 
                      onClick={() => setShowPublishModal(false)}
                      className="flex-1 py-4 rounded-2xl bg-white/5 hover:bg-white/10 font-bold transition-all border border-white/5"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={handlePublish}
                      disabled={isSaving}
                      className="flex-1 py-4 rounded-2xl bg-primary-600 hover:bg-primary-500 text-white font-black text-lg transition-all shadow-xl shadow-primary-500/20 flex items-center justify-center gap-2"
                    >
                      {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Confirm & Publish'}
                    </button>
                 </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WebsiteEditor;
