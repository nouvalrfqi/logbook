import { apiRequest, jsonBody, patchBody, deleteRequest } from './api';
import { Area, Branch } from '../types/logbook';

interface AreasResponse {
  status: string;
  areas: Area[];
}
interface BranchesResponse {
  status: string;
  branches: Branch[];
}
interface AreaResponse {
  status: string;
  area: Area;
}
interface BranchResponse {
  status: string;
  branch: Branch;
}

export const orgService = {
  async listAreas(): Promise<Area[]> {
    return (await apiRequest<AreasResponse>('/api/admin/areas')).areas;
  },
  async createArea(name: string): Promise<Area> {
    return (await apiRequest<AreaResponse>('/api/admin/areas', jsonBody({ name }))).area;
  },
  async updateArea(id: number, name: string): Promise<Area> {
    return (await apiRequest<AreaResponse>(`/api/admin/areas/${id}`, patchBody({ name }))).area;
  },
  async deleteArea(id: number): Promise<void> {
    await apiRequest(`/api/admin/areas/${id}`, deleteRequest());
  },

  async listBranches(): Promise<Branch[]> {
    return (await apiRequest<BranchesResponse>('/api/admin/branches')).branches;
  },
  async createBranch(input: { area_id: number; name: string; code?: string }): Promise<Branch> {
    return (await apiRequest<BranchResponse>('/api/admin/branches', jsonBody(input))).branch;
  },
  async updateBranch(
    id: number,
    input: { area_id?: number; name?: string; code?: string }
  ): Promise<Branch> {
    return (await apiRequest<BranchResponse>(`/api/admin/branches/${id}`, patchBody(input))).branch;
  },
  async deleteBranch(id: number): Promise<void> {
    await apiRequest(`/api/admin/branches/${id}`, deleteRequest());
  },
};
