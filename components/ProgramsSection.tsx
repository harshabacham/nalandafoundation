import React from 'react';

const ProgramCard = ({ image, title }: { image: string; title: string }) => (
  <div className="text-center group">
    <div className="overflow-hidden" style={{ borderRadius: '50px' }}>
      <img src={image} alt={title} className="w-full h-80 object-cover mb-4 shadow-lg transform group-hover:scale-105 transition-transform duration-500" />
    </div>
    <h3 className="text-xl font-semibold text-nalanda-brown mt-4">{title}</h3>
  </div>
);

const ProgramsSection: React.FC = () => {
  return (
    <section id="programs" className="py-20 bg-nalanda-cream">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-serif font-bold text-nalanda-brown mb-4">Transforming the lives of Students</h2>
        <p className="max-w-3xl mx-auto text-gray-600 mb-8 leading-relaxed text-lg">
          We are passionately committed to bridging the educational divide and empowering children in rural areas with the transformative force of knowledge.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
          <a href="#get-involved" className="inline-block bg-transparent text-nalanda-red font-bold py-3 px-8 border-2 border-nalanda-red rounded-full text-lg hover:bg-nalanda-red hover:text-white transition-all duration-300">
            Start Teaching Now
          </a>
          <a href="#donate" className="inline-block bg-nalanda-red text-white font-bold py-3 px-8 border-2 border-nalanda-red rounded-full text-lg hover:bg-transparent hover:text-nalanda-red transition-all duration-300">
            Donate a Smile
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ProgramCard image="https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?q=80&w=2070&auto=format&fit=crop" title="Teach from the comfort of your home" />
          <ProgramCard image="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop" title="Make a child's dream come true" />
          <ProgramCard image="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2070&auto=format&fit=crop" title="Create livelihood in remote villages" />
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;