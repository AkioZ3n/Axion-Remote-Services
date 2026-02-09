import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { MessageSquareText, ArrowRight } from 'lucide-react';

export const StickyCTA: React.FC = () => {
  const { pathname } = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling down 500px (approx past hero)
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // Check initially in case of refresh with scroll position
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Don't show on contact page
  if (pathname === '/contact') return null;

  return (
    <div 
      className={`fixed bottom-6 right-6 z-40 transition-all duration-500 ease-out transform md:bottom-10 md:right-10 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'
      }`}
    >
      <Link 
        to="/contact" 
        className="group flex items-center gap-3 rounded-full bg-navy p-1.5 pr-6 text-white shadow-2xl transition-all duration-300 hover:bg-primary hover:text-navy hover:-translate-y-1 hover:shadow-primary/30 border border-white/10 hover:border-transparent backdrop-blur-sm"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-navy group-hover:bg-white group-hover:text-primary transition-colors shadow-sm">
            <MessageSquareText size={20} />
        </div>
        <div className="flex flex-col items-start leading-none gap-1">
            <span className="text-[9px] font-bold uppercase tracking-widest opacity-80 group-hover:opacity-100">Ready to Scale?</span>
            <span className="text-sm font-black tracking-tight">Get a Proposal</span>
        </div>
        <ArrowRight size={16} className="ml-1 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </div>
  );
};