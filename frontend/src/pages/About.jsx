import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Target, Eye, Award, Users, Shield, Heart } from 'lucide-react';

const facilities = [
  '50+ Bed Hospital', 'Modern Operation Theatres', '24/7 ICU & NICU', 'Advanced Radiology Lab',
  'In-house Pharmacy', 'Pathology Lab', 'Physiotherapy Unit', 'Ambulance Services',
];

const certifications = [
  { icon: Award, title: 'NABH Accredited', desc: 'National Accreditation Board for Hospitals' },
  { icon: Shield, title: 'ISO 9001:2015', desc: 'International Quality Standard Certified' },
  { icon: Heart, title: 'JCI Standards', desc: 'Following Joint Commission International standards' },
];

function About() {
  return (
    <div className="pt-20 min-h-screen">
      <div className="bg-gradient-to-r from-blue-700 to-blue-600 text-white py-14">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">About Us</h1>
          <p className="text-blue-200 mt-2">Learn about our mission, vision, and commitment to healthcare</p>
        </div>
      </div>

      {/* Overview */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Who We Are</span>
            <h2 className="text-3xl font-bold text-gray-800 mt-2 mb-4">Family Doctor Hospital</h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              Founded in 2005, Family Doctor Hospital has been serving the community with excellence in healthcare.
              We believe that quality medical care should be accessible to everyone.
            </p>
            <p className="text-gray-500 leading-relaxed mb-6">
              Our hospital is equipped with the latest medical technology and staffed by experienced healthcare
              professionals who are dedicated to providing compassionate and personalized care to every patient.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {['Patient-Centered Care', 'Advanced Technology', 'Experienced Staff', 'Affordable Treatment'].map(item => (
                <div key={item} className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-green-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 grid grid-cols-2 gap-4">
            {[{ v: '15+', l: 'Years Experience' }, { v: '50+', l: 'Expert Doctors' }, { v: '10K+', l: 'Patients Served' }, { v: '6+', l: 'Departments' }].map(s => (
              <div key={s.l} className="text-center bg-white rounded-xl p-4 shadow-sm">
                <p className="text-3xl font-bold text-blue-600">{s.v}</p>
                <p className="text-gray-500 text-sm mt-1">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-md border-l-4 border-blue-500">
              <div className="flex items-center gap-3 mb-4">
                <Target className="text-blue-600" size={28} />
                <h3 className="text-xl font-bold text-gray-800">Our Mission</h3>
              </div>
              <p className="text-gray-500 leading-relaxed">
                To provide accessible, affordable, and high-quality healthcare services with compassion
                and dignity to every patient, ensuring their well-being and speedy recovery through
                evidence-based medical practices.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-md border-l-4 border-green-500">
              <div className="flex items-center gap-3 mb-4">
                <Eye className="text-green-600" size={28} />
                <h3 className="text-xl font-bold text-gray-800">Our Vision</h3>
              </div>
              <p className="text-gray-500 leading-relaxed">
                To be the most trusted and preferred healthcare institution in the region, recognized
                for clinical excellence, patient safety, and innovation in medical services while
                maintaining the highest ethical standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-16 container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">Our Facilities</h2>
          <p className="text-gray-500">Modern infrastructure for comprehensive healthcare</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {facilities.map(facility => (
            <div key={facility} className="bg-blue-50 rounded-xl p-4 text-center border border-blue-100">
              <CheckCircle className="text-blue-600 mx-auto mb-2" size={22} />
              <p className="text-gray-700 text-sm font-medium">{facility}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="py-12 bg-blue-700 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">Accreditations & Certifications</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map(cert => {
              const Icon = cert.icon;
              return (
                <div key={cert.title} className="bg-white/10 rounded-xl p-6 text-center backdrop-blur">
                  <Icon className="text-blue-200 mx-auto mb-3" size={32} />
                  <h3 className="font-bold text-lg">{cert.title}</h3>
                  <p className="text-blue-200 text-sm mt-1">{cert.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="py-10 text-center">
        <Link to="/appointment" className="btn-primary text-base px-8 py-4">Book Appointment</Link>
      </div>
    </div>
  );
}

export default About;
