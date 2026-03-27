// data.js – Persistent data layer using localStorage

const DEFAULT_DEPARTMENTS = [
  { id: 1, name: 'Computer Science', head: 'Dr. Anand Kumar', description: 'Covers programming, algorithms, AI, and software engineering.', color: '#2C5F8A' },
  { id: 2, name: 'Electronics & Communication', head: 'Dr. Meena Sundaram', description: 'Signal processing, VLSI, embedded systems and communications.', color: '#1A7A5E' },
  { id: 3, name: 'Mechanical Engineering', head: 'Prof. Rajesh Nair', description: 'Thermodynamics, manufacturing, design and robotics.', color: '#8A4A2C' },
  { id: 4, name: 'Civil Engineering', head: 'Dr. Suresh Babu', description: 'Structural engineering, transportation, and environmental systems.', color: '#6A2C8A' },
  { id: 5, name: 'Mathematics', head: 'Dr. Priya Rajan', description: 'Applied and pure mathematics, statistics and operations research.', color: '#2C7A5F' },
  { id: 6, name: 'Physics', head: 'Dr. Karthik Iyer', description: 'Applied physics, material science and quantum mechanics.', color: '#7A5F2C' },
];

const DEFAULT_STAFF = [
  {
    id: 1001, name: 'Dr. Anand Kumar', employeeId: 'FAC001', email: 'anand.kumar@college.edu',
    phone: '+91 9876543210', dob: '1975-06-15', gender: 'Male',
    address: '42 Anna Nagar, Chennai - 600040',
    department: 'Computer Science', designation: 'Professor & HOD', type: 'Faculty',
    status: 'Active', joinDate: '2005-07-01', salary: '120000',
    qualification: 'Ph.D in Computer Science', specialization: 'Artificial Intelligence',
    expertise: 'Machine Learning, Deep Learning, Data Structures, Algorithms',
    publications: 'Published 34 research papers in IEEE and Springer journals. Author of "Modern AI Techniques" textbook.',
    bio: 'Dr. Anand Kumar is a distinguished faculty member with over 18 years of teaching and research experience in AI and machine learning.'
  },
  {
    id: 1002, name: 'Dr. Meena Sundaram', employeeId: 'FAC002', email: 'meena.sundaram@college.edu',
    phone: '+91 9876543211', dob: '1978-03-22', gender: 'Female',
    address: '18 T Nagar, Chennai - 600017',
    department: 'Electronics & Communication', designation: 'Professor & HOD', type: 'Faculty',
    status: 'Active', joinDate: '2007-06-15', salary: '115000',
    qualification: 'Ph.D in Electronics Engineering', specialization: 'VLSI Design',
    expertise: 'VLSI, Signal Processing, Embedded Systems, IoT',
    publications: 'Author of 22 research papers. Co-inventor of 2 patents on low-power VLSI circuits.',
    bio: 'Dr. Meena is a pioneering researcher in VLSI design with international collaborations in Singapore and Germany.'
  },
  {
    id: 1003, name: 'Prof. Rajesh Nair', employeeId: 'FAC003', email: 'rajesh.nair@college.edu',
    phone: '+91 9876543212', dob: '1972-11-08', gender: 'Male',
    address: '7 Velachery Main Road, Chennai - 600042',
    department: 'Mechanical Engineering', designation: 'Professor & HOD', type: 'Faculty',
    status: 'Active', joinDate: '2000-08-01', salary: '118000',
    qualification: 'Ph.D in Mechanical Engineering', specialization: 'Thermal Engineering',
    expertise: 'Thermodynamics, Heat Transfer, Manufacturing, CAD/CAM',
    publications: 'Published 18 papers. Completed 3 funded research projects from DST.',
    bio: 'Prof. Rajesh brings 24 years of rich experience in mechanical systems and industrial collaboration.'
  },
  {
    id: 1004, name: 'Dr. Priya Rajan', employeeId: 'FAC004', email: 'priya.rajan@college.edu',
    phone: '+91 9876543213', dob: '1982-07-19', gender: 'Female',
    address: '23 Adyar, Chennai - 600020',
    department: 'Mathematics', designation: 'Associate Professor & HOD', type: 'Faculty',
    status: 'Active', joinDate: '2010-06-01', salary: '95000',
    qualification: 'Ph.D in Applied Mathematics', specialization: 'Operations Research',
    expertise: 'Linear Programming, Graph Theory, Statistics, Numerical Methods',
    publications: 'Authored 15 papers in international journals on optimization problems.',
    bio: 'Dr. Priya is known for her engaging teaching style and research in mathematical optimization.'
  },
  {
    id: 1005, name: 'Mr. Suresh Kumar', employeeId: 'ADM001', email: 'suresh.kumar@college.edu',
    phone: '+91 9876543214', dob: '1980-02-14', gender: 'Male',
    address: '5 Kilpauk, Chennai - 600010',
    department: 'Computer Science', designation: 'Lab Instructor', type: 'Technical',
    status: 'Active', joinDate: '2012-08-01', salary: '55000',
    qualification: 'M.Sc. Computer Science', specialization: 'Network Administration',
    expertise: 'Linux, Networking, Lab Management, Python',
    publications: '',
    bio: 'Mr. Suresh manages the CS labs and provides technical support to students and faculty.'
  },
  {
    id: 1006, name: 'Mrs. Lakshmi Priya', employeeId: 'ADM002', email: 'lakshmi.priya@college.edu',
    phone: '+91 9876543215', dob: '1985-09-30', gender: 'Female',
    address: '31 Tambaram, Chennai - 600045',
    department: 'Civil Engineering', designation: 'Administrative Officer', type: 'Administrative',
    status: 'Active', joinDate: '2015-01-15', salary: '48000',
    qualification: 'MBA in HR Management', specialization: 'Administration',
    expertise: 'HR, Office Management, Record Keeping',
    publications: '',
    bio: 'Mrs. Lakshmi handles all administrative operations for the Civil Engineering department efficiently.'
  },
  {
    id: 1007, name: 'Dr. Karthik Iyer', employeeId: 'FAC007', email: 'karthik.iyer@college.edu',
    phone: '+91 9876543216', dob: '1979-12-05', gender: 'Male',
    address: '9 Mylapore, Chennai - 600004',
    department: 'Physics', designation: 'Professor & HOD', type: 'Faculty',
    status: 'On Leave', joinDate: '2008-07-01', salary: '110000',
    qualification: 'Ph.D in Applied Physics', specialization: 'Quantum Mechanics',
    expertise: 'Quantum Physics, Material Science, Photonics, Nanotechnology',
    publications: 'Author of 27 research papers. Visiting researcher at IISc Bangalore.',
    bio: 'Dr. Karthik is on research leave collaborating with IISc on nano-photonic materials.'
  },
  {
    id: 1008, name: 'Ms. Divya Menon', employeeId: 'FAC008', email: 'divya.menon@college.edu',
    phone: '+91 9876543217', dob: '1990-04-18', gender: 'Female',
    address: '14 Porur, Chennai - 600116',
    department: 'Computer Science', designation: 'Assistant Professor', type: 'Faculty',
    status: 'Active', joinDate: '2018-06-15', salary: '72000',
    qualification: 'M.Tech in Computer Science', specialization: 'Cloud Computing',
    expertise: 'Cloud Computing, Web Development, Java, Python',
    publications: 'Presented 5 papers at national conferences.',
    bio: 'Ms. Divya is a young and enthusiastic faculty member passionate about cloud technologies and mentoring students.'
  },
  {
    id: 1009, name: 'Prof. Ramesh Babu', employeeId: 'FAC009', email: 'ramesh.babu@college.edu',
    phone: '+91 9876543218', dob: '1963-01-25', gender: 'Male',
    address: '2 Royapettah, Chennai - 600014',
    department: 'Mechanical Engineering', designation: 'Senior Professor', type: 'Faculty',
    status: 'Retired', joinDate: '1992-07-01', salary: '0',
    qualification: 'Ph.D in Mechanical Engineering', specialization: 'Robotics',
    expertise: 'Robotics, Automation, Manufacturing Systems',
    publications: 'Published over 45 papers across 30 years of service.',
    bio: 'Prof. Ramesh retired after 30 years of distinguished service, establishing the robotics lab.'
  },
  {
    id: 1010, name: 'Mr. Arun Pandi', employeeId: 'TEC001', email: 'arun.pandi@college.edu',
    phone: '+91 9876543219', dob: '1988-08-12', gender: 'Male',
    address: '66 Sholinganallur, Chennai - 600119',
    department: 'Electronics & Communication', designation: 'Senior Lab Technician', type: 'Technical',
    status: 'Active', joinDate: '2014-09-01', salary: '42000',
    qualification: 'B.E. Electronics', specialization: 'Embedded Systems',
    expertise: 'Arduino, Raspberry Pi, Circuit Design, Lab Maintenance',
    publications: '',
    bio: 'Mr. Arun oversees the ECE lab infrastructure and assists faculty with hardware experiments.'
  },
];

function initData() {
  if (!localStorage.getItem('staffData')) {
    localStorage.setItem('staffData', JSON.stringify(DEFAULT_STAFF));
  }
  if (!localStorage.getItem('departmentsData')) {
    localStorage.setItem('departmentsData', JSON.stringify(DEFAULT_DEPARTMENTS));
  }
}

function getStaff() {
  initData();
  return JSON.parse(localStorage.getItem('staffData') || '[]');
}

function saveStaff(data) {
  localStorage.setItem('staffData', JSON.stringify(data));
}

function getDepartments() {
  initData();
  return JSON.parse(localStorage.getItem('departmentsData') || '[]');
}

function saveDepartments(data) {
  localStorage.setItem('departmentsData', JSON.stringify(data));
}

// Run init on load
initData();
