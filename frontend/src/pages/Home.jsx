import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Clock, Building2, MapPin, ArrowRight, CheckCircle, Siren, Stethoscope, Heart, Baby, Bone, Scan, UserCheck, Shield, Award, Users } from 'lucide-react';
import DoctorCard from '../components/DoctorCard';
import TestimonialCard from '../components/TestimonialCard';
import ServiceCard from '../components/ServiceCard';
import { doctorsAPI, testimonialsAPI, departmentsAPI } from '../services/api';

const quickInfoCards = [
  { icon: Siren, title: 'Emergency', value: '24/7 Available', color: 'red', detail: 'Call: +91 9999-999-999' },
  { icon: Clock, title: 'OPD Timings', value: 'Mon–Sat', color: 'blue', detail: '9:00 AM – 6:00 PM' },
  { icon: Building2, title: 'Departments', value: '6+ Departments', color: 'green', detail: 'Specialist Care' },
  { icon: MapPin, title: 'Location', value: 'Health City', color: 'purple', detail: '123 Medical Street' },
];

const services = [
  { icon: Heart, title: 'Emergency Care', description: 'Round-the-clock emergency services with trained specialists.' },
  { icon: Stethoscope, title: 'General Medicine', description: 'Comprehensive diagnosis and treatment for all conditions.' },
  { icon: Scan, title: 'Diagnostics', description: 'Advanced imaging and lab services for accurate diagnosis.' },
  { icon: Shield, title: 'Surgical Services', description: 'Expert surgical care with modern facilities.' },
  { icon: Baby, title: 'Pediatric Care', description: 'Specialized care for children and adolescents.' },
  { icon: Award, title: 'ICU & Critical Care', description: 'Intensive monitoring and treatment for critical patients.' },
];

const stats = [
  { value: '15+', label: 'Years of Service' },
  { value: '50+', label: 'Expert Doctors' },
  { value: '10,000+', label: 'Happy Patients' },
  { value: '6+', label: 'Departments' },
];

function Home() {
  const [doctors, setDoctors] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [doctorsRes, testimonialsRes] = await Promise.all([
          doctorsAPI.getAll(),
          testimonialsAPI.getAll(),
        ]);
        setDoctors(doctorsRes.data?.slice(0, 4) || []);
        setTestimonials(testimonialsRes.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 flex items-center">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl text-white animate-fade-in">
            <span className="bg-blue-500/30 backdrop-blur text-blue-100 text-sm px-4 py-1.5 rounded-full border border-blue-400/50 inline-block mb-6">
              Your Health, Our Priority
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Family Doctor<br />
              <span className="text-blue-300">Hospital</span>
            </h1>
            <p className="text-blue-100 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
              Providing compassionate, world-class healthcare to your family since 2005.
              Expert doctors, modern facilities, and personalized care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/appointment" className="btn-primary text-center text-base px-8 py-4">
                Book Appointment
              </Link>
              <Link to="/about" className="btn-outline border-white text-white hover:bg-white hover:text-blue-700 text-center text-base px-8 py-4">
                Learn More
              </Link>
            </div>
            <div className="flex items-center gap-6 mt-8 text-blue-200 text-sm">
              {['NABH Accredited', 'ISO Certified', '24/7 Emergency'].map(item => (
                <div key={item} className="flex items-center gap-1.5">
                  <CheckCircle size={15} className="text-green-400" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Quick Info Cards */}
      <section className="container mx-auto px-4 -mt-8 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickInfoCards.map((card) => {
            const Icon = card.icon;
            const colors = {
              red: 'bg-red-50 text-red-600 border-red-200',
              blue: 'bg-blue-50 text-blue-600 border-blue-200',
              green: 'bg-green-50 text-green-600 border-green-200',
              purple: 'bg-purple-50 text-purple-600 border-purple-200',
            };
            return (
              <div key={card.title} className="bg-white rounded-xl shadow-lg p-5 border border-gray-100">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${colors[card.color]}`}>
                  <Icon size={22} />
                </div>
                <p className="text-gray-500 text-xs">{card.title}</p>
                <p className="font-bold text-gray-800">{card.value}</p>
                <p className="text-xs text-gray-400 mt-0.5">{card.detail}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* About Summary */}
      <section className="py-20 container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h2 className="section-title mt-2">Welcome to Family Doctor Hospital</h2>
            <p className="text-gray-500 leading-relaxed mb-6">
              Family Doctor Hospital has been the cornerstone of healthcare in our community for over 15 years.
              We combine modern medical technology with compassionate care to provide the best outcomes for our patients.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Our team of experienced doctors, nurses, and healthcare professionals are dedicated to providing
              personalized care tailored to each patient's unique needs.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {['NABH Accredited Hospital', 'ISO 9001:2015 Certified', 'Expert Medical Team', '24/7 Patient Support'].map(item => (
                <div key={item} className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <Link to="/about" className="inline-flex items-center gap-2 mt-8 btn-primary">
              Learn More <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map(stat => (
              <div key={stat.label} className="bg-blue-600 text-white rounded-xl p-6 text-center">
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-blue-200 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">What We Offer</span>
            <h2 className="section-title mt-2">Our Services</h2>
            <p className="section-subtitle">Comprehensive healthcare services under one roof</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services" className="btn-outline">View All Services</Link>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-16 container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Our Specialists</span>
          <h2 className="section-title mt-2">Meet Our Doctors</h2>
          <p className="section-subtitle">Experienced specialists dedicated to your well-being</p>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-gray-100 rounded-xl h-72 animate-pulse"></div>
            ))}
          </div>
        ) : doctors.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {doctors.map(doctor => <DoctorCard key={doctor.id} doctor={doctor} />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { id: 1, name: 'Dr. Rajesh Kumar', specialization: 'General Physician', experience: 15, department_name: 'General Medicine' },
              { id: 2, name: 'Dr. Priya Sharma', specialization: 'Cardiologist', experience: 12, department_name: 'Cardiology' },
              { id: 3, name: 'Dr. Amit Patel', specialization: 'Orthopedic Surgeon', experience: 18, department_name: 'Orthopedics' },
              { id: 4, name: 'Dr. Sunita Verma', specialization: 'Pediatrician', experience: 10, department_name: 'Pediatrics' },
            ].map(doctor => <DoctorCard key={doctor.id} doctor={doctor} />)}
          </div>
        )}
        <div className="text-center mt-10">
          <Link to="/doctors" className="btn-outline">View All Doctors</Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Patient Stories</span>
            <h2 className="section-title mt-2">What Our Patients Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.length > 0 ? testimonials.map(t => (
              <TestimonialCard key={t.id} testimonial={t} />
            )) : [
              { id: 1, patient_name: 'Ramesh Gupta', review: 'Excellent care and very professional doctors. Highly recommend!', rating: 5, department: 'Cardiology' },
              { id: 2, patient_name: 'Meena Joshi', review: 'The staff is very helpful. Dr. Sunita was patient and explained everything.', rating: 5, department: 'Pediatrics' },
              { id: 3, patient_name: 'Suresh Nair', review: 'Great orthopedic team. I recovered faster than expected!', rating: 4, department: 'Orthopedics' },
            ].map(t => <TestimonialCard key={t.id} testimonial={t} />)}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Schedule Your Visit?</h2>
          <p className="text-blue-200 mb-8 text-lg">Book an appointment with our specialists today</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/appointment" className="bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Book Appointment
            </Link>
            <a href="tel:+919999999999" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-700 transition-colors">
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
