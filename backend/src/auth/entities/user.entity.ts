export interface User {
  id: number;
  created_at: string;
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  currentplan?: number;
}

export interface UserResponse {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  currentplan?: number;
  created_at: string;
}

export interface Plan {
  id: number;
  created_at: string;
  type: string;
  price: number;
  kaliamount: number;
}