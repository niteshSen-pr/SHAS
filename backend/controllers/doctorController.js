const User = require('../models/User');
const DoctorProfile = require('../models/DoctorProfile');

// @desc    Get all doctors
// @route   GET /api/doctors
// @access  Public
const getDoctors = async (req, res) => {
  try {
    const { specialization, search } = req.query;

    let query = { role: 'doctor' };
    
    // Find all users who are doctors
    const doctors = await User.find(query).select('-password');
    
    // Find their profiles
    const profiles = await DoctorProfile.find({
      user: { $in: doctors.map(d => d._id) }
    }).populate('user', 'name email role');

    // Filter by specialization if provided
    let results = profiles;
    if (specialization) {
      results = results.filter(p => p.specialization.toLowerCase().includes(specialization.toLowerCase()));
    }
    
    // Filter by search name
    if (search) {
      results = results.filter(p => p.user.name.toLowerCase().includes(search.toLowerCase()));
    }

    // Format response
    const formattedDoctors = results.map(profile => ({
      _id: profile.user._id,
      name: profile.user.name,
      email: profile.user.email,
      profileId: profile._id,
      specialization: profile.specialization,
      experience: profile.experience,
      availability: profile.availability,
      about: profile.about
    }));

    res.status(200).json(formattedDoctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDoctors
};
