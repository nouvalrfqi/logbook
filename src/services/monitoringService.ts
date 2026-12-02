import { apiRequest } from './api';
import {
  DominantActivity,
  KekuatanMaster,
  KekuatanRealisasi,
  MonitoringArea,
  MonitoringTarget,
  MyHope,
  PersonalTarget,
  PlanRealisasiLog,
  ProspekItem,
  RencanaKerjaTahunan,
  SupervisoryComment,
  UserAccount,
} from '../types/logbook';

interface ListResponse {
  status: string;
  employees: MonitoringTarget[];
}

interface OrgResponse {
  status: string;
  areas: MonitoringArea[];
}

export interface EmployeeLogbook {
  employee: UserAccount;
  data: {
    kekuatanMaster: KekuatanMaster[];
    kekuatanRealisasi: KekuatanRealisasi[];
    myHopes: MyHope[];
    dominantActivities: DominantActivity[];
    personalTargets: PersonalTarget[];
    planRealisasiLogs: PlanRealisasiLog[];
    rencanaKerjaTahunan: RencanaKerjaTahunan[];
    prospekItems: ProspekItem[];
  };
  comments: SupervisoryComment[];
}

interface LogbookResponse {
  status: string;
  employee: UserAccount;
  data: EmployeeLogbook['data'];
  comments: SupervisoryComment[];
}

export const monitoringService = {
  async listEmployees(): Promise<MonitoringTarget[]> {
    const json = await apiRequest<ListResponse>('/api/monitoring/employees');
    return json.employees;
  },

  async listOrgTree(): Promise<MonitoringArea[]> {
    const json = await apiRequest<OrgResponse>('/api/monitoring/org');
    return json.areas;
  },

  async getEmployeeLogbook(id: number): Promise<EmployeeLogbook> {
    return apiRequest<LogbookResponse>(`/api/monitoring/employees/${id}/logbook`);
  },
};
