import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [outputName, setOutputName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Output"
      icon="📤"
      color="danger"
      inputs={[{ id: 'value', label: 'Input' }]}
    >
      <div>
        <label>Name:</label>
        <input
          type="text"
          value={outputName}
          onChange={(e) => setOutputName(e.target.value)}
          placeholder="Enter output name"
        />
      </div>
      <div style={{ marginTop: '12px' }}>
        <label>Type:</label>
        <select value={outputType} onChange={(e) => setOutputType(e.target.value)}>
          <option value="Text">Text</option>
          <option value="File">File</option>
          <option value="Image">Image</option>
        </select>
      </div>
    </BaseNode>
  );
};
