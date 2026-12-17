// types/employee.ts
export interface Employee {
  id: string;
  companyId: string;
  departmentId: string;
  designationId: string;
  name: string;
  role: string;
  email: string;
  phone?: string;
  dob: string;
  joiningDate: string;
  availability: "available" | "wfh" | "on-leave" | "unavailable";
  currentProject: string;
  salary?: number;
  address?: string;
  supervisorId?: string;
  employmentType?: "Full-Time" | "Part-Time" | "Consultant" | "Intern";
}


export const employees: Employee[] = [
  {
    id: "E-201",
    companyId: "C-101",
    departmentId: "D-01",
    designationId: "DES-01",
    name: "Priya Sharma",
    role: "Frontend Developer",
    email: "priya.sharma@hrms.com",
    phone: "+91 9876543210",
    dob: "1996-11-25",
    joiningDate: "2022-01-15",
    availability: "available",
    currentProject: "p001",
    salary: 850000,
    address: "Mumbai, Maharashtra",
    supervisorId: "MGR-001",
    employmentType: "Full-Time",
  },
  {
    id: "E-202",
    companyId: "C-101",
    departmentId: "D-01",
    designationId: "DES-05",
    name: "Rohit Mehta",
    role: "UI/UX Designer",
    email: "rohit.mehta@hrms.com",
    phone: "+91 9876543211",
    dob: "1994-11-10",
    joiningDate: "2021-03-20",
    availability: "wfh",
    currentProject: "p001",
    salary: 750000,
    address: "Bangalore, Karnataka",
    supervisorId: "MGR-001",
    employmentType: "Full-Time",
  },
  {
    id: "E-203",
    companyId: "C-102",
    departmentId: "D-03",
    designationId: "DES-17",
    name: "Simran Kaur",
    role: "Backend Developer",
    email: "simran.kaur@hrms.com",
    phone: "+91 9876543212",
    dob: "1997-05-18",
    joiningDate: "2022-06-10",
    availability: "available",
    currentProject: "p003",
    salary: 900000,
    address: "Delhi, NCR",
    supervisorId: "MGR-002",
    employmentType: "Consultant",
  },
  {
    id: "E-204",
    companyId: "C-101",
    departmentId: "D-01",
    designationId: "DES-08",
    name: "Amit Tiwari",
    role: "QA Engineer",
    email: "amit.tiwari@hrms.com",
    phone: "+91 9876543213",
    dob: "1993-09-12",
    joiningDate: "2020-08-05",
    availability: "on-leave",
    currentProject: "p001",
    salary: 600000,
    address: "Pune, Maharashtra",
    supervisorId: "MGR-001",
    employmentType: "Full-Time",
  },
  {
    id: "E-205",
    companyId: "C-101",
    departmentId: "D-01",
    designationId: "DES-11",
    name: "Kavya Patel",
    role: "DevOps Engineer",
    email: "kavya.patel@hrms.com",
    phone: "+91 9876543214",
    dob: "1995-01-22",
    joiningDate: "2021-11-30",
    availability: "available",
    currentProject: "p002",
    salary: 950000,
    address: "Hyderabad, Telangana",
    supervisorId: "MGR-002",
    employmentType: "Full-Time",
  },
  {
    id: "E-210",
    companyId: "C-101",
    departmentId: "D-02",
    designationId: "DES-14",
    name: "Nisha Reddy",
    role: "Project Coordinator",
    email: "nisha.reddy@hrms.com",
    phone: "+91 9876543215",
    dob: "1998-11-03",
    joiningDate: "2023-02-14",
    availability: "available",
    currentProject: "p001",
    salary: 550000,
    address: "Chennai, Tamil Nadu",
    supervisorId: "MGR-001",
    employmentType: "Intern",
  },
  {
    id: "E-207",
    companyId: "C-102",
    departmentId: "D-03",
    designationId: "DES-20",
    name: "Sneha Gupta",
    role: "Business Analyst",
    email: "sneha.gupta@hrms.com",
    phone: "+91 9876543216",
    dob: "1992-03-29",
    joiningDate: "2019-07-22",
    availability: "available",
    currentProject: "p002",
    salary: 800000,
    address: "Gurgaon, Haryana",
    supervisorId: "MGR-002",
    employmentType: "Consultant",
  },
];
