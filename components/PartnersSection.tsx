import React from 'react';

const PartnersSection: React.FC = () => {
  const partners = [
    { name: 'HP Foundation', logo: 'https://tailwindui.com/img/logos/158x48/transistor-logo-gray-400.svg' },
    { name: 'Infosys Foundation', logo: 'https://tailwindui.com/img/logos/158x48/reform-logo-gray-400.svg' },
    { name: 'Tech Solutions', logo: 'https://tailwindui.com/img/logos/158x48/tuple-logo-gray-400.svg' },
    { name: 'Global Innovators', logo: 'https://tailwindui.com/img/logos/158x48/savvycal-logo-gray-400.svg' },
  ];

  return (
    <section id="partners" className="py-20 bg-nalanda-cream">
      <div className="container mx-auto px-6">
        <h2 className="text-center text-4xl font-serif font-bold text-nalanda-brown mb-12">Funding Contributors</h2>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-12">
          {partners.map(partner => (
            <img 
              key={partner.name}
              src={partner.logo} 
              alt={partner.name} 
              className="h-10 transition-transform duration-300 hover:scale-110"
              style={{ filter: 'grayscale(100%)', opacity: 0.7 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;