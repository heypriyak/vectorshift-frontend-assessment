import { useState, useEffect, useRef } from 'react';
import { BaseNode } from './BaseNode';
import { Position } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '');
  const [dynamicHandles, setDynamicHandles] = useState([]);
  const textareaRef = useRef(null);

  // Extract variables from text (e.g., {{variable}})
  useEffect(() => {
    const variableRegex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [...text.matchAll(variableRegex)];
    const uniqueVars = [...new Set(matches.map(match => match[1]))];
    
    const handles = uniqueVars.map(varName => ({
      id: `var-${varName}`,
      label: varName
    }));
    
    setDynamicHandles(handles);
  }, [text]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [text]);

  // Calculate node width based on content
  const minWidth = 200;
  const maxWidth = 500;
  const estimatedWidth = Math.max(minWidth, Math.min(maxWidth, text.length * 2 + 100));

  return (
    <BaseNode
      id={id}
      data={data}
      title="Text"
      icon="📝"
      color="info"
      inputs={dynamicHandles}
      outputs={[{ id: 'output', label: 'Output' }]}
      style={{ width: `${estimatedWidth}px` }}
    >
      <div>
        <label>Text Content:</label>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text... Use {{variableName}} for dynamic inputs"
          style={{
            minHeight: '60px',
            width: '100%',
            resize: 'none',
            overflow: 'hidden'
          }}
        />
      </div>
      {dynamicHandles.length > 0 && (
        <div style={{ marginTop: '8px', fontSize: '11px', color: '#94a3b8' }}>
          Variables detected: {dynamicHandles.map(h => h.label).join(', ')}
        </div>
      )}
    </BaseNode>
  );
};
