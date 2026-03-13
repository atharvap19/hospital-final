import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Heart className="text-white" size={20} />
              </div>
              <div>
                <span className="font-bold text-lg">Family Doctor</span>
                <span className="text-gray-400 text-xs block">Hospital</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Your trusted healthcare partner. Providing compassionate, quality medical care to our community since 2005.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Departments', path: '/departments' },
                { name: 'Our Doctors', path: '/doctors' },
                { name: 'Services', path: '/services' },
                { name: 'Book Appointment', path: '/appointment' },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-blue-400 text-sm transition-colors flex items-center gap-1">
                    <span>→</span> {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Departments</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              {['General Medicine', 'Cardiology', 'Orthopedics', 'Pediatrics', 'Gynecology', 'Radiology'].map(dept => (
                <li key={dept} className="flex items-center gap-1">
                  <span className="text-blue-500">•</span> {dept}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <span>123 Medical Street, Health City, HC 400001</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone size={16} className="text-blue-400 flex-shrink-0" />
                <div>
                  <div>+91 9999-999-999</div>
                  <div>+91 8888-888-888</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail size={16} className="text-blue-400 flex-shrink-0" />
                <span>info@familydoctor.com</span>
              </div>
            </div>

            <div className="mt-4 bg-gray-800 rounded-lg p-3 text-sm">
              <p className="text-blue-400 font-medium">Emergency: 24/7</p>
              <p className="text-gray-400">OPD: Mon–Sat, 9 AM – 6 PM</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2024 Family Doctor Hospital. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed with ❤️ for better healthcare</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
