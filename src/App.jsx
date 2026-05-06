import React, { useState } from 'react';
import './App.css'; // Assuming basic styling is in App.css

// Component for a single ToDo item
const TodoItem = ({ todo, onRemove }) => {
  return (
    <div className="todo-item">
      <span className="todo-text">{todo.text}</span>
      <button className="remove-btn" onClick={() => onRemove(todo.id)}>
        &times;
      </button>
    </div>
  );
};

// Main ToDo App Component
function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const newTodo = {
      id: Date.now(),
      text: inputValue.trim(),
    };

    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  const handleRemoveTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="todo-container">
      <h1>My ToDo List</h1>

      <form onSubmit={handleAddTodo} className="todo-form">
        <input
          type="text"
          placeholder="Add a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="todo-input"
        />
        <button type="submit" className="add-button">
          Add Task
        </button>
      </form>

      <div className="todo-list">
        {todos.length > 0 ? (
          todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onRemove={handleRemoveTodo} />
          ))
        ) : (
          <p className="empty-message">You have no tasks. Add one above!</p>
        )}
      </div>
    </div>
  );
}

export default App;