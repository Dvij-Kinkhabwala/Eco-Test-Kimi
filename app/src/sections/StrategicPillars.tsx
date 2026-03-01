import { useEffect, useRef, useState } from 'react';
import { Database, Waves, Sprout, Droplets, Globe } from 'lucide-react';

const pillars = [
  {
    icon: Database,
    title: 'Unlocking Hidden Nutrients',
    description: 'Dr.Soil builds a soil ecosystem that unlocks trapped micro and macro nutrients, making them readily consumable by plants.',
    badge: 'Results in 30 days',
  },
  {
    icon: Waves,
    title: 'Increase in Earthworm Activity',
    description: 'Creating a favorable soil environment encourages earthworm activity, increasing soil porosity, improving water retention, and reducing water usage.',
    badge: 'Lab Validated',
  },
  {
    icon: Sprout,
    title: 'Yield & Quality Increase',
    description: 'Documented average 35% yield improvements with enhanced uniformity and resilience across climate zones.',
    badge: '+30% Avg Yield',
  },
  {
    icon: Droplets,
    title: 'Soil Reclamation',
    description: 'Restoring degraded lands using Ecofertile products that thrive where others fail.',
    badge: '100% Biological',
  },
  {
    icon: Globe,
    title: 'Carbon Sequestration',
    description: 'Enabling soil as climate infrastructure. Increase soil organic carbon through plant stabilization.',
    badge: 'SOC Enhancement',
  },
];

const StrategicPillars = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-eco-primary text-xs font-semibold tracking-widest uppercase mb-4 block">
            Core Competencies
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-eco-dark mb-6">
            Our Strategic Pillars
          </h2>
          <p className="text-gray-600 text-lg">
            Our Products are built to solve global agricultural crises through five
            specialized vectors of soil regeneration.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {pillars.map((pillar, index) => (
            <div
              key={pillar.title}
              className={`pillar-card group bg-white hover:bg-eco-light/30 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-lg bg-eco-light flex items-center justify-center text-eco-primary mb-6 group-hover:bg-eco-primary group-hover:text-white transition-colors duration-300">
                <pillar.icon className="w-6 h-6" />
              </div>

              {/* Badge */}
              <span className="inline-block px-3 py-1 bg-eco-light text-eco-primary text-xs font-medium rounded-full mb-4">
                {pillar.badge}
              </span>

              {/* Title */}
              <h3 className="font-display text-xl text-eco-dark mb-3">
                {pillar.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StrategicPillars;
