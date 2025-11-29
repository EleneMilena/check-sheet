import './App.css';
import { useState } from 'react';

function App() {
  const [inputValue, setInputValue] = useState('');
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const addTodo = () => {
    if (inputValue.trim() !== '') {
      const newTodo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false
      };
      setTodos([...todos, newTodo]);
      setInputValue('');
    }
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const startEditing = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id) => {
    if (editText.trim() !== '') {
      setTodos(todos.map(todo =>
        todo.id === id ? { ...todo, text: editText.trim() } : todo
      ));
      setEditingId(null);
      setEditText('');
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Список дел</h1>
        
        <div className="add-todo">
          <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Дело..."
            className="todo-input"
          />
          <button onClick={addTodo} className="add-button">
            Добавить
          </button>
        </div>

        <div className="todos-list">
          {todos.length === 0 ? (
            <p className="empty-message">Список дел пуст</p>
          ) : (
            todos.map(todo => (
              <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                {}
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="checkbox"
                />                
                {}
                {editingId === todo.id ? (
                  <div className="edit-mode">
                    <input
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="edit-input"
                      autoFocus
                    />
                    <button onClick={() => saveEdit(todo.id)} className="save-button">
                      Сохранить
                    </button>
                    <button onClick={cancelEdit} className="cancel-button">
                      Отмена
                    </button>
                  </div>
                ) : (
                  <div className="view-mode">
                    <span 
                      className={`todo-text ${todo.completed ? 'completed-text' : ''}`}
                      onDoubleClick={() => startEditing(todo)}
                    >
                      {todo.text}
                    </span>
                    <div className="todo-actions">
                      <button 
                        onClick={() => startEditing(todo)} 
                        className="edit-button"
                        title="Редактировать"
                      >
                        Редактировать
                      </button>
                      <button 
                        onClick={() => deleteTodo(todo.id)} 
                        className="delete-button"
                        title="Удалить"
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>        
      </div>
    </div>
  );
}

export default App;