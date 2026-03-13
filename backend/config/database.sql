-- Create the hospital database
CREATE DATABASE IF NOT EXISTS hospital_db;
USE hospital_db;

-- Departments table
CREATE TABLE IF NOT EXISTS departments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  icon VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Doctors table
CREATE TABLE IF NOT EXISTS doctors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  specialization VARCHAR(100) NOT NULL,
  department_id INT,
  experience INT DEFAULT 0,
  qualification VARCHAR(200),
  email VARCHAR(100),
  phone VARCHAR(20),
  photo_url VARCHAR(255),
  available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL
);

-- Appointments table
CREATE TABLE IF NOT EXISTS appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  patient_name VARCHAR(100) NOT NULL,
  patient_phone VARCHAR(20) NOT NULL,
  patient_email VARCHAR(100) NOT NULL,
  department_id INT,
  doctor_id INT,
  appointment_date DATE NOT NULL,
  appointment_time VARCHAR(20),
  message TEXT,
  status ENUM('pending', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL,
  FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE SET NULL
);

-- Contact messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  subject VARCHAR(200),
  message TEXT NOT NULL,
  status ENUM('unread', 'read', 'replied') DEFAULT 'unread',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id INT AUTO_INCREMENT PRIMARY KEY,
  patient_name VARCHAR(100) NOT NULL,
  review TEXT NOT NULL,
  rating INT DEFAULT 5,
  department VARCHAR(100),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample departments
INSERT INTO departments (name, description, icon) VALUES
('General Medicine', 'Comprehensive care for adults covering a wide range of health conditions and preventive medicine.', 'stethoscope'),
('Cardiology', 'Expert heart care including diagnosis and treatment of cardiovascular diseases.', 'heart'),
('Orthopedics', 'Specialized treatment for bones, joints, and musculoskeletal system disorders.', 'bone'),
('Pediatrics', 'Dedicated healthcare for infants, children, and adolescents up to age 18.', 'baby'),
('Gynecology', 'Complete women\'s health services including obstetrics and reproductive care.', 'user-check'),
('Radiology', 'Advanced imaging services including X-ray, MRI, CT scan, and ultrasound.', 'scan');

-- Insert sample doctors
INSERT INTO doctors (name, specialization, department_id, experience, qualification, email, phone) VALUES
('Dr. Rajesh Kumar', 'General Physician', 1, 15, 'MBBS, MD (Internal Medicine)', 'rajesh.kumar@familydoctor.com', '+91 9876543210'),
('Dr. Priya Sharma', 'Cardiologist', 2, 12, 'MBBS, MD, DM (Cardiology)', 'priya.sharma@familydoctor.com', '+91 9876543211'),
('Dr. Amit Patel', 'Orthopedic Surgeon', 3, 18, 'MBBS, MS (Orthopedics)', 'amit.patel@familydoctor.com', '+91 9876543212'),
('Dr. Sunita Verma', 'Pediatrician', 4, 10, 'MBBS, MD (Pediatrics)', 'sunita.verma@familydoctor.com', '+91 9876543213'),
('Dr. Anita Singh', 'Gynecologist', 5, 14, 'MBBS, MS (Obstetrics & Gynecology)', 'anita.singh@familydoctor.com', '+91 9876543214'),
('Dr. Vikram Mehta', 'Radiologist', 6, 11, 'MBBS, MD (Radiology)', 'vikram.mehta@familydoctor.com', '+91 9876543215');

-- Insert sample testimonials
INSERT INTO testimonials (patient_name, review, rating, department) VALUES
('Ramesh Gupta', 'Excellent care and very professional doctors. The staff is very helpful and the facilities are top-notch. Highly recommend Family Doctor Hospital.', 5, 'Cardiology'),
('Meena Joshi', 'I had a great experience at this hospital. Dr. Sunita was very patient with my child and explained everything clearly. Thank you!', 5, 'Pediatrics'),
('Suresh Nair', 'The orthopedic team did an excellent job with my knee surgery. I recovered faster than expected. Great hospital!', 4, 'Orthopedics');
