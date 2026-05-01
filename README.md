# Form Prefill Configuration

React app for configuring prefill mappings between forms in a DAG workflow.

# Setup

```bash
# install deps
npm install

# start the mock server first (separate terminal)
cd ../frontendchallengeserver
npm start

# run the app
cd frontend
npm run dev
```

Open http://localhost:5173

# Tests

```bash
cd frontend
npm test           
```

# Test Cases

1) Test to find root node has no dependencies
2) Test to find direct dependencies
3) Test to find transitive dependencies
4) Test to get node by ID
5) Test to get form fields
6) Test to render all forms
7) Test to select form on click
8) Test to show dependency count
9) Test to render field titles
10) Test to show field mapping

# DAG Traversal

The app uses BFS to traverse the form dependency graph and find all upstream dependencies. Direct dependencies are the immediate prerequisites of a form, while transitive dependencies are found by traversing further up the graph.

# Extending Data Sources

To add new global data sources, edit `src/config/globalData.ts` and add entries to the `GLOBAL_DATA_SOURCES` array with a name and fields array. Any properties or forms can be easily added as I have created separate react components to accommodate all types.

# Stack

React 19 + TypeScript
Vite
Vitest
