import {
  MonitoringArea,
  MonitoringBranch,
  MonitoringTarget,
  Role,
} from '../../types/logbook';

export type MonitorStatus = 'all' | 'attention' | 'complete';
export type MonitorRoleFilter = 'ALL' | 'STAFF' | 'BM';

export interface MonitorFilters {
  areaId: number | null;
  branchFilterId: number | null;
  role: MonitorRoleFilter;
  status: MonitorStatus;
  query: string;
}

export const SECTION_LABELS = {
  kekuatan: 'Kekuatan',
  hope: 'My Hope',
  dominant: 'Dominan',
  target: 'Target',
  plan: 'Plan & Riil',
  rencana: 'Rencana Kerja',
  prospek: 'Prospek',
} as const;

export interface CompletenessInfo {
  filled: number;
  total: number;
  percent: number;
  missing: string[];
}

export function completenessFromCounts(counts: MonitoringTarget['counts']): CompletenessInfo {
  const entries: Array<[string, boolean]> = [
    [SECTION_LABELS.kekuatan, counts.kekuatan > 0],
    [SECTION_LABELS.hope, counts.hope > 0],
    [SECTION_LABELS.dominant, counts.dominant > 0],
    [SECTION_LABELS.target, counts.target > 0],
    [SECTION_LABELS.plan, counts.plan > 0],
    [SECTION_LABELS.rencana, counts.rencana > 0],
    [SECTION_LABELS.prospek, counts.prospek > 0],
  ];
  const filled = entries.filter(([, value]) => value).length;
  const total = entries.length;
  return {
    filled,
    total,
    percent: Math.round((filled / total) * 100),
    missing: entries.filter(([, value]) => !value).map(([label]) => label),
  };
}

export function matchesStatus(percent: number, status: MonitorStatus): boolean {
  if (status === 'attention') return percent < 50;
  if (status === 'complete') return percent >= 80;
  return true;
}

export function statusColor(percent: number): string {
  if (percent >= 80) return 'var(--g-color-base-positive)';
  if (percent >= 40) return 'var(--g-color-base-warning)';
  return 'var(--g-color-base-danger)';
}

export function branchIdsForArea(areas: MonitoringArea[], areaId: number | null): Set<number> | null {
  if (areaId === null) return null;
  const area = areas.find((item) => item.id === areaId);
  if (!area) return null;
  return new Set(area.branches.map((branch) => branch.id));
}

export function filterEmployees(
  employees: MonitoringTarget[],
  filters: MonitorFilters,
  areas: MonitoringArea[]
): MonitoringTarget[] {
  const areaBranches = branchIdsForArea(areas, filters.areaId);
  const query = filters.query.trim().toLowerCase();

  return employees.filter((employee) => {
    if (filters.branchFilterId !== null && employee.branch_id !== filters.branchFilterId) {
      return false;
    }
    if (areaBranches && (employee.branch_id === null || !areaBranches.has(employee.branch_id))) {
      return false;
    }
    if (filters.role !== 'ALL' && employee.role !== filters.role) return false;
    if (!matchesStatus(completenessFromCounts(employee.counts).percent, filters.status)) return false;
    if (query) {
      const haystack = `${employee.nama} ${employee.nip}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export function aggregateEmployees(employees: MonitoringTarget[]) {
  const total = employees.length;
  const avg =
    total === 0
      ? 0
      : Math.round(
          employees.reduce(
            (sum, employee) => sum + completenessFromCounts(employee.counts).percent,
            0
          ) / total
        );
  const attention = employees.filter(
    (employee) => completenessFromCounts(employee.counts).percent < 50
  ).length;
  return { total, avg, attention };
}

export function employeesForBranch(
  employees: MonitoringTarget[],
  branchId: number
): MonitoringTarget[] {
  return employees
    .filter((employee) => employee.branch_id === branchId)
    .sort((a, b) => {
      const pa = completenessFromCounts(a.counts).percent;
      const pb = completenessFromCounts(b.counts).percent;
      return pa - pb || a.nama.localeCompare(b.nama);
    });
}

export function staffCount(employees: MonitoringTarget[]): number {
  return employees.filter((employee) => employee.role === 'STAFF').length;
}

export function managerNames(branch: MonitoringBranch): string {
  if (branch.managers.length === 0) return 'Belum ada BM';
  return branch.managers.map((manager) => manager.nama).join(', ');
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export function roleBadgeClass(role: Role): string {
  if (role === 'ADMIN') return 'g-badge-danger';
  if (role === 'RCEO') return 'g-badge-warning';
  return 'g-badge-brand';
}
