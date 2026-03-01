import { useEffect, useRef, useState } from 'react';
import { Globe, Leaf, TrendingDown } from 'lucide-react';

interface StatItemProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  suffix?: string;
  delay: number;
}

const StatItem = ({ icon, value, label, suffix = '', delay }: StatItemProps) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const numericValue = parseInt(value.replace(/\D/g, ''));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const timeout = setTimeout(() => {
      const duration = 2000;
      const steps = 60;
      const increment = numericValue / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          setCount(numericValue);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }, delay);

    return () => clearTimeout(timeout);
  }, [isVisible, numericValue, delay]);

  return (
    <div ref={ref} className="flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: `${delay}ms` }}>
      <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-eco-accent">
        {icon}
      </div>
      <div>
        <div className="stat-number text-4xl lg:text-5xl font-bold text-white">
          {count}{suffix}
        </div>
        <div className="text-white/70 text-xs uppercase tracking-widest mt-1">
          {label}
        </div>
      </div>
    </div>
  );
};

const MarketLeadership = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-white"
    >
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl text-eco-dark leading-tight mb-6">
              Market Leadership
              <br />
              <span className="text-eco-primary">Science-Driven</span>
              <br />
              Regenerative Impact.
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
              EcoFertile develops soil-first Bio-solutions that restore soil
              ecosystem & improve nutrient efficiency to support earthworm activity
              and stable crop performance across diverse farming systems.
            </p>
          </div>

          {/* Right Content - Image */}
          <div className={`relative transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img
                src="/hero-bg.jpg"
                alt="Field trial visualization"
                className="w-full h-80 lg:h-96 object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-4 rounded">
                <p className="text-xs text-gray-500 italic">
                  Verified field trial visualization, Q4 2024
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="mt-20 bg-eco-dark py-12 lg:py-16">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 justify-items-center">
            <StatItem
              icon={<Globe className="w-6 h-6" />}
              value="5"
              suffix="+"
              label="International Hubs"
              delay={0}
            />
            <StatItem
              icon={<Leaf className="w-6 h-6" />}
              value="45"
              suffix="k+"
              label="Hectares Validated"
              delay={200}
            />
            <StatItem
              icon={<TrendingDown className="w-6 h-6" />}
              value="40"
              suffix="%"
              label="Chemical Reduction"
              delay={400}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketLeadership;
