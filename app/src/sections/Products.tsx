import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Droplets, Sprout, Leaf } from 'lucide-react';

const products = [
  {
    id: 'dr-soil',
    category: 'Soil Fertility Booster',
    name: 'Dr. Soil',
    description: 'Works at the soil level to improve biological activity, organic matter breakdown, and support better nutrient uptake.',
    image: '/dr-soil.png',
    benefits: [
      'Improves Biological Activity',
      'Enhances Nutrient Availability',
      'Improves Water Retention',
      'Reduces Chemical Dependency',
    ],
  },
  {
    id: 'dr-leaf',
    category: 'Foliar Growth Promoter',
    name: 'Dr. Leaf',
    description: 'A botanical formulation designed to enhance photosynthesis efficiency and overall plant vigor through micro-crystal optimization.',
    image: '/dr-leaf.png',
    benefits: [
      'Boosts Photosynthesis',
      'Expands Leaf Surface Area',
      'Increases Biomass',
      'Enhances Visual Greenness',
    ],
  },
  {
    id: 'dr-seed',
    category: 'Biological Seed Management',
    name: 'Dr. Seed',
    description: 'Introduces selected bacterial strains into the root zone to establish symbiotic nitrogen fixation from day one.',
    image: '/dr-seed.png',
    benefits: [
      'Biological N-Fixation',
      'Improves Root Nodulation',
      'Reduces Chemical N Needs',
      'Strengthens Seedling Vigor',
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

const Products = () => {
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
      id="products"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-eco-cream"
    >
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-eco-primary text-xs font-semibold tracking-widest uppercase mb-4 block">
            Our Catalog
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-eco-dark mb-6">
            Biological Stacks for Modern Agriculture.
          </h2>
          <p className="text-gray-600 text-lg">
            Our bio-solutions integrate effortlessly into existing agricultural
            practices, enabling sustainable farming through soil regeneration.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`product-card bg-white rounded-lg overflow-hidden shadow-lg transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Product Image */}
              <div className="relative h-64 lg:h-72 bg-gradient-to-b from-gray-100 to-white flex items-center justify-center p-8">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain drop-shadow-xl"
                />
              </div>

              {/* Product Content */}
              <div className="p-8">
                {/* Category */}
                <span className="text-eco-primary text-xs font-semibold tracking-widest uppercase mb-2 block">
                  {product.category}
                </span>

                {/* Name */}
                <h3 className="font-display text-2xl text-eco-dark mb-4">
                  {product.name}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Benefits */}
                <ul className="space-y-3 mb-8">
                  {product.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3">
                      <span className="w-5 h-5 rounded-full bg-eco-light flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-eco-primary" />
                      </span>
                      <span className="text-gray-700 text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Buttons */}
                <div className="flex flex-col gap-3">
                  <Link
                    to="/products"
                    className="w-full py-3 border border-gray-300 text-eco-dark font-semibold text-sm tracking-wide uppercase hover:bg-eco-primary hover:text-white hover:border-eco-primary transition-all duration-300 flex items-center justify-center gap-2 group"
                  >
                    View Technical Datasheet
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    to="/partnerships"
                    className="w-full py-3 text-eco-primary font-semibold text-sm tracking-wide uppercase hover:text-eco-dark transition-colors text-center"
                  >
                    Request Protocols
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Integrated Delivery Systems */}
        <div className={`bg-eco-dark rounded-2xl p-8 lg:p-12 transition-all duration-500 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="font-display text-2xl lg:text-3xl text-white text-center mb-4">
            <span className="italic">Integrated</span> Delivery Systems
          </h3>
          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-10">
            EcoFertile solutions are engineered for compatibility with standard equipment.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {deliverySystems.map((system) => (
              <div key={system.title} className="text-center">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-eco-accent mx-auto mb-4">
                  <system.icon className="w-8 h-8" />
                </div>
                <h4 className="text-white font-semibold text-lg mb-2">{system.title}</h4>
                <p className="text-gray-400 text-sm">{system.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
