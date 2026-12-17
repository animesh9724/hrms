
export interface Designation {
  id: string;
  name: string;
  departmentId: string;
}

export interface Department {
  id: string;
  companyId: string;
  name: string;
  designations: Designation[];
}

export interface DepartmentFormData {
  id?: string;
  name: string;
  companyId: string;
  designations: Designation[];
}

export const departments: Department[] = [
  { 
    id: "D-01", 
    companyId: "C-101", 
    name: "Engineering",
    designations: [
      { id: "DES-01", name: "Software Engineer", departmentId: "D-01" },
      { id: "DES-02", name: "Senior Software Engineer", departmentId: "D-01" },
      { id: "DES-03", name: "Tech Lead", departmentId: "D-01" },
      { id: "DES-04", name: "Engineering Manager", departmentId: "D-01" }
    ]
  },
  { 
    id: "D-02", 
    companyId: "C-101", 
    name: "Design",
    designations: [
      { id: "DES-05", name: "UI/UX Designer", departmentId: "D-02" },
      { id: "DES-06", name: "Senior Designer", departmentId: "D-02" },
      { id: "DES-07", name: "Design Lead", departmentId: "D-02" }
    ]
  },
  { 
    id: "D-04", 
    companyId: "C-101", 
    name: "Quality Assurance",
    designations: [
      { id: "DES-08", name: "QA Engineer", departmentId: "D-04" },
      { id: "DES-09", name: "Senior QA Engineer", departmentId: "D-04" },
      { id: "DES-10", name: "QA Lead", departmentId: "D-04" }
    ]
  },
  { 
    id: "D-05", 
    companyId: "C-101", 
    name: "DevOps",
    designations: [
      { id: "DES-11", name: "DevOps Engineer", departmentId: "D-05" },
      { id: "DES-12", name: "Senior DevOps Engineer", departmentId: "D-05" },
      { id: "DES-13", name: "Cloud Architect", departmentId: "D-05" }
    ]
  },
  { 
    id: "D-06", 
    companyId: "C-101", 
    name: "Project Management",
    designations: [
      { id: "DES-14", name: "Project Manager", departmentId: "D-06" },
      { id: "DES-15", name: "Senior Project Manager", departmentId: "D-06" },
      { id: "DES-16", name: "Program Manager", departmentId: "D-06" }
    ]
  },
  { 
    id: "D-03", 
    companyId: "C-102", 
    name: "Backend Team",
    designations: [
      { id: "DES-17", name: "Backend Developer", departmentId: "D-03" },
      { id: "DES-18", name: "Senior Backend Developer", departmentId: "D-03" },
      { id: "DES-19", name: "API Specialist", departmentId: "D-03" }
    ]
  },
  { 
    id: "D-07", 
    companyId: "C-102", 
    name: "Business Team",
    designations: [
      { id: "DES-20", name: "Business Analyst", departmentId: "D-07" },
      { id: "DES-21", name: "Senior Business Analyst", departmentId: "D-07" },
      { id: "DES-22", name: "Product Manager", departmentId: "D-07" }
    ]
  },
];