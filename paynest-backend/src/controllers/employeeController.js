const db = require('../models');
const bcrypt = require('bcryptjs');

const User = db.User;
const Department = db.Department;
const EmployeeProfile = db.EmployeeProfile;

exports.createDepartment = async (req, res) => {
  try {
      console.log('✅ Incoming body:', req.body); // log the body for debug

    const { name, description } = req.body;
     if (!name) {
      return res.status(400).json({ error: 'Department name is required' });
    }

    const dept = await db.Department.create({
      name,
      description
    });

    res.status(201).json(dept);
  } catch (err) {
    console.error("Department creation error:", err); // ← full Sequelize error
    res.status(500).json({ error: err.message });      // ← show real reason
  }
};

exports.onboardEmployee = async (req, res) => {
  try {
    const {
      fullName,
      email,
      password,
      jobTitle,
      phone,
      address,
      startDate,
      departmentId
    } = req.body;

    // Create user account
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role: 'employee'
    });

    // Create employee profile
    const profile = await EmployeeProfile.create({
      userId: user.id,
      jobTitle,
      phone,
      address,
      startDate,
      departmentId
    });

    res.status(201).json({
      message: 'Employee onboarded successfully',
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName
      },
      profile
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getEmployees = async (req, res) => {
  try {
    const employees = await User.findAll({
      where: { role: 'employee' },
      include: [{ model: EmployeeProfile, as: 'profile' }]
    });
    res.status(200).json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createEmployee = async (req, res) => {
  try {
    const {
      fullName,
      email,
      password,
      jobTitle,
      phone,
      address,
      startDate,
      departmentId
    } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role: 'employee'
    });

    const profile = await EmployeeProfile.create({
      userId: user.id,
      jobTitle,
      phone,
      address,
      startDate,
      departmentId
    });

    res.status(201).json({
      message: 'Employee created successfully',
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName
      },
      profile
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      fullName,
      email,
      password,
      jobTitle,
      phone,
      address,
      startDate,
      departmentId
    } = req.body;

    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ message: 'Employee not found' });

    if (password) {
      user.password = await bcrypt.hash(password, 10);
    }
    if (fullName) user.fullName = fullName;
    if (email) user.email = email;

    await user.save();

    const profile = await EmployeeProfile.findOne({ where: { userId: id } });
    if (!profile) return res.status(404).json({ message: 'Employee profile not found' });

    if (jobTitle) profile.jobTitle = jobTitle;
    if (phone) profile.phone = phone;
    if (address) profile.address = address;
    if (startDate) profile.startDate = startDate;
    if (departmentId) profile.departmentId = departmentId;

    await profile.save();

    res.status(200).json({ message: 'Employee updated successfully', user, profile });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ message: 'Employee not found' });

    // Delete associated profile first
    const profile = await EmployeeProfile.findOne({ where: { userId: id } });
    if (profile) {
      await profile.destroy();
    }

    await user.destroy();

    res.status(200).json({ message: 'Employee deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
