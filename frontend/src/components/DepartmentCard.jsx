import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Stethoscope, Heart, Bone, Baby, UserCheck, Scan } from 'lucide-react';

const iconMap = {
  stethoscope: Stethoscope,
  heart: Heart,
  bone: Bone,
  baby: Baby,
  'user-check': UserCheck,
  scan: Scan,
};

function DepartmentCard({ department }) {
  const Icon = iconMap[department.icon] || Stethoscope;

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 group border border-gray-100 hover:border-blue-200">
      <div className="bg-blue-50 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
        <Icon size={26} className="text-blue-600 group-hover:text-white transition-colors" />
      </div>
      <h3 className="font-bold text-lg text-gray-800 mb-2">{department.name}</h3>
      <p className="text-gray-500 text-sm leading-relaxed mb-4">{department.description}</p>
      <Link
        to="/appointment"
        className="text-blue-600 text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
      >
        Book Consultation <ArrowRight size={14} />
      </Link>
    </div>
  );
}

export default DepartmentCard;
