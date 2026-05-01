import { GraphNode } from '../types/api.types';

interface FormListProps {
  nodes: GraphNode[];
  selectedNodeId: string | undefined;
  onSelectNode: (node: GraphNode) => void;
}

export function FormList({ nodes, selectedNodeId, onSelectNode }: FormListProps) {
  return (
    <div className="form-list">
      <h2>Forms</h2>
      <div className="form-list-items">
        {nodes.map((node) => (
          <div
            key={node.id}
            className={`form-item ${selectedNodeId === node.id ? 'selected' : ''}`}
            onClick={() => onSelectNode(node)}
          >
            <div className="form-name">{node.data.name}</div>
            {node.data.prerequisites.length > 0 && (
              <div className="form-deps">
                Depends on: {node.data.prerequisites.length} form(s)
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
