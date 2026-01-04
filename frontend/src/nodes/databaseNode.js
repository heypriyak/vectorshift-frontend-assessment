import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const DatabaseNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'query');
  const [query, setQuery] = useState(data?.query || '');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Database"
      icon="💾"
      color="secondary"
      inputs={[
        { id: 'query', label: 'Query' },
        { id: 'params', label: 'Params' }
      ]}
      outputs={[
        { id: 'result', label: 'Result' },
        { id: 'error', label: 'Error' }
      ]}
    >
      <div>
        <label>Operation:</label>
        <select value={operation} onChange={(e) => setOperation(e.target.value)}>
          <option value="query">Query</option>
          <option value="insert">Insert</option>
          <option value="update">Update</option>
          <option value="delete">Delete</option>
        </select>
      </div>
      <div style={{ marginTop: '12px' }}>
        <label>Query:</label>
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="SELECT * FROM users WHERE..."
          style={{ minHeight: '60px' }}
        />
      </div>
    </BaseNode>
  );
};
