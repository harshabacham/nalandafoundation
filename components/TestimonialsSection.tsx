import React from 'react';

const PlayIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
    </svg>
);

const StoryCard = ({ title, videoThumbnail }: { title: string, videoThumbnail: string }) => (
  <div className="w-full">
    <div className="relative border p-4 rounded-lg bg-white shadow-sm h-full">
        <div className="relative group cursor-pointer">
            <img src={videoThumbnail} alt={title} className="w-full h-auto object-cover rounded-lg aspect-video" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-lg group-hover:bg-black/40 transition-all duration-300">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white transform group-hover:scale-110 transition-transform">
                    <PlayIcon />
                </div>
            </div>
        </div>
        <h3 className="mt-4 text-xl font-semibold text-nalanda-brown text-center">{title}</h3>
    </div>
  </div>
);


const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-nalanda-cream">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-nalanda-brown mb-12">Voice of Nalanda</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <StoryCard 
            title="Temple of Knowledge | The Story of Thavani" 
            videoThumbnail="https://images.unsplash.com/photo-1517423568346-63865ee8776f?q=80&w=1974&auto=format&fit=crop" 
           />
          <StoryCard 
            title="Vikram's Innovative Automated Dustbin" 
            videoThumbnail="https://images.unsplash.com/photo-1610116306294-5f4356975a5d?q=80&w=1974&auto=format&fit=crop" 
           />
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;