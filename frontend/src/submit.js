import { useState } from 'react';
import './submit.css';

export const SubmitButton = ({ nodes, edges }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    
    try {
      const response = await fetch('http://127.0.0.1:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze pipeline');
      }

      const data = await response.json();
      
      // Display the result in a nice alert
      let message = '';
      
      if (data.num_nodes === 0 && data.num_edges === 0) {
        message = '⚠️ Empty Pipeline\n\nYour pipeline has no nodes. Drag some nodes from the sidebar to get started!';
      } else {
        message = `
╔════════════════════════════════╗
║   PIPELINE ANALYSIS RESULTS    ║
╚════════════════════════════════╝

📊 Total Nodes:  ${data.num_nodes}
🔗 Total Edges:  ${data.num_edges}
${data.is_dag ? '✅' : '❌'} Graph Type:  ${data.is_dag ? 'Valid DAG (no cycles)' : 'Has Cycles (invalid DAG)'}

${data.is_dag 
  ? '✨ Great! This pipeline forms a valid Directed Acyclic Graph.\nNo circular dependencies detected.' 
  : '⚠️  Warning: This pipeline contains cycles.\nPlease remove circular connections.'}
        `.trim();
      }

      alert(message);
    } catch (error) {
      alert(`Error: ${error.message}\n\nMake sure the backend server is running on http://127.0.0.1:8000`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button 
      className="submit-button" 
      onClick={handleSubmit}
      disabled={isLoading}
    >
      {isLoading ? (
        <>
          <span className="spinner"></span>
          Analyzing...
        </>
      ) : (
        <>
          <span className="submit-icon">🚀</span>
          Submit Pipeline
        </>
      )}
    </button>
  );
};
