import { describe, it, expect } from 'vitest';
import {
  getDirectDependencies,
  getTransitiveDependencies,
  getNodeById,
  getFormFields,
} from '../utils/dagTraversal';
import { ActionBlueprintGraph } from '../types/api.types';

// Helper to log Expected/Output/PASS
function checkResult<T>(testName: string, expected: T, output: T): void {
  console.log(`\n[TEST] ${testName}`);
  console.log(`  Expected: ${JSON.stringify(expected)}`);
  console.log(`  Output:   ${JSON.stringify(output)}`);
  const pass = JSON.stringify(expected) === JSON.stringify(output);
  console.log(`  Result:   ${pass ? 'PASS ✓' : 'FAIL ✗'}`);
}

// test graph: A -> B -> D
const mockGraph: ActionBlueprintGraph = {
  $schema: 'test',
  id: 'test',
  tenant_id: '1',
  name: 'Test Graph',
  description: 'Test',
  category: 'Test',
  nodes: [
    {
      id: 'form-a',
      type: 'form',
      position: { x: 0, y: 0 },
      data: {
        id: 'data-a', component_key: 'form-a', component_type: 'form',
        component_id: 'form-def-1', name: 'Form A', prerequisites: [],
        permitted_roles: [], input_mapping: {},
        sla_duration: { number: 0, unit: 'minutes' },
        approval_required: false, approval_roles: [],
      },
    },
    {
      id: 'form-b',
      type: 'form',
      position: { x: 0, y: 0 },
      data: {
        id: 'data-b', component_key: 'form-b', component_type: 'form',
        component_id: 'form-def-1', name: 'Form B', prerequisites: ['form-a'],
        permitted_roles: [], input_mapping: {},
        sla_duration: { number: 0, unit: 'minutes' },
        approval_required: false, approval_roles: [],
      },
    },
    {
      id: 'form-d',
      type: 'form',
      position: { x: 0, y: 0 },
      data: {
        id: 'data-d', component_key: 'form-d', component_type: 'form',
        component_id: 'form-def-1', name: 'Form D', prerequisites: ['form-b'],
        permitted_roles: [], input_mapping: {},
        sla_duration: { number: 0, unit: 'minutes' },
        approval_required: false, approval_roles: [],
      },
    },
  ],
  edges: [],
  forms: [
    {
      id: 'form-def-1', name: 'Test Form', description: 'Test', is_reusable: false,
      field_schema: {
        type: 'object',
        properties: {
          email: { avantos_type: 'short-text', title: 'Email', type: 'string' },
          name: { avantos_type: 'short-text', title: 'Name', type: 'string' },
        },
        required: ['email'],
      },
      ui_schema: { type: 'VerticalLayout', elements: [] },
      dynamic_field_config: {},
    },
  ],
  branches: [],
  triggers: [],
};

describe('dagTraversal', () => {
  it('root node has no direct deps', () => {
    const node = mockGraph.nodes.find((n) => n.id === 'form-a')!;
    const expected: string[] = [];
    const output = getDirectDependencies(node);
    checkResult('root node has no direct deps', expected, output);
    expect(output).toEqual(expected);
  });

  it('returns direct deps for form-d', () => {
    const node = mockGraph.nodes.find((n) => n.id === 'form-d')!;
    const expected = ['form-b'];
    const output = getDirectDependencies(node);
    checkResult('returns direct deps for form-d', expected, output);
    expect(output).toEqual(expected);
  });

  it('returns transitive deps for form-d', () => {
    const expected = ['form-a'];
    const output = getTransitiveDependencies(mockGraph, 'form-d');
    checkResult('returns transitive deps for form-d', expected, output);
    expect(output).toEqual(expected);
  });

  it('getNodeById works', () => {
    const node = getNodeById(mockGraph, 'form-b');
    const expected = 'Form B';
    const output = node?.data.name;
    checkResult('getNodeById works', expected, output);
    expect(output).toBe(expected);
  });

  it('getFormFields returns field names', () => {
    const expected = ['email', 'name'];
    const output = getFormFields(mockGraph, 'form-def-1').sort();
    checkResult('getFormFields returns field names', expected, output);
    expect(output).toEqual(expected);
  });
});
