const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

// Import models
const User = require('./models/User');
const DoctorProfile = require('./models/DoctorProfile');

// Doctor data with names, specialization, email, and password
const doctors = [
  {
    name: 'Aisha Khan',
    email: 'aisha.khan@hospital.com',
    password: 'doctor123',
    specialization: 'Cardiologist',
    experience: 12,
    availability: ['Monday 9AM-1PM', 'Wednesday 9AM-1PM', 'Friday 9AM-1PM'],
    about: 'Experienced cardiologist specializing in heart disease prevention and treatment.'
  },
  {
    name: 'Rajesh Sharma',
    email: 'rajesh.sharma@hospital.com',
    password: 'doctor123',
    specialization: 'Dermatologist',
    experience: 8,
    availability: ['Tuesday 10AM-3PM', 'Thursday 10AM-3PM', 'Saturday 10AM-1PM'],
    about: 'Expert dermatologist with focus on skin allergies and cosmetic dermatology.'
  },
  {
    name: 'Fatima Ali',
    email: 'fatima.ali@hospital.com',
    password: 'doctor123',
    specialization: 'Neurologist',
    experience: 15,
    availability: ['Monday 2PM-6PM', 'Wednesday 2PM-6PM', 'Friday 2PM-6PM'],
    about: 'Senior neurologist specializing in brain and nervous system disorders.'
  },
  {
    name: 'Ahmed Hassan',
    email: 'ahmed.hassan@hospital.com',
    password: 'doctor123',
    specialization: 'Orthopedic Surgeon',
    experience: 10,
    availability: ['Monday 9AM-12PM', 'Tuesday 9AM-12PM', 'Thursday 9AM-12PM'],
    about: 'Skilled orthopedic surgeon with expertise in joint replacement and sports injuries.'
  },
  {
    name: 'Priya Patel',
    email: 'priya.patel@hospital.com',
    password: 'doctor123',
    specialization: 'Pediatrician',
    experience: 9,
    availability: ['Monday 10AM-4PM', 'Wednesday 10AM-4PM', 'Saturday 10AM-2PM'],
    about: 'Caring pediatrician dedicated to children\'s health and wellness.'
  },
  {
    name: 'Omar Siddiqui',
    email: 'omar.siddiqui@hospital.com',
    password: 'doctor123',
    specialization: 'ENT Specialist',
    experience: 7,
    availability: ['Tuesday 9AM-1PM', 'Thursday 9AM-1PM', 'Friday 9AM-1PM'],
    about: 'ENT specialist treating ear, nose, and throat conditions with modern techniques.'
  },
  {
    name: 'Sana Malik',
    email: 'sana.malik@hospital.com',
    password: 'doctor123',
    specialization: 'Gynecologist',
    experience: 11,
    availability: ['Monday 9AM-2PM', 'Wednesday 9AM-2PM', 'Friday 9AM-2PM'],
    about: 'Experienced gynecologist providing comprehensive women\'s healthcare.'
  },
  {
    name: 'Vikram Singh',
    email: 'vikram.singh@hospital.com',
    password: 'doctor123',
    specialization: 'General Physician',
    experience: 6,
    availability: ['Monday 8AM-5PM', 'Tuesday 8AM-5PM', 'Wednesday 8AM-5PM', 'Thursday 8AM-5PM', 'Friday 8AM-5PM'],
    about: 'General physician available for routine checkups and common illnesses.'
  },
  {
    name: 'Zara Hussain',
    email: 'zara.hussain@hospital.com',
    password: 'doctor123',
    specialization: 'Ophthalmologist',
    experience: 13,
    availability: ['Tuesday 10AM-3PM', 'Thursday 10AM-3PM', 'Saturday 10AM-1PM'],
    about: 'Expert ophthalmologist specializing in eye surgeries and vision correction.'
  },
  {
    name: 'Imran Qureshi',
    email: 'imran.qureshi@hospital.com',
    password: 'doctor123',
    specialization: 'Psychiatrist',
    experience: 14,
    availability: ['Monday 11AM-5PM', 'Wednesday 11AM-5PM', 'Friday 11AM-5PM'],
    about: 'Compassionate psychiatrist specializing in mental health and behavioral therapy.'
  }
];

const seedDoctors = async () => {
  try {
    // Connect to MongoDB
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);

    console.log('\n--- Starting Doctor Seeding ---\n');

    let created = 0;
    let skipped = 0;

    for (const doc of doctors) {
      // Check if doctor already exists
      const existingUser = await User.findOne({ email: doc.email });
      if (existingUser) {
        console.log(`⏭️  Skipped (already exists): ${doc.name} - ${doc.email}`);
        skipped++;
        continue;
      }

      // Create user with role 'doctor'
      const user = await User.create({
        name: doc.name,
        email: doc.email,
        password: doc.password,
        role: 'doctor'
      });

      // Create doctor profile
      await DoctorProfile.create({
        user: user._id,
        specialization: doc.specialization,
        experience: doc.experience,
        availability: doc.availability,
        about: doc.about
      });

      console.log(`✅ Created: ${doc.name} | ${doc.specialization} | ${doc.email} | Password: ${doc.password}`);
      created++;
    }

    console.log('\n--- Seeding Complete ---');
    console.log(`✅ Created: ${created} doctors`);
    console.log(`⏭️  Skipped: ${skipped} doctors (already existed)`);
    console.log('\n--- Doctor Login Credentials ---\n');

    console.log('| Name                  | Specialization      | Email                          | Password   |');
    console.log('|-----------------------|---------------------|--------------------------------|------------|');
    for (const doc of doctors) {
      const namePad = doc.name.padEnd(21);
      const specPad = doc.specialization.padEnd(19);
      const emailPad = doc.email.padEnd(30);
      console.log(`| ${namePad} | ${specPad} | ${emailPad} | ${doc.password} |`);
    }

    console.log('\n');
    process.exit(0);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedDoctors();
