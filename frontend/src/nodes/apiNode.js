import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const APINode = ({ id, data }) => {
  const [method, setMethod] = useState(data?.method || 'GET');
  const [url, setUrl] = useState(data?.url || '');

  return (
    <BaseNode
      id={id}
      data={data}
      title="API"
      icon="🌐"
      color="pink"
      inputs={[
        { id: 'url', label: 'URL' },
        { id: 'body', label: 'Body' }
      ]}
      outputs={[
        { id: 'response', label: 'Response' },
        { id: 'error', label: 'Error' }
      ]}
    >
      <div>
        <label>Method:</label>
        <select value={method} onChange={(e) => setMethod(e.target.value)}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
          <option value="PATCH">PATCH</option>
        </select>
      </div>
      <div style={{ marginTop: '12px' }}>
        <label>URL:</label>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://api.example.com"
        />
      </div>
    </BaseNode>
  );
};
