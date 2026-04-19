import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Camera, Heart, Users, Calendar, Instagram, Phone, MapPin, ChevronRight, Menu, X, Play, Image as ImageIcon, Star } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { TestimonialSphere } from './components/TestimonialSphere';

const highlights = [
  { name: 'BTS', icon: <Play className="w-5 h-5" /> },
  { name: 'Resorts', icon: <MapPin className="w-5 h-5" /> },
  { name: 'Albums', icon: <ImageIcon className="w-5 h-5" /> },
  { name: 'Reviews', icon: <Star className="w-5 h-5" /> },
  { name: 'Brides', icon: <Heart className="w-5 h-5" /> },
];

const galleryImages = [
  { url: 'https://picsum.photos/seed/wedding1/800/1200', title: 'Eternal Vows', category: 'Candid', size: 'large' },
  { url: 'https://picsum.photos/seed/wedding2/800/800', title: 'The Royal Entrance', category: 'Moment', size: 'medium' },
  { url: 'https://picsum.photos/seed/wedding3/800/800', title: 'Traditional Grace', category: 'Portrait', size: 'medium' },
  { url: 'https://picsum.photos/seed/wedding4/800/1200', title: 'Silent Conversations', category: 'Black & White', size: 'large' },
  { url: 'https://picsum.photos/seed/wedding5/800/800', title: 'Golden Hour', category: 'Outdoor', size: 'medium' },
  { url: 'https://picsum.photos/seed/wedding6/800/800', title: 'Joyful Tears', category: 'Emotion', size: 'medium' },
];

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-bg/80 backdrop-blur-lg py-4 border-b border-border' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <span className="text-xl font-bold tracking-[0.2em] uppercase">Jagga <span className="text-accent font-extrabold">Productions</span></span>
        </motion.div>

        <div className="hidden md:flex gap-12 items-center">
          {['Portfolio', 'Experience', 'Reviews', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-[13px] uppercase tracking-widest font-medium hover:text-accent transition-colors">
              {item}
            </a>
          ))}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="cta-btn"
          >
            Book Session
          </motion.button>
        </div>

        <button className="md:hidden text-primary" onClick={() => setMobileMenuOpen(true)}>
          <Menu className="w-6 h-6" />
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-paper z-[60] flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <div className="flex flex-col">
                <span className="text-2xl font-serif font-bold tracking-widest uppercase">Jagga</span>
                <span className="text-[10px] tracking-[0.3em] uppercase text-accent font-medium">Productions</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex flex-col gap-8 text-3xl font-serif italic text-primary">
              {['Portfolio', 'Experience', 'Reviews', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)}>
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen overflow-hidden flex items-center justify-center pt-20">
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-bg/60 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2670" 
          alt="Luxury Wedding" 
          className="w-full h-full object-cover grayscale opacity-50"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hero-section"
        >
          <div className="hero-label">Yamunanagar's Finest</div>
          <h1 className="hero-title">
            Capturing your <b>Special Movement</b> <br />
            With Cinematic Precision.
          </h1>
          <p className="max-w-lg mx-auto text-[15px] mb-8 opacity-70 leading-relaxed">
            Crafting timeless visual stories for modern couples. Since 2019, we've documented over 100 love stories across the region with a focus on candid artistry.
          </p>
          <div className="mb-10">
            <div className="booking-status">● Booking Open: 2026 - 2027 Season</div>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="cta-btn !px-12 !py-4"
            >
              Explore Portfolio
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="border border-border backdrop-blur-sm text-primary px-12 py-4 font-bold text-[12px] uppercase tracking-widest hover:bg-white/5 transition-all"
            >
              View Reels
            </motion.button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 text-paper/60"
      >
        <div className="w-px h-16 bg-gradient-to-b from-paper/0 via-paper/50 to-paper/0" />
      </motion.div>
    </section>
  );
}

