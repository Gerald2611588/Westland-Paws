import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart, Stethoscope, Clock, Star, MapPin, ArrowRight } from 'lucide-react';
import AppointmentForm from '../components/AppointmentForm';

const Hero = () => (
  <div className="relative bg-secondary text-white overflow-hidden">
    <div className="absolute inset-0">
      <img 
        src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" 
        alt="Veterinarian with dog" 
        className="w-full h-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 to-secondary/60"></div>
    </div>
    
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
      <div className="md:w-2/3 lg:w-1/2">
        <div className="flex items-center gap-2 text-accent font-semibold mb-4 bg-white/10 w-fit px-3 py-1 rounded-full backdrop-blur-sm">
          <Star fill="#f59e0b" size={16} /> 4.6/5 Rating (65 Verified Reviews)
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          Compassionate Veterinary Care in Westlands
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
          Trusted by pet owners for 15+ years. We provide professional, kind, and quick service for your furry family members.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="tel:0700762529" className="bg-primary hover:bg-teal-700 text-white px-8 py-4 rounded-lg text-lg font-bold text-center transition shadow-lg shadow-teal-900/20">
            Call Now
          </a>
          <Link to="/contact" className="bg-white text-secondary hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-bold text-center transition">
            Book Appointment
          </Link>
        </div>
      </div>
    </div>
  </div>
);

const ServiceHighlight = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition group">
    <div className="w-12 h-12 bg-teal-50 rounded-lg flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 mb-4">{desc}</p>
    <Link to="/services" className="text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
      Learn more <ArrowRight size={16} />
    </Link>
  </div>
);

const Home = () => {
  return (
    <div>
      <Hero />
      
      {/* Features Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4">
              <div className="bg-blue-50 p-3 rounded-full text-secondary">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Open Daily</h4>
                <p className="text-sm text-gray-600">8:00 AM - 6:00 PM</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-green-50 p-3 rounded-full text-green-600">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Convenient Location</h4>
                <p className="text-sm text-gray-600">Mpaka Rd, Westlands, Nairobi</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-amber-50 p-3 rounded-full text-accent">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Experienced Team</h4>
                <p className="text-sm text-gray-600">15+ Years of Service</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-wide uppercase text-sm">Our Expertise</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Comprehensive Pet Care</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            From routine checkups to emergency surgeries, our experienced team ensures your pet receives the highest standard of care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ServiceHighlight 
            icon={Stethoscope} 
            title="Checkups & Vaccines" 
            desc="Regular health exams and vaccinations to keep your pet healthy and happy." 
          />
          <ServiceHighlight 
            icon={Heart} 
            title="Emergency Care" 
            desc="Quick response team for urgent medical situations and injuries." 
          />
          <ServiceHighlight 
            icon={ShieldCheck} 
            title="Surgery & Diagnostics" 
            desc="Modern diagnostic tools and safe surgical procedures for all pets." 
          />
          <ServiceHighlight 
            icon={Star} 
            title="Stray Animal Support" 
            desc="Compassionate care and treatment for stray animals in our community." 
          />
        </div>
        
        <div className="mt-12 text-center">
          <Link to="/services" className="inline-flex items-center gap-2 text-secondary font-bold hover:text-primary transition">
            View Full Service List <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Booking CTA Section */}
      <section className="bg-teal-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
             <img 
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
              alt="Happy dog at clinic" 
              className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Schedule a Visit Today</h2>
            <p className="text-gray-600 mb-8">
              Whether it's a routine check-up or a specific concern, our easy booking process ensures you get the time you need with our specialists. We prioritize your pet's comfort and your convenience.
            </p>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;