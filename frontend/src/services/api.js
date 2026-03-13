import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || 'Something went wrong';
    return Promise.reject({ message, errors: error.response?.data?.errors });
  }
);

// Departments API
export const departmentsAPI = {
  getAll: () => api.get('/departments'),
  getById: (id) => api.get(`/departments/${id}`),
};

// Doctors API
export const doctorsAPI = {
  getAll: (departmentId) => api.get('/doctors', { params: departmentId ? { department_id: departmentId } : {} }),
  getById: (id) => api.get(`/doctors/${id}`),
};

// Appointments API
export const appointmentsAPI = {
  create: (data) => api.post('/appointments', data),
  getAll: () => api.get('/appointments'),
  updateStatus: (id, status) => api.patch(`/appointments/${id}/status`, { status }),
};

// Contact API
export const contactAPI = {
  send: (data) => api.post('/contact', data),
};

// Testimonials API
export const testimonialsAPI = {
  getAll: () => api.get('/testimonials'),
};

export default api;
