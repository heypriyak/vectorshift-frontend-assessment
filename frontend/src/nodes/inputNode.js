import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [inputName, setInputName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Input"
      icon="📥"
      color="success"
      outputs={[{ id: 'value', label: 'Output' }]}
    >
      <div>
        <label>Name:</label>
        <input
          type="text"
          value={inputName}
          onChange={(e) => setInputName(e.target.value)}
          placeholder="Enter input name"
        />
      </div>
      <div style={{ marginTop: '12px' }}>
        <label>Type:</label>
        <select value={inputType} onChange={(e) => setInputType(e.target.value)}>
          <option value="Text">Text</option>
          <option value="File">File</option>
          <option value="Number">Number</option>
        </select>
      </div>
    </BaseNode>
  );
};
