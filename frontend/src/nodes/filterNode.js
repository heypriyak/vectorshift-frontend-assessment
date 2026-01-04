import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'contains');
  const [value, setValue] = useState(data?.value || '');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Filter"
      icon="🔍"
      color="teal"
      inputs={[{ id: 'input', label: 'Input' }]}
      outputs={[
        { id: 'match', label: 'Match' },
        { id: 'no-match', label: 'No Match' }
      ]}
    >
      <div>
        <label>Condition:</label>
        <select value={condition} onChange={(e) => setCondition(e.target.value)}>
          <option value="contains">Contains</option>
          <option value="equals">Equals</option>
          <option value="startsWith">Starts With</option>
          <option value="endsWith">Ends With</option>
          <option value="regex">Regex Match</option>
        </select>
      </div>
      <div style={{ marginTop: '12px' }}>
        <label>Value:</label>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Filter value"
        />
      </div>
    </BaseNode>
  );
};
