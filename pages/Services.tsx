import React from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, HeartPulse, Syringe, Activity, ShieldPlus, Dog } from 'lucide-react';

interface ServiceCardProps {
  icon: any;
  title: string;
  desc: string;
  features: string[];
}

const ServiceCard = ({ icon: Icon, title, desc, features }: ServiceCardProps) => (
  <div className="bg-white border border-gray-100 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
    <div className="bg-secondary/5 p-6 flex items-center gap-4 border-b border-gray-100">
      <div className="bg-white p-3 rounded-full shadow-sm text-primary">
        <Icon size={28} />
      </div>
      <h3 className="text-xl font-bold text-gray-900">{title}</h3>
    </div>
    <div className="p-6">
      <p className="text-gray-600 mb-6">{desc}</p>
      <ul className="space-y-2">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
            <span className="text-primary mt-1">•</span>
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Link to="/contact" className="block w-full py-2 px-4 bg-gray-50 hover:bg-primary hover:text-white text-center rounded-lg text-sm font-semibold text-gray-700 transition">
          Book This Service
        </Link>
      </div>
    </div>
  </div>
);

const Services = () => {
  const services = [
    {
      icon: HeartPulse,
      title: "Emergency Vet Services",
      desc: "When seconds count, we are here. Our team is equipped to handle urgent medical cases with speed and precision.",
      features: ["Trauma care", "Poisoning treatment", "Emergency surgery", "Critical monitoring"]
    },
    {
      icon: Stethoscope,
      title: "Pet Checkups & Consultation",
      desc: "Preventative care is key. Routine examinations help us detect issues early and keep your pet healthy.",
      features: ["Full physical exams", "Weight management", "Nutritional advice", "Senior pet care"]
    },
    {
      icon: Activity,
      title: "Surgery & Diagnostics",
      desc: "Advanced surgical capabilities and diagnostic tools to accurately treat complex conditions.",
      features: ["Soft tissue surgery", "Spay/Neuter", "Digital X-Ray", "In-house lab testing"]
    },
    {
      icon: Syringe,
      title: "Vaccinations & Deworming",
      desc: "Essential protection against common diseases and parasites. We follow up-to-date protocols.",
      features: ["Rabies & DHLPP", "Feline vaccines", "Internal parasite control", "Tick & flea prevention"]
    },
    {
      icon: ShieldPlus,
      title: "Pet Recovery & Monitoring",
      desc: "Post-operative care and observation to ensure your pet recovers safely and comfortably.",
      features: ["Pain management", "Wound care", "Overnight observation", "Follow-up visits"]
    },
    {
      icon: Dog,
      title: "Stray Animal Support",
      desc: "We believe every animal deserves care. We offer support and treatment for community animals.",
      features: ["Rescue treatment", "Adoption health checks", "Community awareness", "Discounted support"]
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-secondary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Comprehensive veterinary care tailored to the unique needs of your pets.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard 
              key={index} 
              icon={service.icon}
              title={service.title}
              desc={service.desc}
              features={service.features}
            />
          ))}
        </div>
        
        {/* Additional Info Block */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-sm border border-gray-200 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Not sure what your pet needs?</h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Give us a call or visit us. Our experienced staff will triage your pet's condition and recommend the best course of action.
          </p>
          <a href="tel:0700762529" className="inline-block bg-primary hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-bold transition">
            Call 0700 762529
          </a>
        </div>
      </div>
    </div>
  );
};

export default Services;