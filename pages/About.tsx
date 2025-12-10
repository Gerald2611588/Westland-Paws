import React from 'react';
import { Award, Users, Clock, CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-secondary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">About Westlands Paws</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Providing trusted, compassionate veterinary care to the Westlands community for over a decade.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-primary font-bold tracking-wide uppercase text-sm mb-2 block">Our Story</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              15+ Years of Dedicated Service
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Founded over 15 years ago, Westlands Paws Veterinary Clinic has become a pillar of the pet community in Nairobi. We were established with a simple mission: to treat every pet as if they were our own family member.
              </p>
              <p>
                Our clinic is run by an experienced veterinary doctor supported by a friendly, professional staff. We pride ourselves on kindness, quick service, and honest care. We are known for going the extra mile—whether it's saving a critical case or helping a stray animal in need.
              </p>
              <p>
                "The best veterinary for all pets – 15 years with them." This sentiment from our clients drives us to improve every single day.
              </p>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="text-primary" />
                <span className="font-medium text-gray-800">Verified Reviews</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-primary" />
                <span className="font-medium text-gray-800">Emergency Care</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-primary" />
                <span className="font-medium text-gray-800">Experienced Vets</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-primary" />
                <span className="font-medium text-gray-800">Modern Equipment</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img 
              src="https://images.unsplash.com/photo-1606425271394-c3ca9aa1fc06?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
              alt="Cat in clinic" 
              className="rounded-2xl shadow-lg w-full h-64 object-cover mt-8"
            />
            <img 
              src="https://images.unsplash.com/photo-1599443015574-be5fe8a05783?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
              alt="Dog examination" 
              className="rounded-2xl shadow-lg w-full h-64 object-cover"
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-teal-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-4">
              <div className="text-primary mx-auto mb-4 w-12 h-12 flex items-center justify-center">
                <Clock size={40} />
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-2">15+</h3>
              <p className="text-gray-600">Years Experience</p>
            </div>
            <div className="p-4">
              <div className="text-primary mx-auto mb-4 w-12 h-12 flex items-center justify-center">
                <Users size={40} />
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-2">6000+</h3>
              <p className="text-gray-600">Happy Pets</p>
            </div>
            <div className="p-4">
              <div className="text-primary mx-auto mb-4 w-12 h-12 flex items-center justify-center">
                <Award size={40} />
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-2">4.6</h3>
              <p className="text-gray-600">Average Rating</p>
            </div>
            <div className="p-4">
              <div className="text-primary mx-auto mb-4 w-12 h-12 flex items-center justify-center">
                <CheckCircle size={40} />
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-2">100%</h3>
              <p className="text-gray-600">Care Guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;