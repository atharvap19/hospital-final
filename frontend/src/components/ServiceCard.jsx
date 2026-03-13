import React from 'react';

function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 text-center group hover:-translate-y-1">
      <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 transition-colors">
        <Icon size={28} className="text-blue-600 group-hover:text-white transition-colors" />
      </div>
      <h3 className="font-bold text-gray-800 mb-2">{service.title}</h3>
      <p className="text-gray-500 text-sm">{service.description}</p>
    </div>
  );
}

export default ServiceCard;
