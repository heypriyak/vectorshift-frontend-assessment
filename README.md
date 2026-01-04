# VectorShift Frontend Technical Assessment

**Assessment Context:** This project was built as part of the VectorShift Frontend Technical Assessment. It demonstrates node abstraction, dynamic UI behavior, and frontend–backend integration.

A comprehensive pipeline builder application with drag-and-drop node interface, built with React and FastAPI.

## 🚀 Features

### Part 1: Node Abstraction ✅

- **Flexible BaseNode Component**: A reusable abstraction that makes creating new nodes simple and maintainable
- **9 Node Types**: Input, Output, LLM, Text, Transform, Filter, API, Database, and Validation nodes
- **Easy Extensibility**: New nodes can be created with minimal code using the BaseNode abstraction

### Part 2: Styling ✅

- **Modern Dark Theme**: Sleek gradient-based design with smooth animations
- **Responsive Layout**: Sidebar with draggable nodes and main canvas area
- **Beautiful Components**: Styled nodes with color coding, icons, and hover effects
- **Professional UI**: ReactFlow integration with custom controls and minimap

### Part 3: Text Node Logic ✅

- **Dynamic Resizing**: Text node automatically adjusts width and height based on content
- **Variable Detection**: Automatically detects `{{variableName}}` patterns in text
- **Dynamic Handles**: Creates input handles for each detected variable
- **Real-time Updates**: Handles update as you type

### Part 4: Backend Integration ✅

- **FastAPI Backend**: Robust Python backend with CORS support
- **Pipeline Analysis**: Calculates number of nodes and edges
- **DAG Detection**: Implements cycle detection algorithm to verify if pipeline is a valid DAG
- **User-Friendly Alerts**: Beautiful alert displays showing analysis results

## 🎬 Quick Demo

1. Drag **Input → LLM → Output** from the sidebar onto the canvas
2. Connect the nodes and click **"Submit Pipeline"**
3. View the results: node count, edge count, and DAG validation status

## 📁 Project Structure

```
Vectorshift/
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── nodes/
│   │   │   ├── BaseNode.js          # Node abstraction component
│   │   │   ├── BaseNode.css         # Shared node styles
│   │   │   ├── inputNode.js         # Input node
│   │   │   ├── outputNode.js        # Output node
│   │   │   ├── llmNode.js           # LLM node
│   │   │   ├── textNode.js          # Text node with variable support
│   │   │   ├── transformNode.js     # Transform operations node
│   │   │   ├── filterNode.js        # Filter/condition node
│   │   │   ├── apiNode.js           # API call node
│   │   │   ├── databaseNode.js      # Database operations node
│   │   │   └── validationNode.js    # Validation node
│   │   ├── App.js                   # Main application
│   │   ├── App.css                  # App styles
│   │   ├── submit.js                # Submit button component
│   │   ├── submit.css               # Submit button styles
│   │   ├── index.js                 # Entry point
│   │   └── index.css                # Global styles
│   └── package.json
└── backend/
    ├── main.py                      # FastAPI application
    └── requirements.txt             # Python dependencies
```

## 🛠️ Installation & Setup

### Frontend Setup

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm i
```

3. Start the development server:

```bash
npm start
```

The application will open at `http://localhost:3000`

### Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Create a virtual environment (optional but recommended):

```bash
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Start the server:

```bash
uvicorn main:app --reload
```

The API will be available at `http://127.0.0.1:8000`

## 🎯 Usage

1. **Create Nodes**: Drag node types from the sidebar onto the canvas
2. **Connect Nodes**: Click and drag from output handles (right) to input handles (left)
3. **Configure Nodes**: Click on nodes to select them and modify their properties
4. **Text Variables**: In Text nodes, type `{{variableName}}` to create dynamic inputs
5. **Submit Pipeline**: Click the "Submit Pipeline" button to analyze your pipeline

## 🏗️ Node Abstraction Architecture

The `BaseNode` component provides a powerful abstraction with these features:

- **Configurable Handles**: Define inputs and outputs with labels
- **Theming**: 9 color themes (primary, secondary, success, warning, danger, info, purple, pink, teal)
- **Icons**: Emoji or icon support in headers
- **Custom Content**: Render any React component as node content
- **Automatic Styling**: Consistent styling across all nodes

### Creating a New Node

```javascript
import { BaseNode } from "./BaseNode";

export const MyCustomNode = ({ id, data }) => {
  const [value, setValue] = useState("");

  return (
    <BaseNode
      id={id}
      data={data}
      title="Custom Node"
      icon="⚡"
      color="purple"
      inputs={[{ id: "in", label: "Input" }]}
      outputs={[{ id: "out", label: "Output" }]}
    >
      <input value={value} onChange={(e) => setValue(e.target.value)} />
    </BaseNode>
  );
};
```

## 🔍 DAG Detection Algorithm

The backend implements a depth-first search (DFS) algorithm to detect cycles:

1. Build an adjacency list from edges
2. Track visited nodes and nodes in the current recursion stack
3. For each unvisited node, perform DFS
4. If we encounter a node already in the recursion stack, a cycle exists
5. Return `is_dag: false` if any cycle is found, otherwise `is_dag: true`

## 🎨 Design Choices

- **Dark Theme**: Modern, professional appearance that reduces eye strain
- **Gradient Backgrounds**: Add depth and visual interest
- **Color Coding**: Different node types use distinct colors for quick identification
- **Smooth Animations**: Enhance user experience with subtle transitions
- **Responsive Handles**: Dynamic sizing on hover for better visibility

## 🧪 Testing the Application

1. Create a simple linear pipeline: Input → LLM → Output

   - Should return `is_dag: true`

2. Create a pipeline with a cycle: Node A → Node B → Node C → Node A

   - Should return `is_dag: false`

3. Test Text node variables:
   - Type: "Hello {{name}}, welcome to {{place}}!"
   - Should create two input handles: "name" and "place"

## 📝 Notes

- All node configurations are managed through React state
- The pipeline is rendered using ReactFlow library
- Backend uses FastAPI with automatic API documentation at `/docs`
- CORS is configured to allow frontend-backend communication

## 🚀 Future Enhancements

- Persistent storage of pipelines
- Real-time collaboration
- Node execution engine
- Export/import pipeline configurations
- Undo/redo functionality
- Node grouping and collapsing

## 📧 Contact

For questions, reach out to recruiting@vectorshift.ai

---

Built with ❤️ for VectorShift Technical Assessment
