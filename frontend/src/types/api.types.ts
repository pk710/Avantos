export interface GraphNode {
  id: string;
  type: string;
  position: {
    x: number;
    y: number;
  };
  data: {
    id: string;
    component_key: string;
    component_type: string;
    component_id: string;
    name: string;
    prerequisites: string[];
    permitted_roles: string[];
    input_mapping: Record<string, unknown>;
    sla_duration: {
      number: number;
      unit: string;
    };
    approval_required: boolean;
    approval_roles: string[];
  };
}

export interface GraphEdge {
  source: string;
  target: string;
}

export interface FieldProperty {
  avantos_type: string;
  title?: string;
  type: string;
  format?: string;
  items?: {
    enum?: string[];
    type?: string;
  };
  enum?: unknown[] | null;
  uniqueItems?: boolean;
}

export interface FormDefinition {
  id: string;
  name: string;
  description: string;
  is_reusable: boolean;
  field_schema: {
    type: string;
    properties: Record<string, FieldProperty>;
    required: string[];
  };
  ui_schema: {
    type: string;
    elements: unknown[];
  };
  dynamic_field_config: Record<string, unknown>;
}

export interface ActionBlueprintGraph {
  $schema: string;
  id: string;
  tenant_id: string;
  name: string;
  description: string;
  category: string;
  nodes: GraphNode[];
  edges: GraphEdge[];
  forms: FormDefinition[];
  branches: unknown[];
  triggers: unknown[];
}

export interface DataSource {
  type: 'direct_dependency' | 'transitive_dependency' | 'global';
  formId?: string;
  formName?: string;
  fieldName: string;
  fieldTitle?: string;
}

export interface PrefillMapping {
  targetField: string;
  source: DataSource;
}
