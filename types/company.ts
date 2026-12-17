// types/company.ts
export interface Company {
  id: string;
  name: string;
  email: string;
  phone: string;
  industry: string;
  size: "1-10" | "11-50" | "51-200" | "201-500" | "501-1000" | "1000+";
  status: "active" | "inactive" | "suspended";
  joinedDate: string;
  subscription: "free" | "basic" | "premium" | "enterprise";
  contactPerson: string;
  location: string;
}

export interface ContactQuery {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  message: string;
  status: "new" | "in-progress" | "resolved";
  submittedAt: string;
}
