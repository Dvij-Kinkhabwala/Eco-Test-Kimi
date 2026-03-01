import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const caseStudies = [
  {
    crop: 'Leafy Vegetables',
    location: 'Central Luzon, Philippines',
    challenge: 'High pest vulnerability & soil acidity',
    yield: '+45%',
    inputs: '-40%',
    profit: '+55%',
  },
  {
    crop: 'Carrot',
    location: 'Nilgiris, India',
    challenge: 'Soil compaction & root forking',
    yield: '+40%',
    inputs: '-20%',
    profit: '+45%',
  },
  {
    crop: 'Tomato',
    location: 'Karnataka, India',
    challenge: 'Soil degradation & nutrient imbalance',
    yield: '+34%',
    inputs: '-20%',
    profit: '+45%',
  },
  {
    crop: 'Capsicum',
    location: 'Himachal Pradesh, India',
    challenge: 'Flower drop & physiological stress',
    yield: '+34%',
    inputs: '-25%',
    profit: '+38%',
  },
  {
    crop: 'Sugarcane',
    location: 'Maharashtra, India',
    challenge: 'Soil exhaustion & chemical hardening',
    yield: '+28%',
    inputs: '-35%',
    profit: '+46%',
  },
  {
    crop: 'Banana',
    location: 'Karnataka, India',
    challenge: 'Nutrient lock-up & weak anchorage',
    yield: '+25%',
    inputs: '-20%',
    profit: '+30%',
  },
];

const CaseStudies = () => {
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
      id="case-studies"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-eco-dark-bg"
    >
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-display text-4xl lg:text-5xl text-white mb-4">
            Proven in Fields.
            <br />
            <span className="text-eco-accent italic">Ready for Scale.</span>
          </h2>
          <p className="text-gray-400 text-lg">
            We move beyond anecdotal evidence. Our global field trials demonstrate
            consistent agronomic and economic improvements across diverse soil
            profiles.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((study, index) => (
            <div
              key={study.crop}
              className={`case-study-card bg-[#252525] border-l-4 border-eco-primary p-6 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-display text-xl text-white mb-1">
                    {study.crop}
                  </h3>
                  <p className="text-gray-500 text-sm">{study.challenge}</p>
                </div>
                <span className="px-3 py-1 bg-[#333] text-gray-400 text-xs uppercase tracking-wider">
                  {study.location}
                </span>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-700">
                <div>
                  <div className="text-eco-accent text-2xl font-bold">
                    {study.yield}
                  </div>
                  <div className="text-gray-500 text-xs uppercase tracking-wider mt-1">
                    Yield
                  </div>
                </div>
                <div>
                  <div className="text-eco-accent text-2xl font-bold">
                    {study.inputs}
                  </div>
                  <div className="text-gray-500 text-xs uppercase tracking-wider mt-1">
                    Inputs
                  </div>
                </div>
                <div>
                  <div className="text-eco-accent text-2xl font-bold">
                    {study.profit}
                  </div>
                  <div className="text-gray-500 text-xs uppercase tracking-wider mt-1">
                    Profit
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className={`text-center mt-12 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 text-eco-accent hover:text-white font-medium transition-colors"
          >
            View All Case Studies
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
