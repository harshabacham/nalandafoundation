import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <div className="flex justify-center items-center gap-2 md:gap-4 mb-12 relative">
          <div className="hidden md:block w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden shadow-lg transform -rotate-12">
            <img src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?q=80&w=1974&auto=format&fit=crop" alt="Students collaborating" className="w-full h-full object-cover" />
          </div>
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden shadow-2xl z-10 border-4 border-white">
            <img src="https://images.unsplash.com/photo-1594608661623-aa0bd3a69d98?q=80&w=1941&auto=format&fit=crop" alt="Teacher and students" className="w-full h-full object-cover" />
          </div>
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden shadow-lg transform rotate-12">
            <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop" alt="Group of students" className="w-full h-full object-cover" />
          </div>
        </div>
        <h2 className="text-4xl font-serif font-bold text-nalanda-brown mb-6">Who We Are</h2>
        <p className="max-w-3xl mx-auto text-gray-600 leading-relaxed text-lg">
          We are a not-for-profit organisation committed to ensuring inclusive and equitable quality education. We connect children in the remote villages of India with Volunteer Teachers from all over the world using technology. This initiative is our contribution to making quality education accessible to the children of India and paving their way to a brighter future.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;