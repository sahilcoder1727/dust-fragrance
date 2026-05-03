import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { VIDEOS } from '../constants';

export default function FeaturedVideos() {
  return (
    <section id="videos" className="py-32 bg-charcoal/50 backdrop-blur-xl">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-display text-gold mb-4">Latest Chronicles</h2>
            <p className="text-bone/60 font-serif">Immerse yourself in the visuals of our latest journeys.</p>
          </div>
          <a href="https://www.youtube.com/@SugandhMaatiRi" className="text-gold border-b border-gold pb-1 hover:opacity-70 transition-opacity uppercase tracking-widest text-xs font-bold">
            View All Videos
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VIDEOS.map((video, idx) => (
            <motion.a
              key={idx}
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group relative cursor-pointer"
            >
              <div className="aspect-video overflow-hidden rounded-lg relative">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-charcoal/40 group-hover:bg-charcoal/20 transition-colors flex items-center justify-center">
                  <motion.div 
                    whileHover={{ scale: 1.2 }}
                    className="w-16 h-16 rounded-full border-2 border-gold flex items-center justify-center text-gold"
                  >
                    <Play size={24} fill="currentColor" />
                  </motion.div>
                </div>
              </div>
              <h3 className="mt-6 text-xl font-display text-bone group-hover:text-gold transition-colors">{video.title}</h3>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
