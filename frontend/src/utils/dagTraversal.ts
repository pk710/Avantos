import { ActionBlueprintGraph, GraphNode } from '../types/api.types';

export function getDirectDependencies(node: GraphNode): string[] {
  return node.data.prerequisites || [];
}

// BFS to find all upstream deps 
export function getTransitiveDependencies(
  graph: ActionBlueprintGraph,
  nodeId: string
): string[] {
  const node = graph.nodes.find(n => n.id === nodeId);
  if (!node) return [];

  const directDeps = getDirectDependencies(node);
  const visited = new Set<string>([nodeId]);
  const queue: string[] = [...directDeps];
  const transitiveDeps = new Set<string>();

  while (queue.length > 0) {
    const currentId = queue.shift()!;

    if (visited.has(currentId)) continue;
    visited.add(currentId);

    const currentNode = graph.nodes.find(n => n.id === currentId);
    if (!currentNode) continue;

    const currentDeps = getDirectDependencies(currentNode);

    if (!directDeps.includes(currentId)) {
      transitiveDeps.add(currentId);
    }
    currentDeps.forEach(depId => {
      if (!visited.has(depId)) {
        queue.push(depId);
      }
    });
  }

  return Array.from(transitiveDeps);
}

export function getAllDependencies(
  graph: ActionBlueprintGraph,
  nodeId: string
): { direct: string[]; transitive: string[] } {
  const node = graph.nodes.find(n => n.id === nodeId);
  if (!node) return { direct: [], transitive: [] };

  const direct = getDirectDependencies(node);
  const transitive = getTransitiveDependencies(graph, nodeId);

  return { direct, transitive };
}

export function getFormFields(
  graph: ActionBlueprintGraph,
  componentId: string
): string[] {
  const form = graph.forms.find(f => f.id === componentId);
  if (!form) return [];

  return Object.keys(form.field_schema.properties);
}

export function getNodeById(
  graph: ActionBlueprintGraph,
  nodeId: string
): GraphNode | undefined {
  return graph.nodes.find(n => n.id === nodeId);
}

export function buildNodeToFormMap(graph: ActionBlueprintGraph) {
  const map = new Map<string, { name: string; componentId: string; fields: string[] }>();

  graph.nodes.forEach(node => {
    const formDef = graph.forms.find(f => f.id === node.data.component_id);
    if (formDef) {
      map.set(node.id, {
        name: node.data.name,
        componentId: formDef.id,
        fields: Object.keys(formDef.field_schema.properties),
      });
    }
  });

  return map;
}

export function getFieldInfo(
  graph: ActionBlueprintGraph,
  componentId: string,
  fieldName: string
) {
  const form = graph.forms.find(f => f.id === componentId);
  if (!form) return null;

  const fieldProperty = form.field_schema.properties[fieldName];
  if (!fieldProperty) return null;

  return {
    name: fieldName,
    title: fieldProperty.title || fieldName,
    type: fieldProperty.avantos_type || fieldProperty.type,
  };
}
