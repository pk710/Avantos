import { FormDefinition, GraphNode } from '../types/api.types';

export interface FieldMapping {
  sourceFormName: string;
  sourceField: string;
}

interface PrefillConfigProps {
  selectedNode: GraphNode;
  formDef: FormDefinition;
  mappings: Record<string, FieldMapping>;
  onFieldClick: (fieldName: string) => void;
  onClearMapping: (fieldName: string) => void;
}

export function PrefillConfig({
  selectedNode,
  formDef,
  mappings,
  onFieldClick,
  onClearMapping,
}: PrefillConfigProps) {
  const fields = Object.keys(formDef.field_schema.properties);

  return (
    <div className="prefill-config">
      <div className="prefill-header">
        <h2>Prefill Configuration</h2>
        <p>
          Configure prefill for <strong>{selectedNode.data.name}</strong>
        </p>
      </div>

      <div className="prefill-fields">
        {fields.map((fieldName) => {
          const mapping = mappings[fieldName];
          const fieldProperty = formDef.field_schema.properties[fieldName];
          const fieldTitle = fieldProperty?.title || fieldName;

          return (
            <div
              key={fieldName}
              className={`prefill-field ${mapping ? 'mapped' : ''}`}
              onClick={() => !mapping && onFieldClick(fieldName)}
            >
              <div className="field-info">
                <span className="field-icon">{mapping ? '✓' : '○'}</span>
                <div className="field-details">
                  <span className="field-name">{fieldTitle}</span>
                  {mapping && (
                    <span className="field-mapping">
                      {mapping.sourceFormName}.{mapping.sourceField}
                    </span>
                  )}
                </div>
              </div>
              {mapping && (
                <button
                  className="clear-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onClearMapping(fieldName);
                  }}
                >
                  ×
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
