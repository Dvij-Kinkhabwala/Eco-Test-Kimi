import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Filter, TrendingUp, TrendingDown, MapPin, Calendar, Beaker, FileText } from 'lucide-react';

const caseStudies = [
  {
    id: 'leafy-vegetables',
    crop: 'Leafy Vegetables',
    location: 'Central Luzon, Philippines',
    region: 'Philippines',
    challenge: 'High pest vulnerability & soil acidity',
    yield: '+45%',
    inputs: '-40%',
    profit: '+55%',
    duration: '6 months',
    soilType: 'Acidic clay loam',
    methodology: 'Dr. Soil applied at land preparation, followed by Dr. Leaf foliar application every 15 days',
    results: 'Significant reduction in pest incidence, improved leaf color and size, increased marketable yield',
  },
  {
    id: 'carrot',
    crop: 'Carrot',
    location: 'Nilgiris, India',
    region: 'India',
    challenge: 'Soil compaction & root forking',
    yield: '+40%',
    inputs: '-20%',
    profit: '+45%',
    duration: '4 months',
    soilType: 'Compacted red soil',
    methodology: 'Pre-planting soil treatment with Dr. Soil, regular monitoring of soil porosity',
    results: 'Improved root development, reduced forking, uniform carrot size and shape',
  },
  {
    id: 'tomato',
    crop: 'Tomato',
    location: 'Karnataka, India',
    region: 'India',
    challenge: 'Soil degradation & nutrient imbalance',
    yield: '+34%',
    inputs: '-20%',
    profit: '+45%',
    duration: '5 months',
    soilType: 'Degraded sandy loam',
    methodology: 'Integrated approach with Dr. Soil, Dr. Leaf, and targeted micronutrient application',
    results: 'Enhanced fruit setting, improved fruit quality, extended harvest period',
  },
  {
    id: 'capsicum',
    crop: 'Capsicum',
    location: 'Himachal Pradesh, India',
    region: 'India',
    challenge: 'Flower drop & physiological stress',
    yield: '+34%',
    inputs: '-25%',
    profit: '+38%',
    duration: '6 months',
    soilType: 'Mountain soil with low organic matter',
    methodology: 'Dr. Soil for soil health, Dr. Leaf for stress management during flowering',
    results: 'Reduced flower drop, improved fruit retention, better stress tolerance',
  },
  {
    id: 'sugarcane',
    crop: 'Sugarcane',
    location: 'Maharashtra, India',
    region: 'India',
    challenge: 'Soil exhaustion & chemical hardening',
    yield: '+28%',
    inputs: '-35%',
    profit: '+46%',
    duration: '12 months',
    soilType: 'Chemically degraded black cotton soil',
    methodology: 'Comprehensive soil regeneration program with Dr. Soil and organic amendments',
    results: 'Restored soil structure, increased cane girth and height, improved juice quality',
  },
  {
    id: 'banana',
    crop: 'Banana',
    location: 'Karnataka, India',
    region: 'India',
    challenge: 'Nutrient lock-up & weak anchorage',
    yield: '+25%',
    inputs: '-20%',
    profit: '+30%',
    duration: '12 months',
    soilType: 'Lateritic soil with poor drainage',
    methodology: 'Dr. Soil for nutrient availability, improved root zone management',
    results: 'Stronger root system, better bunch filling, reduced lodging',
  },
  {
    id: 'maize',
    crop: 'Maize',
    location: 'Nakuru, Kenya',
    region: 'Kenya',
    challenge: 'Low nutrient availability & drought stress',
    yield: '+22%',
    inputs: '-25%',
    profit: '+35%',
    duration: '4 months',
    soilType: 'Low fertility volcanic soil',
    methodology: 'Dr. Seed treatment combined with Dr. Soil for sustained nutrition',
    results: 'Improved germination, better drought tolerance, increased cob size',
  },
  {
    id: 'coffee',
    crop: 'Coffee',
    location: 'Karnataka, India',
    region: 'India',
    challenge: 'Soil acidity, berry drop & rust disease',
    yield: '+19%',
    inputs: '-25%',
    profit: '+32%',
    duration: '12 months',
    soilType: 'Acidic lateritic soil',
    methodology: 'Dr. Soil for pH management, Dr. Leaf for plant vigor and disease resistance',
    results: 'Reduced berry drop, improved bean size, enhanced disease resistance',
  },
];

const filterOptions = {
  crops: ['All Crops', 'Sugarcane', 'Carrot', 'Leafy Vegetables', 'Tomato', 'Capsicum', 'Banana', 'Maize', 'Coffee'],
  regions: ['All Regions', 'India', 'Philippines', 'Kenya'],
};

