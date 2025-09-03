export interface Department {
  name: string;
  employees: string[];
}

export interface OrgDataArray {
  departments: Department[];
}

// Also support an object map of department -> employees[]
export type OrgDataMap = Record<string, string[]>;

// A union of the two shapes we support
export type OrgData = OrgDataArray | OrgDataMap;

// Utility to normalize either shape into Department[]
export function normalizeOrgData(data: OrgData): Department[] {
  if (!data) return [];
  // If it's the array shape
  if ((data as OrgDataArray).departments && Array.isArray((data as OrgDataArray).departments)) {
    return (data as OrgDataArray).departments;
  }
  // If it's the map/object shape
  const map = data as OrgDataMap;
  return Object.keys(map).map((name) => ({
    name,
    employees: Array.isArray(map[name]) ? map[name] : []
  }));
}
