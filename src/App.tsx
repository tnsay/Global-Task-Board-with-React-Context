//import { useState } from 'react'
import { ThemeProvider } from './context/ThemeProvider';
import { TaskProvider } from './context/TaskProvider';
import { ThemeToggle } from './components/ThemeToggle';
// import { AddTaskForm } from './components/AddTaskForm';
// import { TaskList } from './components/TaskList';
import { TaskSummary } from './components/TaskSummary';

function App() {
  // const [count, setCount] = useState(0)

  return (
    <ThemeProvider>
      <TaskProvider>
        {/* Layout wrapper - Add a class here to apply the theme */}
        <div className="app-container">
          <h1>Global Task Board</h1>
          
          <ThemeToggle />
          <TaskSummary />
          {/* <AddTaskForm />
          <TaskList /> */}
          
        </div>
      </TaskProvider>
    </ThemeProvider>
    // <div className="App">
    //   <header className="App-header">
    //     <button onClick={() => setCount((count) => count + 1)}>
    //       count is: {count}
    //     </button>
    //   </header>
    // </div>
  )
}

export default App
