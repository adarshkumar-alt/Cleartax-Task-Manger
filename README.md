# ClearTax Task Manager

A modern, responsive Task Manager application built with **React** and **Vite**. This application demonstrates the usage of `React Context`, `useReducer`, and `useRef` for state management and DOM interaction, featuring a premium glassmorphism-inspired UI.


## Features

- **Task Management**: Add new tasks with title and priority (High, Medium, Low).
- **Filtering**: View tasks by status: All, Active, or Completed.
- **Statistics**: Real-time counters for total, active, and completed tasks.
- **Task Actions**: Toggle completion status and delete tasks.
- **Priority Badges**: Visual indicators for task priority.
- **Responsive Design**: Clean, modern interface matching the provided design specs.

## Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Vanilla CSS (Custom properties & CSS variables)
- **Icons**: Lucide React
- **State Management**:
  - `Context API`: Global state sharing.
  - `useReducer`: Complex state logic (add, toggle, delete, filter).
  - `useRef`: Input focusing and value resetting.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Cleartax-Task-Manager
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/
│   ├── TaskInput.jsx    # Input form for adding tasks
│   ├── TaskList.jsx     # List view of tasks
│   ├── TaskManager.jsx  # Main container component
│   └── TaskStats.jsx    # Statistics and filter controls
├── context/
│   └── TaskContext.jsx  # Context Provider
├── reducers/
│   └── taskReducer.js   # Reducer logic
├── App.css              # Component styles
├── index.css            # Global styles and reset
└── App.jsx              # Root component
```

## Implementation Details

The application uses a central `TaskContext` to provide state and dispatch functions to all components. The `taskReducer` handles all state transitions, ensuring predictable state updates. The UI is designed with a focus on aesthetics, using a purple gradient background and card-based layout.
