export interface User {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
}

export interface UsersState {
  loading: boolean;
  data: User[];
  error: string | null;
}