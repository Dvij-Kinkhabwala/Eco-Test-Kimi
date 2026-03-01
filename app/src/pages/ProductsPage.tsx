import { useEffect, useRef, useState } from 'react';
import { Check, Droplets, Sprout, Leaf, Download, FileText, Beaker, Microscope } from 'lucide-react';

const products = [
  {
    id: 'dr-soil',
    category: 'Soil Fertility Booster',
    name: 'Dr. Soil',
    tagline: 'Works at the soil level to improve biological activity, organic matter breakdown, and support better nutrient uptake.',
    image: '/dr-soil.png',
    benefits: [
      'Improves Biological Activity',
      'Enhances Nutrient Availability',
      'Improves Water Retention',
      'Reduces Chemical Dependency',
    ],
    technicalSpecs: {
      composition: 'Proprietary blend of beneficial microorganisms including Bacillus subtilis, Trichoderma harzianum, and organic matter decomposers',
      application: 'Soil application via drip irrigation, fertigation, or direct soil drench',
      dosage: '2-3 kg per acre depending on soil condition and crop type',
      shelfLife: '24 months when stored in cool, dry conditions',
      compatibility: 'Compatible with most organic inputs and micronutrients',
    },
    applicationProtocol: [
      'Apply during land preparation or early crop stage',
      'Mix thoroughly with water before application',
      'Ensure even distribution across the soil surface',
      'Follow with light irrigation if not using drip system',
    ],
  },
  {
    id: 'dr-leaf',
    category: 'Foliar Growth Promoter',
    name: 'Dr. Leaf',
    tagline: 'A botanical formulation designed to enhance photosynthesis efficiency and overall plant vigor through micro-crystal optimization.',
    image: '/dr-leaf.png',
    benefits: [
      'Boosts Photosynthesis',
      'Expands Leaf Surface Area',
      'Increases Biomass',
      'Enhances Visual Greenness',
    ],
    technicalSpecs: {
      composition: 'Botanical extracts with micro-crystal technology, amino acids, and natural growth promoters',
      application: 'Foliar spray on leaf surfaces',
      dosage: '2-3 ml per liter of water',
      shelfLife: '18 months when stored away from direct sunlight',
      compatibility: 'Compatible with most pesticides and foliar fertilizers',
    },
    applicationProtocol: [
      'Apply during early morning or late afternoon',
      'Ensure thorough coverage of leaf surfaces',
      'Avoid application during extreme heat or rain',
      'Repeat every 15-20 days for optimal results',
    ],
  },
  {
    id: 'dr-seed',
    category: 'Biological Seed Management',
    name: 'Dr. Seed',
    tagline: 'Introduces selected bacterial strains into the root zone to establish symbiotic nitrogen fixation from day one.',
    image: '/dr-seed.png',
    benefits: [
      'Biological N-Fixation',
      'Improves Root Nodulation',
      'Reduces Chemical N Needs',
      'Strengthens Seedling Vigor',
    ],
    technicalSpecs: {
      composition: 'Rhizobium and Azotobacter strains with carrier medium for seed coating',
      application: 'Seed treatment before sowing',
      dosage: '10-20 g per kg of seed depending on seed size',
      shelfLife: '12 months when stored in refrigerated conditions',
      compatibility: 'Compatible with most seed treatment fungicides (check compatibility before use)',
    },
    applicationProtocol: [
      'Mix with seeds 24 hours before sowing',
      'Ensure uniform coating on all seeds',
      'Dry in shade for 30 minutes before sowing',
      'Sow treated seeds immediately for best results',
    ],
  },
];

const deliverySystems = [
  {
    icon: Droplets,
    title: 'Drip & Fertigation',
    description: 'Fine-filtered Biological spores that prevent clogging in precision irrigation lines.',
  },
  {
    icon: Sprout,
    title: 'Seed Encapsulation',
    description: 'Direct-contact bacterial coatings that activate upon initial root emergence.',
  },
  {
    icon: Leaf,
    title: 'Foliar Absorption',
    description: 'Enhanced surfactants for rapid stomatal uptake without leaf-surface burn.',
  },
];

