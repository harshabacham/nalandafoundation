import React from 'react';

const Stat = ({ number, label, color }: { number: string, label:string, color: string }) => (
  <div>
    <p className={`relative inline-block text-5xl font-bold font-serif text-nalanda-brown`}>
      <span className={`absolute -top-2 -left-4 w-16 h-16 rounded-full ${color} opacity-40`}></span>
      <span className="relative">{number}</span>
    </p>
    <p className="mt-2 text-gray-600 max-w-[150px] mx-auto">{label}</p>
  </div>
);

const ImpactSection: React.FC = () => {
  return (
    <section id="impact" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-serif font-bold text-nalanda-brown mb-6">This is the impact YOU helped us create</h2>
        <div className="mb-12 flex justify-center">
          <div className="w-full max-w-3xl overflow-hidden" style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}>
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" className="w-full h-full object-cover shadow-xl" alt="Students in a classroom" />
          </div>
        </div>
        <h3 className="text-3xl font-serif font-bold text-nalanda-brown mb-10">Beneficiaries</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-4">
          <Stat number="2 Lakh" label="Overall student Impact" color="bg-green-300" />
          <Stat number="950+" label="Schools Benefited" color="bg-blue-300" />
          <Stat number="1000+" label="Job opportunities created in the grassroot levels" color="bg-nalanda-orange" />
          <Stat number="3.6 cr" label="Views on our Teach Through Television program" color="bg-pink-300" />
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;