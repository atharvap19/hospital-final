import React, { useState, useEffect } from 'react';
import { CheckCircle, Loader, Calendar, User, Phone, Mail, MessageSquare } from 'lucide-react';
import { appointmentsAPI, departmentsAPI, doctorsAPI } from '../services/api';

function Appointment() {
  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    patient_name: '',
    patient_phone: '',
    patient_email: '',
    department_id: '',
    doctor_id: '',
    appointment_date: '',
    appointment_time: '',
    message: '',
  });

  useEffect(() => {
    departmentsAPI.getAll().then(res => setDepartments(res.data || [])).catch(console.error);
  }, []);

  useEffect(() => {
    if (form.department_id) {
      doctorsAPI.getAll(form.department_id)
        .then(res => setDoctors(res.data || []))
        .catch(console.error);
      setForm(prev => ({ ...prev, doctor_id: '' }));
    }
  }, [form.department_id]);

  const validate = () => {
    const newErrors = {};
    if (!form.patient_name.trim()) newErrors.patient_name = 'Name is required';
    if (!form.patient_phone.trim()) newErrors.patient_phone = 'Phone is required';
    if (!form.patient_email.trim()) newErrors.patient_email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.patient_email)) newErrors.patient_email = 'Invalid email';
    if (!form.department_id) newErrors.department_id = 'Please select department';
    if (!form.doctor_id) newErrors.doctor_id = 'Please select doctor';
    if (!form.appointment_date) newErrors.appointment_date = 'Please select date';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setError('');
    try {
      await appointmentsAPI.create(form);
      setSuccess(true);
      setForm({ patient_name: '', patient_phone: '', patient_email: '', department_id: '', doctor_id: '', appointment_date: '', appointment_time: '', message: '' });
    } catch (err) {
      setError(err.message || 'Failed to book appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  if (success) {
    return (
      <div className="pt-24 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-10 text-center max-w-md mx-4">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Appointment Booked!</h2>
          <p className="text-gray-500 mb-6">We'll contact you within 24 hours to confirm your appointment.</p>
          <button onClick={() => setSuccess(false)} className="btn-primary w-full">
            Book Another Appointment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-700 to-blue-600 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold">Book an Appointment</h1>
          <p className="text-blue-200 mt-2">Fill in the details below and we'll confirm your appointment</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-4 mb-6 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    <User size={14} className="inline mr-1" /> Full Name *
                  </label>
                  <input
                    type="text"
                    name="patient_name"
                    value={form.patient_name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`input-field ${errors.patient_name ? 'border-red-400 focus:ring-red-400' : ''}`}
                  />
                  {errors.patient_name && <p className="text-red-500 text-xs mt-1">{errors.patient_name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    <Phone size={14} className="inline mr-1" /> Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="patient_phone"
                    value={form.patient_phone}
                    onChange={handleChange}
                    placeholder="+91 9999-999-999"
                    className={`input-field ${errors.patient_phone ? 'border-red-400 focus:ring-red-400' : ''}`}
                  />
                  {errors.patient_phone && <p className="text-red-500 text-xs mt-1">{errors.patient_phone}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <Mail size={14} className="inline mr-1" /> Email Address *
                </label>
                <input
                  type="email"
                  name="patient_email"
                  value={form.patient_email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className={`input-field ${errors.patient_email ? 'border-red-400 focus:ring-red-400' : ''}`}
                />
                {errors.patient_email && <p className="text-red-500 text-xs mt-1">{errors.patient_email}</p>}
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Department *</label>
                  <select
                    name="department_id"
                    value={form.department_id}
                    onChange={handleChange}
                    className={`input-field ${errors.department_id ? 'border-red-400' : ''}`}
                  >
                    <option value="">Select Department</option>
                    {departments.length > 0 ? departments.map(d => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    )) : [
                      { id: 1, name: 'General Medicine' }, { id: 2, name: 'Cardiology' },
                      { id: 3, name: 'Orthopedics' }, { id: 4, name: 'Pediatrics' },
                      { id: 5, name: 'Gynecology' }, { id: 6, name: 'Radiology' },
                    ].map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                  {errors.department_id && <p className="text-red-500 text-xs mt-1">{errors.department_id}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Doctor *</label>
                  <select
                    name="doctor_id"
                    value={form.doctor_id}
                    onChange={handleChange}
                    className={`input-field ${errors.doctor_id ? 'border-red-400' : ''}`}
                    disabled={!form.department_id}
                  >
                    <option value="">Select Doctor</option>
                    {doctors.map(d => (
                      <option key={d.id} value={d.id}>{d.name} - {d.specialization}</option>
                    ))}
                  </select>
                  {errors.doctor_id && <p className="text-red-500 text-xs mt-1">{errors.doctor_id}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    <Calendar size={14} className="inline mr-1" /> Preferred Date *
                  </label>
                  <input
                    type="date"
                    name="appointment_date"
                    value={form.appointment_date}
                    onChange={handleChange}
                    min={today}
                    className={`input-field ${errors.appointment_date ? 'border-red-400' : ''}`}
                  />
                  {errors.appointment_date && <p className="text-red-500 text-xs mt-1">{errors.appointment_date}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Preferred Time</label>
                  <select name="appointment_time" value={form.appointment_time} onChange={handleChange} className="input-field">
                    <option value="">Select Time</option>
                    {['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
                      '12:00 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <MessageSquare size={14} className="inline mr-1" /> Additional Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Describe your symptoms or any special requirements..."
                  className="input-field resize-none"
                />
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full py-4 text-base flex items-center justify-center gap-2">
                {loading ? (
                  <><Loader size={18} className="animate-spin" /> Booking...</>
                ) : (
                  'Book Appointment'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Appointment;
