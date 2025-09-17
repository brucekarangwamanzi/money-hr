// src/seeders/202309050002-create-sample-employees.js
const db = require('../models');
const bcrypt = require('bcryptjs');

const User = db.User;
const EmployeeProfile = db.EmployeeProfile;

module.exports = async () => {
  const employees = [
    {
      fullName: 'Alice Johnson',
      email: 'alice@company.com',
      password: 'password123',
      jobTitle: 'Software Engineer',
      phone: '+1234567890',
      address: '123 Main St, City, State',
      startDate: '2023-01-15'
    },
    {
      fullName: 'Bob Smith',
      email: 'bob@company.com',
      password: 'password123',
      jobTitle: 'UI/UX Designer',
      phone: '+1234567891',
      address: '456 Elm St, City, State',
      startDate: '2023-02-20'
    },
    {
      fullName: 'Charlie Brown',
      email: 'charlie@company.com',
      password: 'password123',
      jobTitle: 'Project Manager',
      phone: '+1234567892',
      address: '789 Oak St, City, State',
      startDate: '2023-03-10'
    },
    {
      fullName: 'Diana Prince',
      email: 'diana@company.com',
      password: 'password123',
      jobTitle: 'HR Specialist',
      phone: '+1234567893',
      address: '101 Pine St, City, State',
      startDate: '2023-04-05'
    },
    {
      fullName: 'Eve Adams',
      email: 'eve@company.com',
      password: 'password123',
      jobTitle: 'Data Analyst',
      phone: '+1234567894',
      address: '202 Maple St, City, State',
      startDate: '2023-05-12'
    }
  ];

  for (const emp of employees) {
    const hashedPassword = await bcrypt.hash(emp.password, 10);

    const user = await User.findOrCreate({
      where: { email: emp.email },
      defaults: {
        fullName: emp.fullName,
        email: emp.email,
        password: hashedPassword,
        role: 'employee'
      }
    });

    // If user was created, create profile
    if (user[1]) { // user[1] is true if created
      await EmployeeProfile.create({
        userId: user[0].id,
        jobTitle: emp.jobTitle,
        phone: emp.phone,
        address: emp.address,
        startDate: emp.startDate
      });
    }
  }
};
