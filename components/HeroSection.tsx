import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section id="home" className="bg-nalanda-cream pt-24 pb-12 md:pt-32 md:pb-20 text-center overflow-hidden">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-nalanda-brown mb-6 max-w-4xl mx-auto">
          Connecting Passionate Volunteers to Teach Children of Rural India Online
        </h1>
        <a
          href="#get-involved"
          className="inline-block bg-transparent text-nalanda-red font-bold py-3 px-8 border-2 border-nalanda-red rounded-full text-lg hover:bg-nalanda-red hover:text-white transition-all duration-300 ease-in-out transform hover:scale-105"
        >
          Volunteer
        </a>
        <div className="mt-12 md:mt-20 flex justify-center">
          <div className="relative w-full max-w-xl">
            <div className="p-2 rounded-full" style={{ background: 'linear-gradient(45deg, #D4A276, #A9442A)' }}>
                <img
                  src="https://www.smilefoundationindia.org/blog/wp-content/uploads/2022/11/Untitled-1-1024x683-1.jpg"
                  alt="Child smiling and learning"
                  className="object-cover w-full h-auto aspect-square"
                  style={{ borderRadius: '50% 50% 50% 70%/50% 50% 70% 60%' }}
                />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;