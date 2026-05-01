import { ActionBlueprintGraph } from '../types/api.types';

const API_BASE_URL = 'http://localhost:3000';
const API_PATH = '/api/v1/test/actions/blueprints/test/graph';

export async function fetchActionBlueprintGraph(): Promise<ActionBlueprintGraph> {
  const response = await fetch(`${API_BASE_URL}${API_PATH}`);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
}

export function getFormDefinition(
  graph: ActionBlueprintGraph,
  componentId: string
) {
  return graph.forms.find(form => form.id === componentId);
}

export function getNodeById(graph: ActionBlueprintGraph, nodeId: string) {
  return graph.nodes.find(node => node.id === nodeId);
}
