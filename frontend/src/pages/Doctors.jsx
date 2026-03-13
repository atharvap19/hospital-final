import React, { useState, useEffect } from 'react';
import DoctorCard from '../components/DoctorCard';
import { doctorsAPI, departmentsAPI } from '../services/api';

const fallbackDoctors = [
  { id: 1, name: 'Dr. Rajesh Kumar', specialization: 'General Physician', experience: 15, department_name: 'General Medicine', qualification: 'MBBS, MD' },
  { id: 2, name: 'Dr. Priya Sharma', specialization: 'Cardiologist', experience: 12, department_name: 'Cardiology', qualification: 'MBBS, DM' },
  { id: 3, name: 'Dr. Amit Patel', specialization: 'Orthopedic Surgeon', experience: 18, department_name: 'Orthopedics', qualification: 'MBBS, MS' },
  { id: 4, name: 'Dr. Sunita Verma', specialization: 'Pediatrician', experience: 10, department_name: 'Pediatrics', qualification: 'MBBS, MD' },
  { id: 5, name: 'Dr. Anita Singh', specialization: 'Gynecologist', experience: 14, department_name: 'Gynecology', qualification: 'MBBS, MS' },
  { id: 6, name: 'Dr. Vikram Mehta', specialization: 'Radiologist', experience: 11, department_name: 'Radiology', qualification: 'MBBS, MD' },
];

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [selectedDept, setSelectedDept] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    departmentsAPI.getAll().then(res => setDepartments(res.data || [])).catch(console.error);
    fetchDoctors();
  }, []);

  const fetchDoctors = async (deptId = '') => {
    setLoading(true);
    try {
      const res = await doctorsAPI.getAll(deptId);
      setDoctors(res.data?.length > 0 ? res.data : fallbackDoctors);
    } catch {
      setDoctors(fallbackDoctors);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (deptId) => {
    setSelectedDept(deptId);
    fetchDoctors(deptId);
  };

  return (
    <div className="pt-20 min-h-screen">
      <div className="bg-gradient-to-r from-blue-700 to-blue-600 text-white py-14">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Our Doctors</h1>
          <p className="text-blue-200 mt-2">Expert specialists committed to your health</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Department filter */}
        {departments.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            <button
              onClick={() => handleFilter('')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${!selectedDept ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              All Doctors
            </button>
            {departments.map(dept => (
              <button
                key={dept.id}
                onClick={() => handleFilter(dept.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedDept == dept.id ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {dept.name}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(6)].map((_, i) => <div key={i} className="bg-gray-100 rounded-xl h-72 animate-pulse"></div>)}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {doctors.map(doctor => <DoctorCard key={doctor.id} doctor={doctor} />)}
          </div>
        )}
      </div>
    </div>
  );
}

export default Doctors;
