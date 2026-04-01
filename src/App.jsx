import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // add task
  const addTodo = () => {
    if (task.trim() === "") return;
    setTodos([...todos, task]);
    setTask("");
  };

  // delete task
  const deleteTodo = (index) => {
    const newTodos = todos.filter((_,i) => i !== index);
    setTodos(newTodos);
  };

  return (
     <div >
      <h1>Todo List</h1>

      {/* input */}
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={addTodo}>Add</button>

      {/* list */}
      <ul>
        {todos.map((t, index) => (
          <li key={index}>
            {t}
            <button onClick={() => deleteTodo(index)}>delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;