const ProductsPage = () => {
  const [activeProduct, setActiveProduct] = useState(products[0]);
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
    <section ref={sectionRef} className="py-20 lg:py-32 bg-eco-cream">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-eco-primary text-xs font-semibold tracking-widest uppercase mb-4 block">
            Our Catalog
          </span>
          <h1 className="font-display text-4xl lg:text-5xl xl:text-6xl text-eco-dark mb-6">
            Biological Stacks for Modern Agriculture.
          </h1>
          <p className="text-gray-600 text-lg">
            Our bio-solutions integrate effortlessly into existing agricultural
            practices, enabling sustainable farming through soil regeneration.
          </p>
        </div>

        {/* Product Selector */}
        <div className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {products.map((product) => (
            <button
              key={product.id}
              onClick={() => setActiveProduct(product)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeProduct.id === product.id
                  ? 'bg-eco-primary text-white'
                  : 'bg-white text-gray-700 hover:bg-eco-light'
              }`}
            >
              {product.name}
            </button>
          ))}
        </div>

        {/* Active Product Detail */}
        <div className={`bg-white rounded-2xl shadow-xl overflow-hidden mb-20 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Product Image */}
            <div className="bg-gradient-to-br from-gray-100 to-white p-12 flex items-center justify-center">
              <img
                src={activeProduct.image}
                alt={activeProduct.name}
                className="max-h-80 max-w-full object-contain drop-shadow-2xl"
              />
            </div>

            {/* Product Info */}
            <div className="p-8 lg:p-12">
              <span className="text-eco-primary text-xs font-semibold tracking-widest uppercase mb-2 block">
                {activeProduct.category}
              </span>
              <h2 className="font-display text-3xl lg:text-4xl text-eco-dark mb-4">
                {activeProduct.name}
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                {activeProduct.tagline}
              </p>

              {/* Benefits */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-4">Key Benefits</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeProduct.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3">
                      <span className="w-5 h-5 rounded-full bg-eco-light flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-eco-primary" />
                      </span>
                      <span className="text-gray-700 text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                <button className="inline-flex items-center gap-2 px-6 py-3 bg-eco-primary text-white font-semibold text-sm tracking-wide uppercase hover:bg-eco-dark transition-colors">
                  <Download className="w-4 h-4" />
                  View Technical Datasheet
                </button>
                <button className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 text-eco-dark font-semibold text-sm tracking-wide uppercase hover:bg-eco-light transition-colors">
                  <FileText className="w-4 h-4" />
                  Request Protocols
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className={`bg-white rounded-2xl shadow-lg p-8 lg:p-12 mb-20 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="font-display text-2xl text-eco-dark mb-8 flex items-center gap-3">
            <Beaker className="w-6 h-6 text-eco-primary" />
            Technical Specifications
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-eco-cream rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-2">Composition</h4>
              <p className="text-gray-600 text-sm">{activeProduct.technicalSpecs.composition}</p>
            </div>
            <div className="bg-eco-cream rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-2">Application Method</h4>
              <p className="text-gray-600 text-sm">{activeProduct.technicalSpecs.application}</p>
            </div>
            <div className="bg-eco-cream rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-2">Recommended Dosage</h4>
              <p className="text-gray-600 text-sm">{activeProduct.technicalSpecs.dosage}</p>
            </div>
            <div className="bg-eco-cream rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-2">Shelf Life</h4>
              <p className="text-gray-600 text-sm">{activeProduct.technicalSpecs.shelfLife}</p>
            </div>
            <div className="bg-eco-cream rounded-xl p-6 md:col-span-2 lg:col-span-2">
              <h4 className="font-semibold text-gray-900 mb-2">Compatibility</h4>
              <p className="text-gray-600 text-sm">{activeProduct.technicalSpecs.compatibility}</p>
            </div>
          </div>
        </div>

        {/* Application Protocol */}
        <div className={`bg-eco-dark rounded-2xl p-8 lg:p-12 mb-20 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="font-display text-2xl text-white mb-8 flex items-center gap-3">
            <Microscope className="w-6 h-6 text-eco-accent" />
            Application Protocol
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {activeProduct.applicationProtocol.map((step, index) => (
              <div key={index} className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-full bg-eco-primary flex items-center justify-center text-white font-bold flex-shrink-0">
                  {index + 1}
                </span>
                <p className="text-gray-300">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Integrated Delivery Systems */}
        <div className={`bg-eco-primary rounded-2xl p-8 lg:p-12 transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="font-display text-2xl lg:text-3xl text-white text-center mb-4">
            <span className="italic">Integrated</span> Delivery Systems
          </h3>
          <p className="text-white/70 text-center max-w-2xl mx-auto mb-10">
            EcoFertile solutions are engineered for compatibility with standard equipment.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {deliverySystems.map((system) => (
              <div key={system.title} className="text-center">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-white mx-auto mb-4">
                  <system.icon className="w-8 h-8" />
                </div>
                <h4 className="text-white font-semibold text-lg mb-2">{system.title}</h4>
                <p className="text-white/70 text-sm">{system.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsPage;
