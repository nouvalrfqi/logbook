import { describe, expect, it } from 'vitest';
import { MonitoringArea, MonitoringTarget } from '../../types/logbook';
import {
  aggregateEmployees,
  completenessFromCounts,
  employeesForBranch,
  filterEmployees,
  initials,
  managerNames,
  statusColor,
  type MonitorFilters,
} from './monitoringUtils';

const counts = (filled: number): MonitoringTarget['counts'] => ({
  kekuatan: filled > 0 ? 1 : 0,
  hope: filled > 1 ? 1 : 0,
  dominant: filled > 2 ? 1 : 0,
  target: filled > 3 ? 1 : 0,
  plan: filled > 4 ? 1 : 0,
  rencana: filled > 5 ? 1 : 0,
  prospek: filled > 6 ? 1 : 0,
});

const target = (patch: Partial<MonitoringTarget> & { id: number }): MonitoringTarget => ({
  id: patch.id,
  nama: patch.nama || `Pegawai ${patch.id}`,
  nip: patch.nip || `NIP${patch.id}`,
  jabatan: 'Staff',
  role: patch.role || 'STAFF',
  active: true,
  branch_id: patch.branch_id ?? 1,
  branch_name: patch.branch_name || 'KC A',
  area_name: patch.area_name || 'Area A',
  counts: patch.counts || counts(7),
});

const areas: MonitoringArea[] = [
  {
    id: 1,
    name: 'Area A',
    branches: [
      { id: 1, area_id: 1, area_name: 'Area A', name: 'KC A', code: 'A', managers: [{ id: 9, nama: 'BM A', nip: '9' }] },
      { id: 2, area_id: 1, area_name: 'Area A', name: 'KCP A', code: 'A2', managers: [] },
    ],
  },
  {
    id: 2,
    name: 'Area B',
    branches: [
      { id: 3, area_id: 2, area_name: 'Area B', name: 'KC B', code: 'B', managers: [] },
    ],
  },
];

const baseFilters: MonitorFilters = {
  areaId: null,
  branchFilterId: null,
  role: 'ALL',
  status: 'all',
  query: '',
};

describe('completenessFromCounts', () => {
  it('menghitung section terisi dan yang kosong', () => {
    expect(completenessFromCounts(counts(0))).toMatchObject({ filled: 0, percent: 0 });
    expect(completenessFromCounts(counts(0)).missing).toHaveLength(7);
    expect(completenessFromCounts(counts(7))).toMatchObject({ filled: 7, percent: 100, missing: [] });
    expect(completenessFromCounts(counts(3))).toMatchObject({ filled: 3, percent: 43 });
  });
});

describe('filterEmployees', () => {
  const employees = [
    target({ id: 1, nama: 'Staff Satu', branch_id: 1, counts: counts(7) }),
    target({ id: 2, nama: 'BM Satu', role: 'BM', branch_id: 1, counts: counts(1) }),
    target({ id: 3, nama: 'Staff Dua', branch_id: 3, area_name: 'Area B', counts: counts(7) }),
  ];

  it('memfilter berdasarkan role', () => {
    const result = filterEmployees(employees, { ...baseFilters, role: 'STAFF' }, areas);
    expect(result.map((item) => item.id)).toEqual([1, 3]);
  });

  it('memfilter berdasarkan area dan cabang', () => {
    expect(filterEmployees(employees, { ...baseFilters, areaId: 2 }, areas).map((item) => item.id)).toEqual([3]);
    expect(
      filterEmployees(employees, { ...baseFilters, branchFilterId: 1 }, areas).map((item) => item.id)
    ).toEqual([1, 2]);
  });

  it('memfilter status perlu perhatian dan pencarian', () => {
    expect(
      filterEmployees(employees, { ...baseFilters, status: 'attention' }, areas).map((item) => item.id)
    ).toEqual([2]);
    expect(
      filterEmployees(employees, { ...baseFilters, query: 'dua' }, areas).map((item) => item.id)
    ).toEqual([3]);
  });
});

describe('aggregateEmployees', () => {
  it('menghitung total, rata-rata, dan perhatian', () => {
    const result = aggregateEmployees([
      target({ id: 1, counts: counts(7) }),
      target({ id: 2, counts: counts(1) }),
    ]);
    expect(result.total).toBe(2);
    expect(result.avg).toBe(57);
    expect(result.attention).toBe(1);
  });
});

describe('employeesForBranch', () => {
  it('memfilter cabang dan mengurutkan kelengkapan terendah dulu', () => {
    const result = employeesForBranch(
      [
        target({ id: 1, branch_id: 1, counts: counts(7) }),
        target({ id: 2, branch_id: 1, counts: counts(1) }),
        target({ id: 3, branch_id: 2, counts: counts(3) }),
      ],
      1
    );
    expect(result.map((item) => item.id)).toEqual([2, 1]);
  });
});

describe('helpers', () => {
  it('managerNames dan initials', () => {
    expect(managerNames(areas[0].branches[0])).toBe('BM A');
    expect(managerNames(areas[0].branches[1])).toBe('Belum ada BM');
    expect(initials('E2E Staff A')).toBe('ES');
  });

  it('statusColor: merah <50, oranye 50-79, hijau >=80', () => {
    expect(statusColor(30)).toBe('var(--g-color-base-danger)');
    expect(statusColor(50)).toBe('var(--g-color-base-warning)');
    expect(statusColor(79)).toBe('var(--g-color-base-warning)');
    expect(statusColor(80)).toBe('var(--g-color-base-positive)');
  });
});