function Stats() {
  return (
    <section id="experience" className="py-24 bg-bg border-y border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="stats-bar justify-center">
          {[
            { label: 'Happy Clients', value: '100+' },
            { label: 'Experience', value: '5yr+' },
            { label: 'Bookings Open', value: '26/27' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="stat-item items-center"
            >
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className="py-32 bg-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="hero-label">Visual Stories</span>
            <h2 className="text-5xl md:text-6xl font-light leading-tight text-primary">
              Cinematic <b>Precision</b> <br />Documentation.
            </h2>
          </div>
          <button className="text-[12px] font-bold uppercase tracking-widest text-accent flex items-center gap-2 group">
            View All Portfolio <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {galleryImages.map((image, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative overflow-hidden group cursor-pointer border border-border rounded-xl aspect-[3/4]`}
            >
              <div className="absolute inset-0 bg-bg/40 group-hover:bg-bg/60 transition-all duration-500 z-10" />
              <img 
                src={image.url} 
                alt={image.title} 
                className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                <div className="card-title !mb-2">
                  <span>{image.title}</span>
                  <span className="opacity-50 !font-medium">{image.category}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HighlightsSection() {
  return (
    <section className="py-24 bg-bg border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="card-title mb-10 px-4">
          <span>Featured Highlights</span>
          <span className="opacity-50">Discovery</span>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-5 gap-6">
          {highlights.map((h, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="glass-card !p-6 flex flex-col items-center gap-4 group cursor-pointer hover:border-accent/40"
            >
              <div className="w-10 h-10 border border-border flex items-center justify-center rounded-full text-accent group-hover:bg-accent group-hover:text-black transition-all">
                {h.icon}
              </div>
              <span className="text-[11px] uppercase tracking-[0.2em] font-bold opacity-60 group-hover:opacity-100">{h.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Social() {
  return (
    <section className="py-32 bg-bg text-primary relative overflow-hidden border-t border-border">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-1 flex flex-col justify-center gap-6 mb-12 md:mb-0">
            <Instagram className="w-8 h-8 text-accent" />
            <h2 className="text-2xl font-bold uppercase tracking-widest !leading-tight">@jagga_<br />productions</h2>
            <p className="text-[11px] uppercase tracking-[0.3em] opacity-40">Yamunanagar based documentary Art.</p>
            <button className="cta-btn !w-fit mt-4">Follow Studio</button>
          </div>

          <div className="md:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-4">
            {[1,2,3,4,5,6].map((i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 0.98 }}
                className="aspect-square rounded-xl overflow-hidden border border-border"
              >
                <img 
                  src={`https://picsum.photos/seed/insta${i}/500/500`} 
                  alt="Social Shot" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="bg-bg py-32 border-t border-border mt-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 mb-24">
          <div className="flex flex-col justify-center">
            <div className="hero-label !mb-6">Contact Studio</div>
            <h2 className="text-5xl md:text-7xl font-light mb-12">
              Ready to <br /><span className="text-accent font-extrabold uppercase italic">save the date?</span>
            </h2>
            <div className="flex flex-col gap-10">
              <div className="flex items-center gap-8">
                <div className="w-12 h-12 border border-border flex items-center justify-center rounded-lg text-accent">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.3em] opacity-40 font-bold mb-1">Direct Line</div>
                  <div className="text-xl font-bold tracking-widest">JAGGA-PRODUCTIONS</div>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div className="w-12 h-12 border border-border flex items-center justify-center rounded-lg text-accent">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.3em] opacity-40 font-bold mb-1">Local Base</div>
                  <div className="text-xl font-bold tracking-widest">YAMUNANAGAR, HARYANA</div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-12 !border-accent/10">
            <div className="card-title !mb-10 text-accent">
              <span>Booking Entry</span>
              <span>2026/27</span>
            </div>
            <form className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[11px] uppercase tracking-widest font-bold opacity-40">Client Identity</label>
                  <input type="text" className="w-full bg-white/5 border border-border rounded-lg px-6 py-4 focus:outline-none focus:border-accent transition-all font-bold text-sm" placeholder="Your Name" />
                </div>
                <div className="space-y-3">
                  <label className="text-[11px] uppercase tracking-widest font-bold opacity-40">Event Date</label>
                  <input type="text" className="w-full bg-white/5 border border-border rounded-lg px-6 py-4 focus:outline-none focus:border-accent transition-all font-bold text-sm" placeholder="DD / MM / YY" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[11px] uppercase tracking-widest font-bold opacity-40">Secure Contact</label>
                <input type="text" className="w-full bg-white/5 border border-border rounded-lg px-6 py-4 focus:outline-none focus:border-accent transition-all font-bold text-sm" placeholder="Phone or Email" />
              </div>
              <div className="space-y-3">
                <label className="text-[11px] uppercase tracking-widest font-bold opacity-40">Brief Message</label>
                <textarea className="w-full bg-white/5 border border-border rounded-lg px-6 py-4 focus:outline-none focus:border-accent transition-all font-bold text-sm h-32 resize-none" placeholder="Requirements..." />
              </div>
              <button className="cta-btn !w-full !py-5 !text-[13px] !tracking-[0.4em]">
                Confirm Request
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-16 border-t border-border gap-12 text-[12px] opacity-40 uppercase tracking-[0.3em] font-bold">
          <div className="text-primary font-extrabold text-sm">JAGGA <span>PRODUCTIONS</span></div>
          <p>© 2026 Jagga Productions. Based in Yamunanagar.</p>
          <div className="flex gap-10">
            <Instagram className="w-4 h-4 hover:text-accent cursor-pointer transition-colors" />
            <Users className="w-4 h-4 hover:text-accent cursor-pointer transition-colors" />
            <Camera className="w-4 h-4 hover:text-accent cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="selection:bg-accent selection:text-black">
      <div className="bg-shapes">
        <div className="shape s1" />
        <div className="shape s2" />
      </div>
      <Navbar />
      <main>
        <Hero />
        <HighlightsSection />
        <Stats />
        <Portfolio />
        <TestimonialSphere />
        <Social />
      </main>
      <Footer />
    </div>
  );
}
