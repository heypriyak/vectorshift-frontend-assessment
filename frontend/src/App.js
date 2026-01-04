import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap, addEdge, applyNodeChanges, applyEdgeChanges } from 'reactflow';
import 'reactflow/dist/style.css';

import { InputNode } from './nodes/inputNode';
import { OutputNode } from './nodes/outputNode';
import { LLMNode } from './nodes/llmNode';
import { TextNode } from './nodes/textNode';
import { TransformNode } from './nodes/transformNode';
import { FilterNode } from './nodes/filterNode';
import { APINode } from './nodes/apiNode';
import { DatabaseNode } from './nodes/databaseNode';
import { ValidationNode } from './nodes/validationNode';
import { SubmitButton } from './submit';
import './App.css';

const nodeTypes = {
  customInput: InputNode,
  customOutput: OutputNode,
  llm: LLMNode,
  text: TextNode,
  transform: TransformNode,
  filter: FilterNode,
  api: APINode,
  database: DatabaseNode,
  validation: ValidationNode,
};

function App() {
  const reactFlowWrapper = useRef(null);
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [nodeIDs, setNodeIDs] = useState({});

  const getNodeID = (type) => {
    const newIDs = { ...nodeIDs };
    if (newIDs[type] === undefined) {
      newIDs[type] = 0;
    }
    newIDs[type] += 1;
    setNodeIDs(newIDs);
    return `${type}-${newIDs[type]}`;
  };

  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  const onEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  const onConnect = useCallback(
    (connection) => setEdges((eds) => addEdge(connection, eds)),
    []
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const type = event.dataTransfer.getData('application/reactflow');

      if (typeof type === 'undefined' || !type) {
        return;
      }

      const position = {
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      };

      const newNode = {
        id: getNodeID(type),
        type,
        position,
        data: {},
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [nodeIDs]
  );

  return (
    <div className="app">
      <div className="sidebar">
        <h2>Node Types</h2>
        <div className="node-palette">
          <div
            className="node-item"
            onDragStart={(event) => {
              event.dataTransfer.setData('application/reactflow', 'customInput');
              event.dataTransfer.effectAllowed = 'move';
            }}
            draggable
          >
            Input
          </div>
          <div
            className="node-item"
            onDragStart={(event) => {
              event.dataTransfer.setData('application/reactflow', 'customOutput');
              event.dataTransfer.effectAllowed = 'move';
            }}
            draggable
          >
            Output
          </div>
          <div
            className="node-item"
            onDragStart={(event) => {
              event.dataTransfer.setData('application/reactflow', 'llm');
              event.dataTransfer.effectAllowed = 'move';
            }}
            draggable
          >
            LLM
          </div>
          <div
            className="node-item"
            onDragStart={(event) => {
              event.dataTransfer.setData('application/reactflow', 'text');
              event.dataTransfer.effectAllowed = 'move';
            }}
            draggable
          >
            Text
          </div>
          <div
            className="node-item"
            onDragStart={(event) => {
              event.dataTransfer.setData('application/reactflow', 'transform');
              event.dataTransfer.effectAllowed = 'move';
            }}
            draggable
          >
            Transform
          </div>
          <div
            className="node-item"
            onDragStart={(event) => {
              event.dataTransfer.setData('application/reactflow', 'filter');
              event.dataTransfer.effectAllowed = 'move';
            }}
            draggable
          >
            Filter
          </div>
          <div
            className="node-item"
            onDragStart={(event) => {
              event.dataTransfer.setData('application/reactflow', 'api');
              event.dataTransfer.effectAllowed = 'move';
            }}
            draggable
          >
            API
          </div>
          <div
            className="node-item"
            onDragStart={(event) => {
              event.dataTransfer.setData('application/reactflow', 'database');
              event.dataTransfer.effectAllowed = 'move';
            }}
            draggable
          >
            Database
          </div>
          <div
            className="node-item"
            onDragStart={(event) => {
              event.dataTransfer.setData('application/reactflow', 'validation');
              event.dataTransfer.effectAllowed = 'move';
            }}
            draggable
          >
            Validation
          </div>
        </div>
      </div>
      <div className="main-content" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background color="#334155" gap={16} />
          <Controls />
          <MiniMap 
            nodeColor="#6366f1"
            maskColor="rgba(15, 23, 42, 0.8)"
            style={{ background: '#1e293b' }}
          />
        </ReactFlow>
        <SubmitButton nodes={nodes} edges={edges} />
      </div>
    </div>
  );
}

export default App;
