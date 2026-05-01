import { ActionBlueprintGraph } from '../types/api.types';
import { getNodeById, getFormFields, getFieldInfo } from '../utils/dagTraversal';
import { GLOBAL_DATA_SOURCES } from '../config/globalData';

interface DataSourceModalProps {
  graph: ActionBlueprintGraph;
  fieldName: string;
  directDeps: string[];
  transitiveDeps: string[];
  onSelect: (sourceFormName: string, sourceField: string) => void;
  onClose: () => void;
}

export function DataSourceModal({
  graph,
  fieldName,
  directDeps,
  transitiveDeps,
  onSelect,
  onClose,
}: DataSourceModalProps) {

  const renderDependencyGroup = (title: string, deps: string[]) => {
    if (deps.length === 0) return null;

    return (
      <div className="data-group">
        <h4 className="group-title">{title}</h4>
        {deps.map((nodeId) => {
          const node = getNodeById(graph, nodeId);
          if (!node) return null;
          const nodeFields = getFormFields(graph, node.data.component_id);

          return (
            <div key={nodeId} className="source-form">
              <div className="source-form-name">{node.data.name}</div>
              {nodeFields.map((field) => {
                const info = getFieldInfo(graph, node.data.component_id, field);
                return (
                  <div
                    key={field}
                    className="field-option"
                    onClick={() => onSelect(node.data.name, field)}
                  >
                    {info?.title || field}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Select data source for "{fieldName}"</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          {renderDependencyGroup('Direct Dependencies', directDeps)}
          {renderDependencyGroup('Transitive Dependencies', transitiveDeps)}

          <div className="data-group">
            <h4 className="group-title">Global Data</h4>
            {GLOBAL_DATA_SOURCES.map((source) => (
              <div key={source.name} className="source-form">
                <div className="source-form-name">{source.name}</div>
                {source.fields.map((field) => (
                  <div
                    key={field.id}
                    className="field-option"
                    onClick={() => onSelect(source.name, field.id)}
                  >
                    {field.label}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
