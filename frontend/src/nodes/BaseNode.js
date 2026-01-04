import { Handle, Position } from 'reactflow';
import './BaseNode.css';

/**
 * BaseNode - A flexible abstraction for creating custom nodes
 * 
 * This component provides a reusable structure for all node types in the pipeline.
 * It handles common functionality like input/output handles, styling, and layout.
 * 
 * @param {Object} props
 * @param {string} props.id - Unique identifier for the node
 * @param {Object} props.data - Node data including configuration
 * @param {string} props.title - Display title for the node
 * @param {Array} props.inputs - Array of input handle configurations [{id, label, type}]
 * @param {Array} props.outputs - Array of output handle configurations [{id, label, type}]
 * @param {React.Component} props.children - Custom content to render inside the node
 * @param {string} props.icon - Optional icon or emoji to display
 * @param {string} props.color - Theme color for the node (primary, secondary, success, warning, etc.)
 * @param {Object} props.style - Additional custom styles
 */
export const BaseNode = ({ 
  id, 
  data, 
  title, 
  inputs = [], 
  outputs = [], 
  children, 
  icon,
  color = 'primary',
  style = {}
}) => {
  const colorClasses = {
    primary: 'node-primary',
    secondary: 'node-secondary',
    success: 'node-success',
    warning: 'node-warning',
    danger: 'node-danger',
    info: 'node-info',
    purple: 'node-purple',
    pink: 'node-pink',
    teal: 'node-teal',
  };

  return (
    <div className={`base-node ${colorClasses[color] || 'node-primary'}`} style={style}>
      {/* Input Handles */}
      {inputs.map((input, index) => (
        <div key={input.id} className="handle-container handle-left" style={{ top: `${((index + 1) * 100) / (inputs.length + 1)}%` }}>
          <Handle
            type="target"
            position={Position.Left}
            id={input.id}
            className="handle"
          />
          {input.label && <span className="handle-label handle-label-left">{input.label}</span>}
        </div>
      ))}

      {/* Node Header */}
      <div className="node-header">
        {icon && <span className="node-icon">{icon}</span>}
        <span className="node-title">{title}</span>
      </div>

      {/* Node Content */}
      <div className="node-content">
        {children}
      </div>

      {/* Output Handles */}
      {outputs.map((output, index) => (
        <div key={output.id} className="handle-container handle-right" style={{ top: `${((index + 1) * 100) / (outputs.length + 1)}%` }}>
          <Handle
            type="source"
            position={Position.Right}
            id={output.id}
            className="handle"
          />
          {output.label && <span className="handle-label handle-label-right">{output.label}</span>}
        </div>
      ))}
    </div>
  );
};

export default BaseNode;
