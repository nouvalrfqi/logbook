import { apiRequest, jsonBody, patchBody } from './api';
import { Role, UserAccount } from '../types/logbook';

interface UsersResponse {
  status: string;
  users: UserAccount[];
}
interface UserResponse {
  status: string;
  user: UserAccount;
}

export interface CreateUserInput {
  nip: string;
  nama: string;
  jabatan: string;
  role: Role;
  branch_id: number | null;
  password: string;
  semboyan_cabang?: string;
}

export interface UpdateUserInput {
  nama?: string;
  jabatan?: string;
  role?: Role;
  branch_id?: number | null;
  active?: boolean;
  password?: string;
  semboyan_cabang?: string;
}

export const userService = {
  async list(): Promise<UserAccount[]> {
    return (await apiRequest<UsersResponse>('/api/admin/users')).users;
  },

  async create(input: CreateUserInput): Promise<number> {
    const json = await apiRequest<{ status: string; id: number }>(
      '/api/admin/users',
      jsonBody(input)
    );
    return json.id;
  },

  async update(id: number, patch: UpdateUserInput): Promise<UserAccount> {
    return (await apiRequest<UserResponse>(`/api/admin/users/${id}`, patchBody(patch))).user;
  },
};
