import { motion } from 'motion/react';
import { Youtube, Instagram, Facebook, Mail, MessageSquare } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

export default function Contact() {
  const icons = { 
    Youtube, 
    Instagram, 
    Facebook, 
    Mail,
    MessageSquare
  };

  return (
    <footer className="py-24 bg-charcoal border-t border-gold/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 mb-16">
          <div className="space-y-8" id="social-footer">
            <h2 className="text-3xl md:text-5xl font-display text-gold">Dust Fragrance</h2>
            <p className="text-bone/60 max-w-md font-serif text-lg leading-relaxed">
              Preserving the Marwari legacy through cinematic storytelling. Join our community of horse lovers and explorers as we traverse the heart of Rajasthan.
            </p>
            <div className="flex flex-wrap gap-4 md:gap-8">
              {SOCIAL_LINKS.map((link) => {
                const Icon = icons[link.icon as keyof typeof icons] || Youtube;
                return (
                  <motion.a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, color: '#c9a050' }}
                    className="flex items-center gap-3 text-bone/40 hover:text-gold transition-colors text-xs uppercase tracking-widest font-bold"
                  >
                    <Icon size={20} />
                    <span className="hidden sm:inline">{link.name}</span>
                  </motion.a>
                );
              })}
            </div>
          </div>

          <div className="space-y-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
              <div className="space-y-4">
                <h3 className="text-sm font-display text-gold uppercase tracking-[0.3em]">Queries</h3>
                <a href="mailto:contact@dustfragrance.com" className="block text-bone/60 hover:text-gold transition-colors font-serif group text-lg">
                  contact@dustfragrance.com
                </a>
              </div>
              <div className="space-y-4">
                <h3 className="text-sm font-display text-gold uppercase tracking-[0.3em]">Location</h3>
                <p className="text-bone/60 font-serif text-lg italic">
                  Jodhpur, Marwar<br/>Rajasthan, India
                </p>
              </div>
            </div>
            
            <div className="pt-8 border-t border-white/5">
              <h4 className="text-[10px] uppercase tracking-[0.4em] text-gold/60 mb-6 font-bold">The Royal Dispatch</h4>
              <form className="flex flex-col sm:flex-row gap-0" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Your Email Address" 
                  className="bg-white/5 border border-white/10 px-6 py-4 text-bone w-full focus:outline-none focus:border-gold/50 font-serif text-lg"
                />
                <button className="bg-gold text-charcoal px-8 py-4 font-bold uppercase tracking-widest text-xs h-full active:scale-95 transition-transform" id="subscribe-btn">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] md:text-[10px] uppercase tracking-[0.4em] font-bold text-bone/30 text-center md:text-left">
          <div className="order-2 md:order-1">© 2026 Dust Fragrance Collective</div>
          <div className="order-1 md:order-2 flex gap-8">
            <button type="button" className="hover:text-gold" id="privacy-link">Privacy</button>
            <button type="button" className="hover:text-gold" id="terms-link">Terms</button>
            <button type="button" className="hover:text-gold" id="careers-link">Careers</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
