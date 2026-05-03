import { motion } from 'motion/react';
import { MapPin, Calendar } from 'lucide-react';
import { EVENTS } from '../constants';

export default function Events() {
  return (
    <section id="events" className="py-32 relative">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-display text-gold mb-16 text-center">Cultural Calendar</h2>
        
        <div className="max-w-4xl mx-auto space-y-12">
          {EVENTS.map((event, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row gap-8 items-center bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors group"
            >
              <div className="flex flex-col items-center justify-center p-4 min-w-[120px] border-r border-gold/20">
                <span className="text-gold font-display text-2xl">{event.date.split(' ')[0].substring(0, 3)}</span>
                <span className="text-bone/50 text-xs uppercase tracking-widest">{event.date.split(' ')[1]}</span>
              </div>
              
              <div className="flex-1 space-y-4">
                <h3 className="text-2xl font-display text-bone group-hover:text-gold transition-colors">{event.title}</h3>
                <p className="text-bone/60 font-serif leading-relaxed">{event.description}</p>
                <div className="flex gap-6 text-sm text-gold/80 italic">
                  <div className="flex items-center gap-2">
                    <MapPin size={14} />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={14} />
                    <span>{event.date}</span>
                  </div>
                </div>
              </div>

              <motion.div 
                whileHover={{ x: 5 }}
                className="text-gold hidden md:block"
              >
                <span className="text-xs uppercase tracking-widest font-bold">Details</span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
