// Global data filled with random properties
export interface GlobalField {
  id: string;
  label: string;
}

export interface GlobalDataSource {
  name: string;
  fields: GlobalField[];
}

export const GLOBAL_DATA_SOURCES: GlobalDataSource[] = [
  {
    name: 'Action Properties',
    fields: [
      { id: 'action_id', label: 'Action ID' },
      { id: 'action_name', label: 'Action Name' },
      { id: 'created_at', label: 'Created At' },
    ],
  },
  {
    name: 'Client Organization',
    fields: [
      { id: 'org_id', label: 'Organization ID' },
      { id: 'org_name', label: 'Organization Name' },
      { id: 'org_email', label: 'Organization Email' },
    ],
  },
];