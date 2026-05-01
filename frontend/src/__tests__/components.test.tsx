import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FormList } from '../components/FormList';
import { PrefillConfig } from '../components/PrefillConfig';
import { GraphNode, FormDefinition } from '../types/api.types';

// Helper to log Expected/Output/PASS
function checkResult<T>(testName: string, expected: T, output: T): void {
  console.log(`\n[TEST] ${testName}`);
  console.log(`  Expected: ${JSON.stringify(expected)}`);
  console.log(`  Output:   ${JSON.stringify(output)}`);
  const pass = JSON.stringify(expected) === JSON.stringify(output);
  console.log(`  Result:   ${pass ? 'PASS ✓' : 'FAIL ✗'}`);
}

const mockNodes: GraphNode[] = [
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
];

const mockFormDef: FormDefinition = {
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
};

describe('FormList', () => {
  it('renders all forms', () => {
    render(<FormList nodes={mockNodes} selectedNodeId={undefined} onSelectNode={vi.fn()} />);

    const formAExists = screen.getByText('Form A') !== null;
    const formBExists = screen.getByText('Form B') !== null;

    checkResult('renders Form A', true, formAExists);
    checkResult('renders Form B', true, formBExists);

    expect(screen.getByText('Form A')).toBeInTheDocument();
    expect(screen.getByText('Form B')).toBeInTheDocument();
  });

  it('calls onSelectNode on click', () => {
    const onSelect = vi.fn();
    render(<FormList nodes={mockNodes} selectedNodeId={undefined} onSelectNode={onSelect} />);
    fireEvent.click(screen.getByText('Form A'));

    const expected = mockNodes[0];
    const output = onSelect.mock.calls[0][0];
    checkResult('calls onSelectNode with correct node', expected.id, output.id);

    expect(onSelect).toHaveBeenCalledWith(mockNodes[0]);
  });

  it('shows dependency count', () => {
    render(<FormList nodes={mockNodes} selectedNodeId={undefined} onSelectNode={vi.fn()} />);

    const expected = 'Depends on: 1 form(s)';
    const element = screen.getByText(expected);
    const output = element ? expected : 'not found';
    checkResult('shows dependency count', expected, output);

    expect(screen.getByText('Depends on: 1 form(s)')).toBeInTheDocument();
  });
});

describe('PrefillConfig', () => {
  it('renders field titles', () => {
    render(
      <PrefillConfig
        selectedNode={mockNodes[1]}
        formDef={mockFormDef}
        mappings={{}}
        onFieldClick={vi.fn()}
        onClearMapping={vi.fn()}
      />
    );

    const emailExists = screen.getByText('Email') !== null;
    const nameExists = screen.getByText('Name') !== null;

    checkResult('renders Email field', true, emailExists);
    checkResult('renders Name field', true, nameExists);

    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByText('Name')).toBeInTheDocument();
  });

  it('shows mapping when set', () => {
    const mappings = { email: { sourceFormName: 'Form A', sourceField: 'email' } };
    render(
      <PrefillConfig
        selectedNode={mockNodes[1]}
        formDef={mockFormDef}
        mappings={mappings}
        onFieldClick={vi.fn()}
        onClearMapping={vi.fn()}
      />
    );

    const expected = 'Form A.email';
    const element = screen.getByText(expected);
    const output = element ? expected : 'not found';
    checkResult('shows mapping text', expected, output);

    expect(screen.getByText('Form A.email')).toBeInTheDocument();
  });
});
