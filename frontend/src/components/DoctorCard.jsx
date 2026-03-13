import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Award } from 'lucide-react';

function DoctorCard({ doctor }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 flex justify-center">
        <div className="w-28 h-28 rounded-full bg-blue-200 flex items-center justify-center text-4xl font-bold text-blue-600 overflow-hidden">
          {doctor.photo_url ? (
            <img src={doctor.photo_url} alt={doctor.name} className="w-full h-full object-cover" />
          ) : (
            doctor.name?.charAt(0)
          )}
        </div>
      </div>
      <div className="p-5 text-center">
        <h3 className="font-bold text-lg text-gray-800">{doctor.name}</h3>
        <p className="text-blue-600 text-sm font-medium mt-1">{doctor.specialization}</p>
        <p className="text-gray-500 text-xs mt-1">{doctor.department_name}</p>

        <div className="flex justify-center gap-4 mt-3 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Clock size={14} className="text-blue-500" />
            <span>{doctor.experience} yrs</span>
          </div>
          <div className="flex items-center gap-1">
            <Award size={14} className="text-blue-500" />
            <span>{doctor.qualification?.split(',')[0]}</span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-1 mt-2">
          {[1,2,3,4,5].map(i => (
            <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" />
          ))}
        </div>

        <Link
          to="/appointment"
          className="mt-4 block w-full btn-primary text-center text-sm py-2.5"
        >
          Book Appointment
        </Link>
      </div>
    </div>
  );
}

export default DoctorCard;
