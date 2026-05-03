import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'motion/react';
import { useMemo, useEffect, useState } from 'react';

export default function BackgroundEffects() {
  const { scrollYProgress } = useScroll();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  const y1 = useTransform(scrollYProgress, [0, 1], [0, isMobile ? -50 : -150]);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 50, stiffness: 300 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const moveX = useTransform(springX, [0, 1920], [-10, 10]);
  const moveY = useTransform(springY, [0, 1080], [-10, 10]);

  useEffect(() => {
    if (isMobile) return;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY, isMobile]);

  const particles = useMemo(() => {
    const count = isMobile ? 15 : 40; 
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * (isMobile ? 1.5 : 2) + 0.5,
      duration: Math.random() * 15 + 10,
    }));
  }, [isMobile]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
      <motion.div 
        style={{ 
          y: y1,
          x: !isMobile ? moveX : 0,
          translateY: !isMobile ? moveY : 0,
        }}
        className="absolute inset-[-5%] opacity-[0.03] grayscale transition-opacity duration-1000"
      >
        <img 
          src="https://images.unsplash.com/photo-1547700022-77bb3e244ca9?auto=format&fit=crop&q=80&w=1920" 
          alt="Atmosphere" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/0 via-sepia/5 to-charcoal/95" />
      <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-gold/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-sand/30 blur-[0.5px]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, isMobile ? 20 : 40, 0],
            opacity: [0, 0.3, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
