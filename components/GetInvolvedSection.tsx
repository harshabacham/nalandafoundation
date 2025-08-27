import React from 'react';

const GetInvolvedSection: React.FC = () => {
  return (
    <section id="get-involved" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-serif font-bold text-nalanda-brown mb-4">Be a Volunteer and Be the Change</h2>
        <p className="max-w-3xl mx-auto text-gray-600 mb-8 leading-relaxed text-lg">
          Join us as a volunteer at Nalanda. Your time and passion will create a powerful impact on the lives of the children of rural India. You can teach from the comfort of your home or office. Be a part of this transformative journey.
        </p>
        <a 
          href="#" 
          className="inline-block bg-transparent text-nalanda-red font-bold py-3 px-8 border-2 border-nalanda-red rounded-full text-lg hover:bg-nalanda-red hover:text-white transition-all duration-300"
        >
          Join Now
        </a>
      </div>
    </section>
  );
};

export default GetInvolvedSection;