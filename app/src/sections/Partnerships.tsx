import { useEffect, useRef, useState } from 'react';
import { MapPin, Mail, Globe, Building2, Sprout, Leaf, Handshake } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Headquarters',
    content: 'Bengaluru, KA, India',
  },
  {
    icon: Globe,
    title: 'International Operations',
    content: 'Kenya • Philippines • Cambodia',
  },
  {
    icon: Mail,
    title: 'Inquiries',
    content: 'partnerships@ecofertile.com',
  },
];

const partnerTypes = [
  { id: 'distribution', label: 'Distribution', icon: Building2 },
  { id: 'growers', label: 'Growers', icon: Sprout },
  { id: 'esg', label: 'ESG / Carbon', icon: Leaf },
  { id: 'ngos', label: 'NGOs', icon: Handshake },
];

const emailContacts = [
  {
    title: 'For Investors',
    description: 'Seeking information regarding our Series A expansion and global IP portfolio?',
    email: 'invest@ecofertile.com',
  },
  {
    title: 'Technical Support',
    description: 'Existing partners requiring application protocols or lab reports?',
    email: 'support@ecofertile.com',
  },
  {
    title: 'Media & ESG',
    description: 'Inquiries regarding our carbon sequestration data or regenerative impact reporting?',
    email: 'impact@ecofertile.com',
  },
];

const Partnerships = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    inquiryType: 'distribution',
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you for your inquiry! We will get back to you soon.');
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-eco-cream"
    >
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-eco-primary text-xs font-semibold tracking-widest uppercase mb-4 block">
            Partner With Us
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-eco-dark mb-6">
            Scale Your Impact.
          </h2>
          <p className="text-gray-600 text-lg">
            We are actively expanding our global distribution network and establishing 
            large-scale reclamation projects. Select your path below to begin the dialogue.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {contactInfo.map((info) => (
            <div key={info.title} className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-12 h-12 rounded-full bg-eco-light flex items-center justify-center text-eco-primary mx-auto mb-4">
                <info.icon className="w-6 h-6" />
              </div>
              <h4 className="font-display text-lg text-eco-dark mb-2">{info.title}</h4>
              <p className="text-gray-600">{info.content}</p>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className={`grid lg:grid-cols-2 gap-12 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Form Section */}
          <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-lg">
            <h3 className="font-display text-2xl text-eco-dark mb-2">Ready to Restore?</h3>
            <p className="text-gray-600 text-sm mb-8">
              Whether you represent a large-scale plantation, a global NGO, or a regional 
              distribution network, EcoFertile is ready to architect your soil transition strategy.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Partner Type Selection */}
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-3 block">I am interested in:</Label>
                <div className="grid grid-cols-2 gap-3">
                  {partnerTypes.map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, inquiryType: type.id })}
                      className={`flex items-center gap-2 p-3 rounded-lg border transition-all ${
                        formData.inquiryType === type.id
                          ? 'border-eco-primary bg-eco-light text-eco-primary'
                          : 'border-gray-200 hover:border-eco-primary/50'
                      }`}
                    >
                      <type.icon className="w-4 h-4" />
                      <span className="text-sm">{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Form Fields */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="mt-1"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="organization" className="text-sm font-medium text-gray-700">Organization</Label>
                  <Input
                    id="organization"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    placeholder="Enter your organization"
                    className="mt-1"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter your email"
                    className="mt-1"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-eco-primary hover:bg-eco-dark text-white py-6"
              >
                Submit Strategy Inquiry
              </Button>
            </form>
          </div>

          {/* Contact Emails Section */}
          <div className="space-y-6">
            <h3 className="font-display text-2xl text-eco-dark mb-6">Other Inquiries</h3>
            {emailContacts.map((contact) => (
              <div
                key={contact.title}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <h4 className="font-display text-lg text-eco-dark mb-2">{contact.title}</h4>
                <p className="text-gray-600 text-sm mb-4">{contact.description}</p>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 text-eco-primary hover:text-eco-dark font-medium transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  {contact.email}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partnerships;
