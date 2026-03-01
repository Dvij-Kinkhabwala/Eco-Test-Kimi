import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';

const CTA = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-32 bg-eco-dark relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 relative z-10">
        <div className={`max-w-4xl mx-auto text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Heading */}
          <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl text-white mb-6">
            <span className="italic">Unlock</span> the Hidden Potential of{' '}
            <span className="italic">Your Soil</span>
          </h2>

          {/* Description */}
          <p className="text-gray-400 text-lg lg:text-xl max-w-2xl mx-auto mb-12">
            Our bio-solutions integrate effortlessly into existing agricultural
            practices, enabling sustainable farming through soil regeneration.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/products"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-eco-dark font-semibold text-sm tracking-wider uppercase hover:bg-eco-light transition-colors duration-300 group"
            >
              View Product Systems
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/partnerships"
              className="inline-flex items-center gap-3 px-8 py-4 border border-white/30 text-white font-semibold text-sm tracking-wider uppercase hover:bg-white/10 hover:border-white/50 transition-all duration-300"
            >
              <FileText className="w-4 h-4" />
              Request Strategy Brief
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
