import { useEffect, useRef, useState } from 'react';
import { Lightbulb, RefreshCw, Shield, Users, Handshake, Globe, Target, Heart } from 'lucide-react';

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
  {
    number: '01',
    text: 'Every drop of our bio-inputs carries that promise.',
  },
  {
    number: '02',
    text: 'Every field we help revive becomes proof.',
  },
  {
    number: '03',
    text: 'Every farmer who experiences stronger roots, greener leaves, heavier fruit, and lighter costs becomes part of the story.',
  },
];

const globalPresence = [
  { country: 'India', operations: 'Headquarters & Manufacturing' },
  { country: 'Kenya', operations: 'East African Operations' },
  { country: 'Philippines', operations: 'Southeast Asian Hub' },
  { country: 'Cambodia', operations: 'Regional Distribution' },
];

const AboutPage = () => {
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
        {/* Hero Section */}
        <div className={`max-w-4xl mx-auto text-center mb-24 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-eco-primary text-xs font-semibold tracking-widest uppercase mb-4 block">
            Our Mission
          </span>
          <h1 className="font-display text-5xl lg:text-6xl xl:text-7xl text-eco-dark mb-8">
            Regenerating soils,
            <br />
            <span className="italic text-eco-primary">Sustaining lives.</span>
          </h1>
          <p className="text-gray-600 text-xl leading-relaxed max-w-3xl mx-auto">
            We regenerate soil health for farmers and agricultural partners worldwide with 
            accessible, science backed Bio-solutions that restore soil health, improve yields, 
            reduce reliance on chemical inputs, increase soil organic carbon, and strengthen 
            food security, livelihoods, and climate resilience.
          </p>
          <div className="mt-10">
            <p className="font-display text-3xl lg:text-4xl text-eco-primary italic">
              "The soil is ready to awaken."
            </p>
          </div>
        </div>

        {/* Foundation Section */}
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div>
            <span className="text-eco-primary text-xs font-semibold tracking-widest uppercase mb-4 block">
              The Foundation
            </span>
            <h2 className="font-display text-4xl lg:text-5xl text-eco-dark mb-6">
              Ancient Wisdom & Science.
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              EcoFertile was born from an unshakable belief: healthy soil is not a resource 
              to be mined; it is a living partner to be revived.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              We stand at the crossing of timeless truth and cutting-edge biotechnology. 
              Our bio-solutions don't just feed plants, they create an ecosystem for them to thrive.
            </p>
            <div className="flex items-center gap-4 mt-8">
              <div className="w-12 h-12 rounded-full bg-eco-light flex items-center justify-center">
                <Target className="w-6 h-6 text-eco-primary" />
              </div>
              <div>
                <p className="font-semibold text-eco-dark">Our Goal</p>
                <p className="text-gray-600 text-sm">Transform agriculture through soil-first innovation</p>
              </div>
            </div>
          </div>
          <div className="bg-eco-cream rounded-2xl p-10">
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="text-6xl lg:text-7xl font-display font-bold text-eco-primary mb-2">100%</div>
                <div className="text-gray-600 uppercase tracking-wider text-sm">Chemical Free</div>
              </div>
              <div className="text-center">
                <div className="text-6xl lg:text-7xl font-display font-bold text-eco-primary mb-2">100%</div>
                <div className="text-gray-600 uppercase tracking-wider text-sm">pH Stabilization</div>
              </div>
              <div className="text-center col-span-2 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-center gap-2 text-eco-primary">
                  <Heart className="w-5 h-5" />
                  <span className="font-medium">Made with love for the earth</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Guiding Principles */}
        <div className={`mb-24 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-display text-3xl lg:text-4xl text-eco-dark text-center mb-4">
            <span className="italic">Our Guiding</span> Principles
          </h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            These core values drive every decision we make and every product we develop.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {principles.map((principle) => (
              <div 
                key={principle.title}
                className="text-center p-8 bg-eco-cream rounded-xl hover:bg-eco-light transition-colors duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-eco-primary flex items-center justify-center text-white mx-auto mb-5">
                  <principle.icon className="w-7 h-7" />
                </div>
                <h4 className="font-display text-xl text-eco-dark mb-3">{principle.title}</h4>
                <p className="text-gray-600 text-sm">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Manifesto Section */}
        <div className={`bg-eco-dark rounded-3xl p-10 lg:p-16 mb-24 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-display text-4xl lg:text-5xl text-white text-center mb-4">
            This is not just a company.
            <br />
            <span className="italic text-eco-accent">It is a movement.</span>
          </h2>
          
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-gray-300 text-xl mb-4">
              A movement of <span className="text-white font-semibold">farmers</span> who refuse to accept declining yields as fate.
            </p>
            <p className="text-gray-300 text-xl mb-4">
              A movement of <span className="text-white font-semibold">agronomists</span> who believe Biological Solutions can out-perform chemicals.
            </p>
            <p className="text-gray-300 text-xl mb-10">
              A movement of <span className="text-white font-semibold">dreamers</span> who see barren land and envision green abundance.
            </p>
            
            <blockquote className="font-display text-2xl lg:text-3xl text-eco-accent italic border-l-4 border-eco-accent pl-8 py-4 text-left">
              "A movement rooted in the understanding that when we heal the soil, we heal ourselves, our families, our food, and our future."
            </blockquote>
          </div>

          {/* Manifesto Points */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
            {manifestoPoints.map((point) => (
              <div key={point.number} className="flex items-start gap-4">
                <span className="text-4xl font-display font-bold text-eco-primary/30">
                  {point.number}
                </span>
                <p className="text-gray-300 pt-2">{point.text}</p>
              </div>
            ))}
          </div>

          <div className="text-center max-w-2xl mx-auto">
            <p className="text-white font-semibold text-xl mb-4">We invite you to join us.</p>
            <p className="text-gray-400">
              Whether you farm one acre or thousands, whether your soil is tired or nearly lost, 
              whether you are just beginning or have farmed for decades—Ecofertile is here for you.
            </p>
          </div>
        </div>

        {/* Together Section */}
        <div className={`text-center mb-24 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mb-10">
            <span className="text-eco-dark font-display text-xl">Together, we turn waste into wealth.</span>
            <span className="text-eco-primary text-xl">•</span>
            <span className="text-eco-dark font-display text-xl">Together, we silence the burn of crop residue.</span>
            <span className="text-eco-primary text-xl">•</span>
            <span className="text-eco-dark font-display text-xl">Together, we let the earth sing again.</span>
          </div>
          
          <div className="bg-gradient-to-br from-eco-primary to-eco-dark rounded-3xl p-10 lg:p-16 max-w-4xl mx-auto">
            <p className="font-display text-2xl lg:text-3xl text-white mb-4">
              The soil is ready to awaken. • The Earth is waiting. • The future is calling.
            </p>
            <p className="text-eco-accent font-display text-4xl lg:text-5xl italic mb-6">Will you answer?</p>
            <p className="text-white/80 text-lg mb-2">Welcome to Ecofertile.</p>
            <p className="text-eco-accent italic text-lg">Let's regenerate the earth—one living field at a time.</p>
          </div>
        </div>

        {/* Global Context - Soil Crisis */}
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24 transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div>
            <span className="text-eco-primary text-xs font-semibold tracking-widest uppercase mb-4 block">
              The Global Context
            </span>
            <h2 className="font-display text-4xl lg:text-5xl text-eco-dark mb-6">
              <span className="italic">The</span> Soil Crisis
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Decades of chemical intensive farming have degraded soils and reduced yield resilience. 
              These practices deliver short term gains while steadily eroding the soil ecosystem 
              agriculture depends on to thrive.
            </p>
            <p className="text-gray-600 leading-relaxed">
              EcoFertile aims to address this crisis by rebuilding soil ecosystem with accessible, 
              science backed bio solutions that restore resilience, productivity, and long term soil health.
            </p>
          </div>
          <div className="bg-eco-dark rounded-3xl p-10 lg:p-16 text-center">
            <p className="font-display text-3xl lg:text-4xl text-white italic leading-relaxed">
              Biological restoration
              <br />
              <span className="text-eco-accent">is the only path</span>
              <br />
              to resilience.
            </p>
          </div>
        </div>

        {/* Global Presence */}
        <div className={`transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-display text-3xl lg:text-4xl text-eco-dark text-center mb-4">
            <span className="italic">Global</span> Presence
          </h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Expanding our reach to serve farming communities worldwide.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {globalPresence.map((location) => (
              <div key={location.country} className="bg-eco-cream rounded-xl p-6 text-center hover:bg-eco-light transition-colors">
                <Globe className="w-8 h-8 text-eco-primary mx-auto mb-3" />
                <h4 className="font-display text-lg text-eco-dark mb-1">{location.country}</h4>
                <p className="text-gray-600 text-sm">{location.operations}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
