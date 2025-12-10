import React from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import AppointmentForm from '../components/AppointmentForm';

const Contact = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-secondary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            We are here to help. Reach out for appointments, emergencies, or general inquiries.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-4">Clinic Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-teal-50 p-3 rounded-lg text-primary">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Address</h4>
                    <p className="text-gray-600">09 Mayfair Maisonettes B2,<br/>Mpaka Rd, Westlands<br/>Nairobi</p>
                    <p className="text-xs text-gray-400 mt-1">Located in Brick Court Ltd</p>
                    <p className="text-xs text-primary font-mono mt-1">Plus Code: PRP4+G8 Nairobi</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-teal-50 p-3 rounded-lg text-primary">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Phone</h4>
                    <p className="text-gray-600"><a href="tel:0700762529" className="hover:text-primary">0700 762529</a></p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-teal-50 p-3 rounded-lg text-primary">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Hours</h4>
                    <p className="text-gray-600">Monday - Sunday</p>
                    <p className="text-gray-600">8:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-600 text-white p-8 rounded-xl shadow-md">
              <h3 className="text-xl font-bold mb-4">Emergency?</h3>
              <p className="mb-6 opacity-90">If your pet has a life-threatening emergency, please call us immediately. Do not use the online form.</p>
              <a href="tel:0700762529" className="block w-full bg-white text-blue-600 text-center py-3 rounded-lg font-bold hover:bg-gray-100 transition">
                Call 0700 762529
              </a>
            </div>
          </div>

          {/* Form & Map */}
          <div className="lg:col-span-2 space-y-12">
            {/* Form */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Request an Appointment</h2>
              <AppointmentForm />
            </div>

            {/* Map */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 h-96">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.846876547617!2d36.8021!3d-1.2641!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f173c0a1f9a99%3A0x6b8f3b8b8b8b8b8b!2sWestlands%20Paws%20Veterinary%20Clinic!5e0!3m2!1sen!2ske!4v1620000000000!5m2!1sen!2ske" 
                width="100%" 
                height="100%" 
                style={{border:0, borderRadius: '0.75rem'}} 
                allowFullScreen={true} 
                loading="lazy" 
                title="Westlands Paws Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;