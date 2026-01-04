import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const ValidationNode = ({ id, data }) => {
  const [validationType, setValidationType] = useState(data?.validationType || 'email');
  const [customPattern, setCustomPattern] = useState(data?.customPattern || '');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Validation"
      icon="✓"
      color="success"
      inputs={[{ id: 'input', label: 'Input' }]}
      outputs={[
        { id: 'valid', label: 'Valid' },
        { id: 'invalid', label: 'Invalid' }
      ]}
    >
      <div>
        <label>Type:</label>
        <select value={validationType} onChange={(e) => setValidationType(e.target.value)}>
          <option value="email">Email</option>
          <option value="url">URL</option>
          <option value="phone">Phone</option>
          <option value="number">Number</option>
          <option value="custom">Custom Regex</option>
        </select>
      </div>
      {validationType === 'custom' && (
        <div style={{ marginTop: '12px' }}>
          <label>Pattern:</label>
          <input
            type="text"
            value={customPattern}
            onChange={(e) => setCustomPattern(e.target.value)}
            placeholder="^[a-z]+$"
          />
        </div>
      )}
      <div style={{ marginTop: '8px', fontSize: '11px', color: '#94a3b8' }}>
        Validate input data against patterns.
      </div>
    </BaseNode>
  );
};
