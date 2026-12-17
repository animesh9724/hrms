// data/contactQueries.ts
import { ContactQuery } from "@/types/company";

export const contactQueries: ContactQuery[] = [
  {
    id: "Q-001",
    companyName: "Innovate Corp",
    contactPerson: "Sanjay Verma",
    email: "sanjay@innovatecorp.com",
    phone: "+91 9876543220",
    message: "Interested in your enterprise plan. Can we schedule a demo?",
    status: "new",
    submittedAt: "2024-03-28T10:30:00Z",
  },
  {
    id: "Q-002",
    companyName: "Digital Waves",
    contactPerson: "Meera Nair",
    email: "meera@digitalwaves.com",
    phone: "+91 9876543221",
    message:
      "Need information about integration capabilities with our existing HR system.",
    status: "in-progress",
    submittedAt: "2024-03-27T14:15:00Z",
  },
  {
    id: "Q-003",
    companyName: "CloudTech Solutions",
    contactPerson: "Arun Reddy",
    email: "arun@cloudtech.com",
    phone: "+91 9876543222",
    message: "Looking for pricing details for 100+ employees.",
    status: "new",
    submittedAt: "2024-03-28T09:00:00Z",
  },
  {
    id: "Q-004",
    companyName: "Green Energy Ltd",
    contactPerson: "Priyanka Das",
    email: "priyanka@greenenergy.com",
    phone: "+91 9876543223",
    message:
      "We are evaluating HRMS solutions. Please share your feature list.",
    status: "resolved",
    submittedAt: "2024-03-25T16:45:00Z",
  },
  {
    id: "Q-005",
    companyName: "MediCare Plus",
    contactPerson: "Dr. Rohan Malhotra",
    email: "rohan@medicareplus.com",
    phone: "+91 9876543224",
    message: "Interested in the compliance features for healthcare industry.",
    status: "in-progress",
    submittedAt: "2024-03-26T11:20:00Z",
  },
];
