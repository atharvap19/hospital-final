import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Stethoscope, Scan, Shield, Baby, FlaskConical, Pill, Siren, Activity, Microscope } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';

const services = [
  { icon: Siren, title: 'Emergency Care', description: '24/7 emergency services with trained specialists and modern ICU facilities ready for critical care.' },
  { icon: Stethoscope, title: 'General Medicine', description: 'Comprehensive diagnosis and treatment for general health conditions by experienced physicians.' },
  { icon: Scan, title: 'Diagnostics & Imaging', description: 'Advanced X-ray, MRI, CT scan, and ultrasound services for accurate diagnoses.' },
  { icon: Shield, title: 'Surgical Services', description: 'Modern operation theaters with expert surgeons for all types of surgical procedures.' },
  { icon: Baby, title: 'Maternity & Childcare', description: 'Specialized care for mothers and newborns with neonatal ICU and pediatric specialists.' },
  { icon: Activity, title: 'ICU & Critical Care', description: 'Intensive care unit with round-the-clock monitoring and life-support systems.' },
  { icon: FlaskConical, title: 'Laboratory Services', description: 'State-of-the-art laboratory for blood tests, pathology, and all diagnostic reports.' },
  { icon: Pill, title: 'Pharmacy', description: '24/7 in-house pharmacy with all essential medicines and medical supplies.' },
  { icon: Heart, title: 'Cardiology', description: 'Specialized heart care including ECG, echocardiography, and cardiac procedures.' },
  { icon: Microscope, title: 'Pathology', description: 'Comprehensive pathological investigations with quick and accurate reporting.' },
];

function Services() {
  return (
    <div className="pt-20 min-h-screen">
      <div className="bg-gradient-to-r from-blue-700 to-blue-600 text-white py-14">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Our Services</h1>
          <p className="text-blue-200 mt-2">Comprehensive healthcare services under one roof</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {services.map(service => <ServiceCard key={service.title} service={service} />)}
        </div>

        <div className="mt-16 bg-blue-600 rounded-2xl p-10 text-white text-center">
          <h2 className="text-2xl font-bold mb-3">Need Medical Assistance?</h2>
          <p className="text-blue-200 mb-6">Our team of specialists is here to help you</p>
          <Link to="/appointment" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-block">
            Book Appointment
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Services;
