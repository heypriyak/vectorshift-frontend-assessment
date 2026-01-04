import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const TransformNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'uppercase');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Transform"
      icon="🔄"
      color="warning"
      inputs={[{ id: 'input', label: 'Input' }]}
      outputs={[{ id: 'output', label: 'Output' }]}
    >
      <div>
        <label>Operation:</label>
        <select value={operation} onChange={(e) => setOperation(e.target.value)}>
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="trim">Trim</option>
          <option value="reverse">Reverse</option>
          <option value="capitalize">Capitalize</option>
        </select>
      </div>
      <div style={{ marginTop: '8px', fontSize: '11px', color: '#94a3b8' }}>
        Transform text data using various operations.
      </div>
    </BaseNode>
  );
};
