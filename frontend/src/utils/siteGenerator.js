export const generateSourceCode = (website) => {
  if (!website) return '';
  const { primaryColor, secondaryColor, fontFamily } = website.theme;
  const { hero, about, services, contact, stats } = website.content;

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${website.businessName} | ${website.businessType}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=${fontFamily.replace(/ /g, '+')}:wght@400;700;900&display=swap" rel="stylesheet">
    <style>
        body { font-family: '${fontFamily}', sans-serif; scroll-behavior: smooth; }
        .glass { background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.1); }
        .text-gradient { background: linear-gradient(135deg, ${primaryColor}, ${secondaryColor}); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    </style>
</head>
<body class="bg-white text-slate-900 overflow-x-hidden">
    <nav class="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b flex justify-between items-center px-6 md:px-12 h-20">
        <span class="font-black text-2xl" style="color: ${primaryColor}">${website.businessName}</span>
        <div class="hidden md:flex gap-10 text-sm font-bold uppercase tracking-widest text-slate-500">
            <a href="#home" class="hover:text-black transition-colors">Home</a>
            <a href="#about" class="hover:text-black transition-colors">About</a>
            <a href="#services" class="hover:text-black transition-colors">Services</a>
            <a href="#contact-us" class="hover:text-black transition-colors">Contact</a>
        </div>
        <a href="#contact-us" class="px-8 py-3 rounded-full text-white text-sm font-bold shadow-lg hover:scale-105 transition-all text-center" style="background-color: ${primaryColor}">
            Connect
        </a>
    </nav>

    <header id="home" class="pt-40 pb-20 px-6 text-center relative overflow-hidden min-h-screen flex flex-col justify-center">
        <div class="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] -z-10 blur-[120px] opacity-20" style="background: radial-gradient(circle, ${primaryColor} 0%, transparent 70%)"></div>
        <h1 class="text-6xl md:text-8xl font-black mb-8 leading-tight tracking-tighter text-slate-900">${hero.title}</h1>
        <p class="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed mb-12 font-medium">${hero.subtitle}</p>
        <div class="flex justify-center gap-6">
            <button class="px-12 py-6 rounded-full text-white font-black text-xl shadow-2xl hover:scale-105 active:scale-95 transition-all" style="background: linear-gradient(135deg, ${primaryColor}, ${secondaryColor})">Get Started</button>
            <a href="#about" class="px-12 py-6 rounded-full border-2 border-slate-200 text-slate-900 font-bold text-xl hover:bg-slate-50 transition-all">Learn More</a>
        </div>
    </header>

    <section id="about" class="py-32 px-6 bg-slate-50">
        <div class="max-w-6xl mx-auto flex flex-col items-center">
            <div class="text-sm font-black uppercase tracking-[0.4em] mb-6" style="color: ${primaryColor}">The Story</div>
            <p class="text-3xl md:text-5xl leading-tight text-center font-black text-slate-900 max-w-4xl">${about.text}</p>
        </div>
    </section>

    <section id="services" class="py-32 px-6">
        <div class="max-w-7xl mx-auto">
            <h2 class="text-5xl font-black mb-20 text-center tracking-tight">Our Expertise</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
                ${services.map(s => `
                <div class="bg-white p-12 rounded-[50px] shadow-sm border border-slate-100 hover:shadow-2xl transition-all duration-500 group">
                    <div class="text-5xl mb-8 group-hover:scale-110 transition-transform duration-500">🎯</div>
                    <h3 class="text-3xl font-black mb-4">${s.title}</h3>
                    <p class="text-slate-500 text-lg leading-relaxed font-medium">${s.description}</p>
                </div>
                `).join('')}
            </div>
        </div>
    </section>

    <section id="stats" class="py-32 px-6 relative overflow-hidden text-white" style="background: linear-gradient(135deg, ${primaryColor}, ${secondaryColor})">
        <div class="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center relative z-10">
            <div>
                <div class="text-6xl font-black mb-2">${stats?.clients || '500+'}</div>
                <div class="text-sm font-bold uppercase tracking-widest opacity-80">Happy Clients</div>
            </div>
            <div>
                <div class="text-6xl font-black mb-2">${stats?.projects || '1.2k'}</div>
                <div class="text-sm font-bold uppercase tracking-widest opacity-80">Projects Done</div>
            </div>
            <div>
                <div class="text-6xl font-black mb-2">99%</div>
                <div class="text-sm font-bold uppercase tracking-widest opacity-80">Satisfaction Rate</div>
            </div>
            <div>
                <div class="text-6xl font-black mb-2">24/7</div>
                <div class="text-sm font-bold uppercase tracking-widest opacity-80">Expert Support</div>
            </div>
        </div>
    </section>

    <section id="testimonials" class="py-32 px-6 bg-white">
        <div class="max-w-4xl mx-auto text-center">
            <div class="text-8xl text-slate-100 font-serif mb-8 leading-none">“</div>
            <p class="text-3xl md:text-4xl font-bold text-slate-800 leading-tight mb-12 italic">
                "Our experience with ${website.businessName} has been nothing short of exceptional. Their innovative approach and attention to detail set them apart."
            </p>
            <div class="flex items-center justify-center gap-6">
                <div class="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-3xl shadow-inner">👤</div>
                <div class="text-left">
                    <div class="font-black text-xl text-slate-900">Alex Johnson</div>
                    <div class="text-slate-500 font-bold uppercase tracking-wider text-sm">CEO, TechVision Global</div>
                </div>
            </div>
        </div>
    </section>

    <section id="cta" class="py-32 px-6">
        <div class="max-w-7xl mx-auto rounded-[60px] p-16 md:p-32 text-center text-white relative overflow-hidden shadow-2xl" style="background-color: ${primaryColor}">
            <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-white opacity-10 rounded-full -mr-64 -mt-64 blur-[100px]"></div>
            <div class="absolute bottom-0 left-0 w-[500px] h-[500px] bg-black opacity-10 rounded-full -ml-64 -mb-64 blur-[100px]"></div>
            <h2 class="text-5xl md:text-8xl font-black mb-10 leading-none relative z-10">Start your journey today.</h2>
            <p class="text-2xl opacity-90 mb-16 max-w-3xl mx-auto leading-relaxed relative z-10">
                Join thousands of forward-thinking businesses that have achieved scale with our solutions.
            </p>
            <button class="px-16 py-6 bg-white text-slate-950 rounded-full font-black text-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all relative z-10">
                Get Started Now
            </button>
        </div>
    </section>

    <section id="contact-us" class="py-32 px-6 bg-slate-50">
        <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-20">
            <div>
                <small class="text-sm font-black uppercase tracking-[0.3em] mb-4 block" style="color: ${primaryColor}">Get in Touch</small>
                <h2 class="text-5xl font-black mb-8 leading-tight">Let's start your next project together.</h2>
                <p class="text-lg text-slate-500 mb-12 leading-relaxed">Have a question or a proposal? We'd love to hear from you. Our team typically responds within 24 hours.</p>
                
                <div class="space-y-8">
                    <div class="flex items-center gap-6">
                        <div class="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-2xl">📧</div>
                        <div>
                            <div class="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Email Us</div>
                            <div class="text-xl font-bold">${contact.email}</div>
                        </div>
                    </div>
                    <div class="flex items-center gap-6">
                        <div class="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-2xl">📞</div>
                        <div>
                            <div class="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Call Us</div>
                            <div class="text-xl font-bold">${contact.phone}</div>
                        </div>
                    </div>
                    <div class="flex items-center gap-6">
                        <div class="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-2xl">📍</div>
                        <div>
                            <div class="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Visit Us</div>
                            <div class="text-xl font-bold">${contact.address || 'Global Headquarters'}</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="bg-white p-12 rounded-[50px] shadow-2xl shadow-slate-200/50 border border-slate-100">
                <form class="space-y-6" onsubmit="event.preventDefault(); alert('Thank you! Your message has been sent.'); this.reset();">
                    <div class="grid grid-cols-2 gap-6">
                        <div class="space-y-2">
                            <label class="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">First Name</label>
                            <input type="text" required class="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 focus:border-slate-300 outline-none transition-all" placeholder="John">
                        </div>
                        <div class="space-y-2">
                            <label class="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Last Name</label>
                            <input type="text" required class="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 focus:border-slate-300 outline-none transition-all" placeholder="Doe">
                        </div>
                    </div>
                    <div class="space-y-2">
                        <label class="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
                        <input type="email" required class="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 focus:border-slate-300 outline-none transition-all" placeholder="john@example.com">
                    </div>
                    <div class="space-y-2">
                        <label class="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Your Message</label>
                        <textarea required rows="4" class="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 focus:border-slate-300 outline-none transition-all resize-none" placeholder="How can we help?"></textarea>
                    </div>
                    <button type="submit" class="w-full py-5 rounded-2xl text-white font-black text-xl shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all" style="background-color: ${primaryColor}">
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    </section>

    <footer class="bg-slate-900 py-32 text-white px-6">
        <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-32">
            <div>
                <h2 class="text-4xl font-black mb-8">${website.businessName}</h2>
                <p class="text-slate-400 text-lg mb-12 max-w-md">Revolutionizing the industry with AI-powered solutions and human-centric design.</p>
                <p class="text-sm opacity-60">&copy; 2026 ${website.businessName}. All rights reserved.</p>
            </div>
            <div class="flex flex-col justify-end items-end">
                <div class="text-xs font-black uppercase tracking-[0.4em] opacity-40 mb-4">Crafted by AI Builder</div>
                <div class="flex gap-8 text-xs font-bold uppercase tracking-widest opacity-60">
                    <a href="#" class="hover:text-white transition-colors">Privacy</a>
                    <a href="#" class="hover:text-white transition-colors">Terms</a>
                    <a href="#" class="hover:text-white transition-colors">Cookies</a>
                </div>
            </div>
        </div>
    </footer>
</body>
</html>`;
};
