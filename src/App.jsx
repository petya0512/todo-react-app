import { useState, useEffect } from 'react'
import './App.css'

function App() {
  
  const [todos, setTodos] = useState([]);
  const [userId, setUserId] = useState('all');
  const [sortOrder, setSortOrder] = useState('asc');

  useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/todos')
          .then(response => response.json())
          .then(data => setTodos(data));
        }, []);

  const filteredTodos = userId === 'all' ? todos : todos.filter(todo => todo.userId === Number(userId));

  const uncompTodos = filteredTodos.filter(todo => !todo.completed);
  const compTodos = filteredTodos.filter(todo => todo.completed);

  const sortedUncompTodos = [...uncompTodos].sort((a, b) => {
    if (sortOrder === 'asc') {
      return a.title.localeCompare(b.title);
    } else {
      return b.title.localeCompare(a.title);
    }
  });

  const handleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: true } : todo
    ));
  }

  const handleUncomplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: false } : todo
    ));
  }

  return (
    <div className = 'Whole'>

      <h1>ToDo App</h1>
      <div className = 'Filters'>
        <label>
          Choose the user's ID:{' '}
          <select
            value = {userId}
            onChange = {e => setUserId(e.target.value)}
          >
          
            <option value = 'all'>All Users</option>
            <option value = {1}>1</option>
            <option value = {2}>2</option>
            <option value = {3}>3</option>
            <option value = {4}>4</option>
            <option value = {5}>5</option>
            <option value = {6}>6</option>
            <option value = {7}>7</option>
            <option value = {8}>8</option>
            <option value = {9}>9</option>
            <option value = {10}>10</option>
          </select>
        </label>

        <label>
          Sort by title:{' '}
          <select
            value = {sortOrder}
            onChange = {e => setSortOrder(e.target.value)}
          >
            <option value = 'asc'>Ascending</option>
            <option value = 'desc'>Descending</option>
          </select>
        </label>

        <div className = 'Columns'>

          <div className = 'Column'>
          <h2>Not Completed</h2>
          {sortedUncompTodos.map(todo => (
            <div key = {todo.id} className = 'Todo-Card'>
              <h4>{todo.id}. {todo.title}</h4>
              <p>Not Completed</p>
              <button onClick={() => handleComplete(todo.id)}
                style={{marginTop: '10px'}}>Complete
              </button>
            </div>
          ))}
        </div>

        <div className = 'Column'>
          <h2>Completed</h2>
          {compTodos.map(todo => (
            <div key = {todo.id} className = 'Todo-Card'>
              <h4>{todo.id}. {todo.title}</h4>
              <p>Completed</p>
              <button onClick={() => handleUncomplete(todo.id)}
                style={{marginTop: '10px'}}>Uncomplete
              </button>
            </div>
          ))}
        </div>

      </div>
      </div>
    </div>
  )
}

export default App