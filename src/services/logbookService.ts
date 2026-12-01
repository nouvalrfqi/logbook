import { apiRequest, jsonBody, patchBody, deleteRequest } from './api';

type Payload = Record<string, unknown>;

function create(path: string, body: Payload) {
  return apiRequest(path, jsonBody(body));
}

function remove(path: string) {
  return apiRequest(path, deleteRequest());
}

export const logbookService = {
  createKekuatan: (body: Payload) => create('/api/logbook/kekuatan-realisasi', body),
  deleteKekuatan: (id: number) => remove(`/api/logbook/kekuatan-realisasi/${id}`),

  createMyHope: (body: Payload) => create('/api/logbook/my-hopes', body),
  deleteMyHope: (id: number) => remove(`/api/logbook/my-hopes/${id}`),

  createDominant: (body: Payload) => create('/api/logbook/dominant-activities', body),
  deleteDominant: (id: number) => remove(`/api/logbook/dominant-activities/${id}`),

  createPersonalTarget: (body: Payload) => create('/api/logbook/personal-targets', body),
  deletePersonalTarget: (id: number) => remove(`/api/logbook/personal-targets/${id}`),

  createPlanRiil: (body: Payload) => create('/api/logbook/plan-riil', body),
  deletePlanRiil: (id: number) => remove(`/api/logbook/plan-riil/${id}`),

  createRencanaKerja: (body: Payload) => create('/api/logbook/rencana-kerja', body),
  deleteRencanaKerja: (id: number) => remove(`/api/logbook/rencana-kerja/${id}`),
  setRencanaGrid: (id: number, body: Payload) =>
    apiRequest(`/api/logbook/rencana-kerja/${id}/grid`, patchBody(body)),

  createProspek: (body: Payload) => create('/api/logbook/prospek', body),
  deleteProspek: (id: number) => remove(`/api/logbook/prospek/${id}`),
};
