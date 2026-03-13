import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Sparkles, X, Wand2, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const AiPrompt = ({ onSuccess, onClose, user }) => {
  const [formData, setFormData] = useState({
    businessName: '',
    businessType: '',
    description: '',
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [status, setStatus] = useState('idle'); // idle, generating, saving, success, error
  const [errorMessage, setErrorMessage] = useState('');

  const { businessName, businessType, description } = formData;

  const onChange = (e) => {
    setFormData((state) => ({ ...state, [e.target.name]: e.target.value }));
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setIsGenerating(true);
    setStatus('generating');

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      // 1. Generate content with AI
      const aiResponse = await axios.post('/api/ai/generate', formData, config);
      const generatedContent = aiResponse.data;

      setStatus('saving');

      // 2. Save the generated website to DB
      const saveResponse = await axios.post(
        '/api/websites',
        {
          ...formData,
          content: {
            hero: generatedContent.hero,
            about: generatedContent.about,
            services: generatedContent.services,
            contact: generatedContent.contact,
          },
          theme: generatedContent.theme,
        },
        config
      );

      setStatus('success');
      setTimeout(() => {
        onSuccess(saveResponse.data);
      }, 1500);

    } catch (error) {
      console.error('Generation Error:', error);
      const message = error.response?.data?.message || 'Something went wrong. Please try again.';
      setErrorMessage(message);
      setStatus('error');
      setIsGenerating(false);
    }
  };

  return (
    <div className="glass rounded-[40px] p-8 md:p-12 shadow-2xl border-primary-500/20">
      <div className="flex justify-between items-start mb-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-primary-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">AI Website Architect</h2>
            <p className="text-dark-400">Describe your vision, and I'll build it.</p>
          </div>
        </div>
        {!isGenerating && (
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <X className="w-6 h-6 text-dark-400" />
          </button>
        )}
      </div>

      {status === 'success' ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-10 text-center gap-4"
        >
          <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
          <h3 className="text-2xl font-bold">Website Ready!</h3>
          <p className="text-dark-400">Redirecting you to your dashboard...</p>
        </motion.div>
      ) : (
        <form onSubmit={handleGenerate} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold ml-1">Business Name</label>
              <input
                required
                disabled={isGenerating}
                name="businessName"
                value={businessName}
                onChange={onChange}
                placeholder="e.g. Skyline Coffee"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 focus:border-primary-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold ml-1">Business Type</label>
              <input
                required
                disabled={isGenerating}
                name="businessType"
                value={businessType}
                onChange={onChange}
                placeholder="e.g. Modern Cafe"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 focus:border-primary-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold ml-1">Business Description (Optional)</label>
            <textarea
              disabled={isGenerating}
              name="description"
              value={description}
              onChange={onChange}
              rows={4}
              placeholder="Tell us a bit about what you do, who your audience is..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 focus:border-primary-500 outline-none transition-all resize-none"
            />
          </div>

          {status === 'error' && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm font-medium">{errorMessage}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isGenerating}
            className={`w-full py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 ${
              isGenerating 
                ? 'bg-white/10 text-white/50 cursor-not-allowed' 
                : 'bg-primary-600 hover:bg-primary-500 text-white shadow-xl shadow-primary-500/25'
            }`}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                <span>{status === 'generating' ? 'Writing Content...' : 'Finalizing Website...'}</span>
              </>
            ) : (
              <>
                <Wand2 className="w-6 h-6" />
                <span>Generate My Website</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};

export default AiPrompt;
