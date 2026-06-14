import React from 'react';
import { Phone, Mail, MapPin, Clock, Calendar, Home } from 'lucide-react';

export default function CallToAction() {
  const contactInfo = [
    {
      Icon: Phone,
      title: "Call Us",
      details: ["+1 (555) 123-4567", "Available 24/7"],
      action: "tel:+15551234567"
    },
    {
      Icon: Mail,
      title: "Email Us",
      details: ["info@jmkaccommodations.com", "Quick response guaranteed"],
      action: "mailto:info@jmkaccommodations.com"
    },
    {
      Icon: MapPin,
      title: "Visit Us",
      details: ["123 University Avenue", "Campus District"],
      action: "#location"
    },
    {
      Icon: Clock,
      title: "Office Hours",
      details: ["Mon-Fri: 9AM-6PM", "Weekend tours available"],
      action: "#schedule"
    }
  ];

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-emerald-900 via-green-800 to-teal-700 relative overflow-hidden"
    >
      {/* Decorative overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "url('https://www.transparenttextures.com/patterns/asfalt-light.png')",
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Make JMK Your Home?
          </h2>
          <p className="text-lg text-green-100 max-w-3xl mx-auto leading-relaxed">
            Take the next step towards an exceptional student living experience. 
            Our admissions team is here to answer your questions and help you secure your place.
          </p>
        </div>

        {/* Main CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
          <a
            href="#tour"
            className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-lg text-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-xl"
          >
            <Calendar className="h-5 w-5" /> Schedule Campus Tour
          </a>
          <a
            href="#apply"
            className="flex items-center justify-center gap-2 bg-white text-green-900 hover:bg-gray-100 px-10 py-4 rounded-lg text-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-xl"
          >
            <Home className="h-5 w-5" /> Apply for Accommodation
          </a>
        </div>

        {/* Contact Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {contactInfo.map((contact, index) => (
            <a
              key={index}
              href={contact.action}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 hover:shadow-lg transition-all duration-300 border border-white/10"
            >
              <contact.Icon className="h-10 w-10 text-green-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">{contact.title}</h3>
              <div className="space-y-1">
                {contact.details.map((detail, idx) => (
                  <p key={idx} className="text-green-100 text-sm">{detail}</p>
                ))}
              </div>
            </a>
          ))}
        </div>

        {/* Application Process */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-white border border-white/10">
          <h3 className="text-2xl font-bold text-center mb-8">Simple Application Process</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: 1, title: "Schedule Tour", desc: "Visit our facilities and meet our team" },
              { step: 2, title: "Submit Application", desc: "Complete our simple online form" },
              { step: 3, title: "Move In", desc: "Get your keys and start your journey" }
            ].map(({ step, title, desc }) => (
              <div
                className="text-center bg-white/5 rounded-lg p-6 hover:bg-white/10 transition duration-300"
                key={step}
              >
                <div className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 shadow-md">
                  {step}
                </div>
                <h4 className="text-lg font-semibold mb-2">{title}</h4>
                <p className="text-green-100 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Urgency Message */}
        <div className="text-center mt-12 bg-orange-500/20 backdrop-blur-sm rounded-xl p-6 border border-orange-400/30 shadow-lg">
          <h4 className="text-xl font-semibold text-white mb-2">Limited Spaces Available</h4>
          <p className="text-orange-100">
            Secure your accommodation today. Our gender-specific facilities fill up quickly, 
            especially during peak enrollment periods.
          </p>
        </div>
      </div>
    </section>
  );
}
