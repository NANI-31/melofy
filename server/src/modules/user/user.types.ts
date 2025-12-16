import { UserRole } from "../../models";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  createdAt: Date;
}

export interface UpdateProfilePayload {
  name?: string;
  avatar?: string;
}
