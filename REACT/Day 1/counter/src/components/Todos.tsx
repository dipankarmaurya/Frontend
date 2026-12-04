import { useState } from "react";
import "./Todos.css";
function Todos() {
  console.log("Todos component rendered");
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Learn TypeScript", completed: false },
    { id: 3, text: "Build a Todo App", completed: false },
  ]);
  const [inputValue, setInputValue] = useState("");
  const totalTodos = todos.length;
  const completedTodos = todos.filter((todo) => todo.completed).length;
  const pendingTodos = totalTodos - completedTodos;
  function addTodo(value: string) {
    const todo = { id: Date.now(), text: value, completed: false };
    setTodos([...todos, todo]);
    setInputValue("");
  }

  function toggleTodoCompletion(id: number) {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    setTodos(updatedTodos);
  }
  return (
    <>
      <h1>Todos</h1>
      <div>
        <p>Total Todos: {totalTodos}</p>
        <p>Completed Todos: {completedTodos}</p>
        <p>Pending Todos: {pendingTodos}</p>
      </div>
      <input
        id="todo"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        type="text"
        placeholder="add todos"
      />
      <button onClick={() => addTodo(inputValue)}>add</button>
      <div className="todo-container">
        {todos.map((todo) => (
          
            <p
              className={todo.completed ? "completed" : "pending"}
              key={todo.id}
            >
            <span>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodoCompletion(todo.id)}
              />
            </span>
              <span>{todo.text}</span>
            </p>
          
        ))}
      </div>
    </>
  );
}

export default Todos;
