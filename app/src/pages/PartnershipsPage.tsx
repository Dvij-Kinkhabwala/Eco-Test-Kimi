import { useEffect, useRef, useState } from 'react';
import { MapPin, Mail, Globe, Building2, Sprout, Leaf, Handshake, Send, Phone, CheckCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Headquarters',
    content: 'Bengaluru, KA, India',
    detail: 'Primary R&D and Manufacturing',
  },
  {
    icon: Globe,
    title: 'International Operations',
    content: 'Kenya • Philippines • Cambodia',
    detail: 'Regional offices and distribution',
  },
  {
    icon: Mail,
    title: 'General Inquiries',
    content: 'partnerships@ecofertile.com',
    detail: 'Response within 24 hours',
  },
  {
    icon: Phone,
    title: 'Phone',
    content: '+91 80 XXXX XXXX',
    detail: 'Mon-Fri, 9AM-6PM IST',
  },
];

const partnerTypes = [
  { id: 'distribution', label: 'Distribution', icon: Building2, description: 'Become a regional distributor' },
  { id: 'growers', label: 'Growers', icon: Sprout, description: 'Large-scale plantation partnerships' },
  { id: 'esg', label: 'ESG / Carbon', icon: Leaf, description: 'Carbon credit and ESG initiatives' },
  { id: 'ngos', label: 'NGOs', icon: Handshake, description: 'Development and aid organizations' },
];

const emailContacts = [
  {
    title: 'For Investors',
    description: 'Seeking information regarding our Series A expansion and global IP portfolio?',
    email: 'invest@ecofertile.com',
    icon: Building2,
  },
  {
    title: 'Technical Support',
    description: 'Existing partners requiring application protocols or lab reports?',
    email: 'support@ecofertile.com',
    icon: Leaf,
  },
  {
    title: 'Media & ESG',
    description: 'Inquiries regarding our carbon sequestration data or regenerative impact reporting?',
    email: 'impact@ecofertile.com',
    icon: Globe,
  },
];

const PartnershipsPage = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    message: '',
    inquiryType: 'distribution',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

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
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        organization: '',
        email: '',
        phone: '',
        message: '',
        inquiryType: 'distribution',
      });
    }, 3000);
  };

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 bg-eco-cream">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-eco-primary text-xs font-semibold tracking-widest uppercase mb-4 block">
            Partner With Us
          </span>
          <h1 className="font-display text-4xl lg:text-5xl xl:text-6xl text-eco-dark mb-6">
            Scale Your Impact.
          </h1>
          <p className="text-gray-600 text-lg">
            We are actively expanding our global distribution network and establishing 
            large-scale reclamation projects. Select your path below to begin the dialogue.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {contactInfo.map((info) => (
            <div key={info.title} className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 rounded-full bg-eco-light flex items-center justify-center text-eco-primary mx-auto mb-4">
                <info.icon className="w-6 h-6" />
              </div>
              <h4 className="font-display text-lg text-eco-dark mb-1">{info.title}</h4>
              <p className="text-gray-900 font-medium">{info.content}</p>
              <p className="text-gray-500 text-sm mt-1">{info.detail}</p>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className={`grid lg:grid-cols-2 gap-12 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Form Section */}
          <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-lg">
            <h2 className="font-display text-2xl text-eco-dark mb-2">Ready to Restore?</h2>
            <p className="text-gray-600 text-sm mb-8">
              Whether you represent a large-scale plantation, a global NGO, or a regional 
              distribution network, EcoFertile is ready to architect your soil transition strategy.
            </p>

            {isSubmitted ? (
              <div className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-eco-primary mx-auto mb-4" />
                <h3 className="font-display text-2xl text-eco-dark mb-2">Thank You!</h3>
                <p className="text-gray-600">Your inquiry has been submitted. We'll get back to you within 24 hours.</p>
              </div>
            ) : (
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
                        className={`flex flex-col items-center gap-2 p-4 rounded-lg border transition-all ${
                          formData.inquiryType === type.id
                            ? 'border-eco-primary bg-eco-light text-eco-primary'
                            : 'border-gray-200 hover:border-eco-primary/50'
                        }`}
                      >
                        <type.icon className="w-5 h-5" />
                        <span className="text-sm font-medium">{type.label}</span>
                        <span className="text-xs text-gray-500">{type.description}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name *</Label>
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
                    <Label htmlFor="organization" className="text-sm font-medium text-gray-700">Organization *</Label>
                    <Input
                      id="organization"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="Enter your organization"
                      className="mt-1"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address *</Label>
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

                  <div>
                    <Label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Enter your phone number"
                      className="mt-1"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="message" className="text-sm font-medium text-gray-700">Message</Label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your project or inquiry..."
                    rows={4}
                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-eco-primary focus:border-transparent"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-eco-primary hover:bg-eco-dark text-white py-6 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Submit Strategy Inquiry
                </Button>
              </form>
            )}
          </div>

          {/* Contact Emails Section */}
          <div className="space-y-6">
            <h2 className="font-display text-2xl text-eco-dark mb-6">Other Inquiries</h2>
            {emailContacts.map((contact) => (
              <div
                key={contact.title}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-eco-light flex items-center justify-center text-eco-primary flex-shrink-0">
                    <contact.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg text-eco-dark mb-1">{contact.title}</h4>
                    <p className="text-gray-600 text-sm mb-3">{contact.description}</p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex items-center gap-2 text-eco-primary hover:text-eco-dark font-medium transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      {contact.email}
                    </a>
                  </div>
                </div>
              </div>
            ))}

            {/* Quick Links */}
            <div className="bg-eco-dark rounded-xl p-6 text-white">
              <h3 className="font-display text-lg mb-4">Quick Links</h3>
              <ul className="space-y-3">
                <li>
                  <a href="/products" className="text-gray-300 hover:text-eco-accent transition-colors flex items-center gap-2">
                    <Leaf className="w-4 h-4" />
                    View Our Products
                  </a>
                </li>
                <li>
                  <a href="/case-studies" className="text-gray-300 hover:text-eco-accent transition-colors flex items-center gap-2">
                    <Sprout className="w-4 h-4" />
                    Explore Case Studies
                  </a>
                </li>
                <li>
                  <a href="/about" className="text-gray-300 hover:text-eco-accent transition-colors flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    Learn About Us
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnershipsPage;