const CaseStudiesPage = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState('All Crops');
  const [selectedRegion, setSelectedRegion] = useState('All Regions');
  const [selectedStudy, setSelectedStudy] = useState<typeof caseStudies[0] | null>(null);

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

  const filteredStudies = caseStudies.filter((study) => {
    const cropMatch = selectedCrop === 'All Crops' || study.crop === selectedCrop;
    const regionMatch = selectedRegion === 'All Regions' || study.region === selectedRegion;
    return cropMatch && regionMatch;
  });

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 bg-eco-dark-bg">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-eco-accent text-xs font-semibold tracking-widest uppercase mb-4 block">
            Evidence of Performance
          </span>
          <h1 className="font-display text-4xl lg:text-5xl xl:text-6xl text-white mb-4">
            Real-World Results
            <br />
            <span className="text-eco-accent italic">Across Global Biomes.</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Our multi-year field trials demonstrate consistent productivity gains.
            Sort through our validated data to see EcoFertile in action.
          </p>
        </div>

        {/* Filters */}
        <div className={`flex flex-wrap items-center justify-center gap-4 mb-12 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <Filter className="w-4 h-4" />
            <span>Filters:</span>
          </div>
          <select
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            className="px-4 py-2 bg-[#252525] text-white text-sm rounded-lg border border-gray-700 focus:border-eco-accent focus:outline-none"
          >
            {filterOptions.crops.map((crop) => (
              <option key={crop} value={crop}>{crop}</option>
            ))}
          </select>
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="px-4 py-2 bg-[#252525] text-white text-sm rounded-lg border border-gray-700 focus:border-eco-accent focus:outline-none"
          >
            {filterOptions.regions.map((region) => (
              <option key={region} value={region}>{region}</option>
            ))}
          </select>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredStudies.map((study, index) => (
            <div
              key={study.id}
              onClick={() => setSelectedStudy(study)}
              className={`case-study-card bg-[#252525] border-l-4 border-eco-primary p-6 cursor-pointer transition-all duration-500 hover:translate-y-[-4px] ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 bg-eco-primary/20 text-eco-accent text-xs uppercase tracking-wider rounded">
                  Validated Trial
                </span>
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 text-gray-500 text-xs mb-2">
                <MapPin className="w-3 h-3" />
                {study.location}
              </div>

              {/* Header */}
              <h3 className="font-display text-xl text-white mb-1">
                {study.crop}
              </h3>
              <p className="text-gray-500 text-sm mb-4">{study.challenge}</p>

              {/* Stats */}
              <div className="space-y-3 pt-4 border-t border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-eco-accent" />
                    <span className="text-gray-400 text-xs">Yield Increase</span>
                  </div>
                  <span className="text-eco-accent font-bold">{study.yield}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingDown className="w-4 h-4 text-eco-accent" />
                    <span className="text-gray-400 text-xs">Chemical Use</span>
                  </div>
                  <span className="text-eco-accent font-bold">{study.inputs}</span>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-6 pt-4 border-t border-gray-700">
                <button className="text-eco-accent hover:text-white text-sm font-medium transition-colors flex items-center gap-1">
                  View Full Report
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Detail Modal */}
        {selectedStudy && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-[#1a1a1a] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className="px-3 py-1 bg-eco-primary/20 text-eco-accent text-xs uppercase tracking-wider rounded">
                      Validated Trial
                    </span>
                    <h2 className="font-display text-3xl text-white mt-3">{selectedStudy.crop}</h2>
                    <div className="flex items-center gap-4 mt-2 text-gray-400 text-sm">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {selectedStudy.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {selectedStudy.duration}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedStudy(null)}
                    className="text-gray-400 hover:text-white text-2xl"
                  >
                    &times;
                  </button>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-[#252525] rounded-xl p-6 text-center">
                    <div className="text-eco-accent text-3xl font-bold">{selectedStudy.yield}</div>
                    <div className="text-gray-400 text-sm mt-1">Yield Increase</div>
                  </div>
                  <div className="bg-[#252525] rounded-xl p-6 text-center">
                    <div className="text-eco-accent text-3xl font-bold">{selectedStudy.inputs}</div>
                    <div className="text-gray-400 text-sm mt-1">Chemical Reduction</div>
                  </div>
                  <div className="bg-[#252525] rounded-xl p-6 text-center">
                    <div className="text-eco-accent text-3xl font-bold">{selectedStudy.profit}</div>
                    <div className="text-gray-400 text-sm mt-1">Profit Increase</div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                      <Beaker className="w-5 h-5 text-eco-accent" />
                      Challenge
                    </h3>
                    <p className="text-gray-400">{selectedStudy.challenge}</p>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-eco-accent" />
                      Methodology
                    </h3>
                    <p className="text-gray-400">{selectedStudy.methodology}</p>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-eco-accent" />
                      Results
                    </h3>
                    <p className="text-gray-400">{selectedStudy.results}</p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-700 flex gap-4">
                  <button className="flex-1 py-3 bg-eco-primary text-white font-semibold text-sm uppercase tracking-wide hover:bg-eco-dark transition-colors">
                    Download Full Report
                  </button>
                  <button 
                    onClick={() => setSelectedStudy(null)}
                    className="px-6 py-3 border border-gray-600 text-gray-400 hover:text-white hover:border-white transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CaseStudiesPage;
