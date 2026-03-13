import React, { useState, useEffect } from 'react';
import DepartmentCard from '../components/DepartmentCard';
import { departmentsAPI } from '../services/api';

const fallbackDepartments = [
  { id: 1, name: 'General Medicine', description: 'Comprehensive care for adults covering a wide range of health conditions and preventive medicine.', icon: 'stethoscope' },
  { id: 2, name: 'Cardiology', description: 'Expert heart care including diagnosis and treatment of cardiovascular diseases.', icon: 'heart' },
  { id: 3, name: 'Orthopedics', description: 'Specialized treatment for bones, joints, and musculoskeletal system disorders.', icon: 'bone' },
  { id: 4, name: 'Pediatrics', description: 'Dedicated healthcare for infants, children, and adolescents up to age 18.', icon: 'baby' },
  { id: 5, name: 'Gynecology', description: 'Complete women\'s health services including obstetrics and reproductive care.', icon: 'user-check' },
  { id: 6, name: 'Radiology', description: 'Advanced imaging services including X-ray, MRI, CT scan, and ultrasound.', icon: 'scan' },
];

function Departments() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    departmentsAPI.getAll()
      .then(res => setDepartments(res.data?.length > 0 ? res.data : fallbackDepartments))
      .catch(() => setDepartments(fallbackDepartments))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="pt-20 min-h-screen">
      <div className="bg-gradient-to-r from-blue-700 to-blue-600 text-white py-14">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Our Departments</h1>
          <p className="text-blue-200 mt-2">Specialized care across multiple medical disciplines</p>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <div key={i} className="bg-gray-100 rounded-xl h-52 animate-pulse"></div>)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map(dept => <DepartmentCard key={dept.id} department={dept} />)}
          </div>
        )}
      </div>
    </div>
  );
}

export default Departments;
