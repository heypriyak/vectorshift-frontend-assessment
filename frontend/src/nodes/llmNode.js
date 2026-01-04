import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const [modelName, setModelName] = useState(data?.modelName || 'GPT-4');

  return (
    <BaseNode
      id={id}
      data={data}
      title="LLM"
      icon="🤖"
      color="purple"
      inputs={[
        { id: 'system', label: 'System' },
        { id: 'prompt', label: 'Prompt' }
      ]}
      outputs={[{ id: 'response', label: 'Response' }]}
    >
      <div>
        <label>Model:</label>
        <select value={modelName} onChange={(e) => setModelName(e.target.value)}>
          <option value="GPT-4">GPT-4</option>
          <option value="GPT-3.5">GPT-3.5</option>
          <option value="Claude">Claude</option>
          <option value="Llama">Llama</option>
        </select>
      </div>
      <div style={{ marginTop: '12px', fontSize: '12px', color: '#94a3b8' }}>
        This is an LLM node for processing text with AI models.
      </div>
    </BaseNode>
  );
};
