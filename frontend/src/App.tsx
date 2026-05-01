import { useEffect, useState } from 'react';
import './App.css';
import { ActionBlueprintGraph, GraphNode } from './types/api.types';
import { fetchActionBlueprintGraph } from './services/api.service';
import { getAllDependencies } from './utils/dagTraversal';
import { FormList } from './components/FormList';
import { PrefillConfig, FieldMapping } from './components/PrefillConfig';
import { DataSourceModal } from './components/DataSourceModal';

function App() {
  const [graph, setGraph] = useState<ActionBlueprintGraph | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mappings, setMappings] = useState<Record<string, Record<string, FieldMapping>>>({});

  useEffect(() => {
    fetchActionBlueprintGraph()
      .then((data) => {
        setGraph(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleFieldClick = (fieldName: string) => {
    setSelectedField(fieldName);
    setIsModalOpen(true);
  };

  const handleSelectMapping = (sourceFormName: string, sourceField: string) => {
    if (!selectedNode || !selectedField) return;

    setMappings((prev) => ({
      ...prev,
      [selectedNode.id]: {
        ...prev[selectedNode.id],
        [selectedField]: { sourceFormName, sourceField },
      },
    }));
    setIsModalOpen(false);
    setSelectedField(null);
  };

  const handleClearMapping = (fieldName: string) => {
    if (!selectedNode) return;

    setMappings((prev) => {
      const updated = { ...prev[selectedNode.id] };
      delete updated[fieldName];
      return { ...prev, [selectedNode.id]: updated };
    });
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedField(null);
  };

  if (loading) return <div className="loading">Loading forms...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!graph) return <div className="error">No data available</div>;

  const currentMappings = selectedNode ? mappings[selectedNode.id] || {} : {};
  const formDef = selectedNode
    ? graph.forms.find((f) => f.id === selectedNode.data.component_id)
    : null;

  const deps = selectedNode
    ? getAllDependencies(graph, selectedNode.id)
    : { direct: [], transitive: [] };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Form Prefill Configuration</h1>
      </header>

      <div className="app-content">
        <div className="left-panel">
          <FormList
            nodes={graph.nodes}
            selectedNodeId={selectedNode?.id}
            onSelectNode={setSelectedNode}
          />
        </div>

        <div className="right-panel">
          {selectedNode && formDef ? (
            <PrefillConfig
              selectedNode={selectedNode}
              formDef={formDef}
              mappings={currentMappings}
              onFieldClick={handleFieldClick}
              onClearMapping={handleClearMapping}
            />
          ) : (
            <div className="no-selection">
              <p>Select a form to configure prefill mappings</p>
            </div>
          )}
        </div>
      </div>

      {isModalOpen && selectedNode && selectedField && (
        <DataSourceModal
          graph={graph}
          fieldName={selectedField}
          directDeps={deps.direct}
          transitiveDeps={deps.transitive}
          onSelect={handleSelectMapping}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default App;
