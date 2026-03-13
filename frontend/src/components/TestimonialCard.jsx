import React from 'react';
import { Star, Quote } from 'lucide-react';

function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 relative">
      <Quote className="text-blue-100 absolute top-4 right-4" size={40} />
      <div className="flex items-center gap-1 mb-3">
        {[...Array(testimonial.rating || 5)].map((_, i) => (
          <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
        ))}
      </div>
      <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">"{testimonial.review}"</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
          {testimonial.patient_name?.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-sm text-gray-800">{testimonial.patient_name}</p>
          <p className="text-blue-500 text-xs">{testimonial.department}</p>
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard;
