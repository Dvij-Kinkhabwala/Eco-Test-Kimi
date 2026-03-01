import { useEffect, useRef, useState } from 'react';
import { Lightbulb, RefreshCw, Shield, Users, Handshake } from 'lucide-react';

const principles = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Advancing Bio-Solutions through practical research.',
  },
  {
    icon: RefreshCw,
    title: 'Regeneration',
    description: 'Restoring soil ecosystems for climate resilience.',
  },
  {
    icon: Shield,
    title: 'Integrity',
    description: 'Honest, transparent science farmers can trust.',
  },
  {
    icon: Users,
    title: 'Empowerment',
    description: 'Empowering farmers with affordable, regenerative bio solutions.',
  },
  {
    icon: Handshake,
    title: 'Collaboration',
    description: 'Growing impact with global farming communities.',
  },
];

const manifestoPoints = [
  'Every drop of our bio-inputs carries that promise.',
  'Every field we help revive becomes proof.',
  'Every farmer who experiences stronger roots, greener leaves, heavier fruit, and lighter costs becomes part of the story.',
];

const AboutUs = () => {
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
    <section
      id="about"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-white"
    >
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Mission Section */}
        <div className={`max-w-4xl mx-auto text-center mb-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-eco-primary text-xs font-semibold tracking-widest uppercase mb-4 block">
            Our Mission
          </span>
          <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl text-eco-dark mb-8">
            Regenerating soils,
            <br />
            <span className="italic text-eco-primary">Sustaining lives.</span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            We regenerate soil health for farmers and agricultural partners worldwide with 
            accessible, science backed Bio-solutions that restore soil health, improve yields, 
            reduce reliance on chemical inputs, increase soil organic carbon, and strengthen 
            food security, livelihoods, and climate resilience.
          </p>
          <div className="mt-8">
            <p className="font-display text-2xl lg:text-3xl text-eco-primary italic">
              "The soil is ready to awaken."
            </p>
          </div>
        </div>

        {/* Foundation Section */}
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div>
            <span className="text-eco-primary text-xs font-semibold tracking-widest uppercase mb-4 block">
              The Foundation
            </span>
            <h3 className="font-display text-3xl lg:text-4xl text-eco-dark mb-6">
              Ancient Wisdom & Science.
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              EcoFertile was born from an unshakable belief: healthy soil is not a resource 
              to be mined; it is a living partner to be revived.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We stand at the crossing of timeless truth and cutting-edge biotechnology. 
              Our bio-solutions don't just feed plants, they create an ecosystem for them to thrive.
            </p>
          </div>
          <div className="flex justify-center gap-8">
            <div className="text-center">
              <div className="text-5xl lg:text-6xl font-display font-bold text-eco-primary mb-2">100%</div>
              <div className="text-gray-600 text-sm uppercase tracking-wider">Chemical Free</div>
            </div>
            <div className="text-center">
              <div className="text-5xl lg:text-6xl font-display font-bold text-eco-primary mb-2">100%</div>
              <div className="text-gray-600 text-sm uppercase tracking-wider">pH Stabilization</div>
            </div>
          </div>
        </div>

        {/* Guiding Principles */}
        <div className={`mb-20 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="font-display text-2xl lg:text-3xl text-eco-dark text-center mb-12">
            <span className="italic">Our Guiding</span> Principles
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {principles.map((principle) => (
              <div 
                key={principle.title}
                className="text-center p-6 bg-eco-cream rounded-lg hover:bg-eco-light transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-eco-primary flex items-center justify-center text-white mx-auto mb-4">
                  <principle.icon className="w-6 h-6" />
                </div>
                <h4 className="font-display text-lg text-eco-dark mb-2">{principle.title}</h4>
                <p className="text-gray-600 text-sm">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Manifesto Section */}
        <div className={`bg-eco-dark rounded-2xl p-8 lg:p-16 mb-20 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="font-display text-3xl lg:text-4xl text-white text-center mb-4">
            This is not just a company.
            <br />
            <span className="italic text-eco-accent">It is a movement.</span>
          </h3>
          
          <div className="max-w-3xl mx-auto text-center mb-10">
            <p className="text-gray-300 text-lg mb-4">
              A movement of <span className="text-white font-semibold">farmers</span> who refuse to accept declining yields as fate.
            </p>
            <p className="text-gray-300 text-lg mb-4">
              A movement of <span className="text-white font-semibold">agronomists</span> who believe Biological Solutions can out-perform chemicals.
            </p>
            <p className="text-gray-300 text-lg mb-8">
              A movement of <span className="text-white font-semibold">dreamers</span> who see barren land and envision green abundance.
            </p>
            
            <blockquote className="font-display text-xl lg:text-2xl text-eco-accent italic border-l-4 border-eco-accent pl-6 text-left">
              "A movement rooted in the understanding that when we heal the soil, we heal ourselves, our families, our food, and our future."
            </blockquote>
          </div>

          {/* Manifesto Points */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-10">
            {manifestoPoints.map((point, index) => (
              <div key={index} className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-full bg-eco-primary flex items-center justify-center text-white font-bold flex-shrink-0">
                  {index + 1}
                </span>
                <p className="text-gray-300 text-sm">{point}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-white font-semibold text-lg mb-4">We invite you to join us.</p>
            <p className="text-gray-400 text-sm max-w-2xl mx-auto">
              Whether you farm one acre or thousands, whether your soil is tired or nearly lost, 
              whether you are just beginning or have farmed for decades—Ecofertile is here for you.
            </p>
          </div>
        </div>

        {/* Call to Action within About */}
        <div className={`text-center mb-20 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <span className="text-eco-dark font-display text-lg">Together, we turn waste into wealth.</span>
            <span className="text-eco-primary">•</span>
            <span className="text-eco-dark font-display text-lg">Together, we silence the burn of crop residue and let the earth sing again.</span>
            <span className="text-eco-primary">•</span>
            <span className="text-eco-dark font-display text-lg">Together, we prove that the oldest wisdom and the newest science can meet.</span>
          </div>
          
          <div className="bg-eco-primary/10 rounded-xl p-8 max-w-3xl mx-auto">
            <p className="font-display text-2xl text-eco-dark mb-4">
              The soil is ready to awaken. • The Earth is waiting. • The future is calling.
            </p>
            <p className="text-eco-primary font-display text-3xl italic mb-4">Will you answer?</p>
            <p className="text-gray-600">Welcome to Ecofertile.</p>
            <p className="text-eco-primary italic mt-2">Let's regenerate the earth—one living field at a time.</p>
          </div>
        </div>

        {/* Soil Crisis Section */}
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div>
            <span className="text-eco-primary text-xs font-semibold tracking-widest uppercase mb-4 block">
              The Global Context
            </span>
            <h3 className="font-display text-3xl lg:text-4xl text-eco-dark mb-6">
              <span className="italic">The</span> Soil Crisis
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Decades of chemical intensive farming have degraded soils and reduced yield resilience. 
              These practices deliver short term gains while steadily eroding the soil ecosystem 
              agriculture depends on to thrive.
            </p>
            <p className="text-gray-600 leading-relaxed">
              EcoFertile aims to address this crisis by rebuilding soil ecosystem with accessible, 
              science backed bio solutions that restore resilience, productivity, and long term soil health.
            </p>
          </div>
          <div className="bg-eco-dark rounded-2xl p-8 lg:p-12 text-center">
            <p className="font-display text-2xl lg:text-3xl text-white italic leading-relaxed">
              Biological restoration
              <br />
              <span className="text-eco-accent">is the only path</span>
              <br />
              to resilience.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
