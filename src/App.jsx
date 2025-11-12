import { useReducer, useState } from 'react'
import './App.css'

// Todo type: { id: string, text: string, completed: boolean, isEditing?: boolean, draft?: string }
function todosReducer(state, action) {
  switch (action.type) {
    case 'ADD_TODO': {
      const text = action.payload.trim()
      if (!text) return state
      const newTodo = {
        id: `${Date.now()}-${Math.random()}`,
        text,
        completed: false,
        isEditing: false,
        draft: ''
      }
      return { ...state, todos: [newTodo, ...state.todos] }
    }
    case 'TOGGLE_TODO': {
      const { id } = action
      return {
        ...state,
        todos: state.todos.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
      }
    }
    case 'DELETE_TODO': {
      const { id } = action
      return { ...state, todos: state.todos.filter(t => t.id !== id) }
    }
    case 'START_EDIT': {
      const { id } = action
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === id ? { ...t, isEditing: true, draft: t.text } : { ...t, isEditing: false }
        )
      }
    }
    case 'UPDATE_DRAFT': {
      const { id, value } = action
      return {
        ...state,
        todos: state.todos.map(t => (t.id === id ? { ...t, draft: value } : t))
      }
    }
    case 'SAVE_EDIT': {
      const { id } = action
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === id
            ? {
                ...t,
                text: t.draft.trim() ? t.draft.trim() : t.text,
                isEditing: false
              }
            : t
        )
      }
    }
    default:
      return state
  }
}

const initialState = { todos: [ 
  {    
    "id": 1,
    "text": "delectus aut autem",    
    "userId": 1,
    "completed": false,
    "isEditing": false,
    "draft": ""
  },
  {
    "id": 2,
    "text": "quis ut nam facilis et officia qui",    
    "userId": 1,
    "completed": false,
    "isEditing": false,
    "draft": ""
  },
  {
    "id": 3,
    "text": "fugiat veniam minus",    
    "userId": 1,
    "completed": false,
    "isEditing": false,
    "draft": ""
  },
  {
    "id": 4,
    "text": "et porro tempora",
    "userId": 1,
    "completed": false,
    "isEditing": false,
    "draft": ""
  },
  {
    "id": 5,
    "text": "laboriosam mollitia et enim",
    "userId": 1,
    "completed": false,
    "isEditing": false,
    "draft": ""
  },
  {
    "id": 6,
    "text": "quis ut nam facilis et officia qui",
    "userId": 1,
    "completed": false,
    "isEditing": false,
    "draft": ""
  },
  {
    "id": 7,
    "text": "laboriosam mollitia et enim",
    "userId": 1,
    "completed": false,
    "isEditing": false,
    "draft": ""
  },
  {
    "id": 8,
    "text": "quis ut nam facilis et officia qui",
    "userId": 1,
    "completed": false,
    "isEditing": false,
    "draft": ""
  },
  {
    "id": 9,
    "text": "laboriosam mollitia et enim",
    "userId": 1,
    "completed": false,
    "isEditing": false,
    "draft": ""
  },
  {
    "id": 10,
    "text": "quis ut nam facilis et officia qui",
    "userId": 1,
    "completed": false,
    "isEditing": false,
    "draft": ""
  }
] }

function App() {
  const [state, dispatch] = useReducer(todosReducer, initialState)
  const [newText, setNewText] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    dispatch({ type: 'ADD_TODO', payload: newText })
    setNewText('')
  }

  return (
    <div className="app-container">
      <h1>Todo List</h1>

      {/* New Todo Input */}
      <form className="new-todo" onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Add a new todo..."
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          aria-label="New todo"
        />
        <button type="submit" disabled={!newText.trim()}>
          Add
        </button>
      </form>

      {/* Todo List */}
      <ul className="todo-list">
        {state.todos.map((todo) => (
          <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <label className="todo-main">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch({ type: 'TOGGLE_TODO', id: todo.id })}
                aria-label={`Mark ${todo.text} as ${todo.completed ? 'incomplete' : 'complete'}`}
              />

              {!todo.isEditing ? (
                <span className="todo-text">{todo.text}</span>
              ) : (
                <input
                  className="edit-input"
                  type="text"
                  value={todo.draft}
                  onChange={(e) =>
                    dispatch({ type: 'UPDATE_DRAFT', id: todo.id, value: e.target.value })
                  }
                  aria-label="Edit todo"
                  autoFocus
                />
              )}
            </label>

            <div className="actions">
              {!todo.isEditing && (
                <>
                  <button className="edit" onClick={() => dispatch({ type: 'START_EDIT', id: todo.id })}>
                    Edit
                  </button>
                  <button
                    className="delete"
                    onClick={() => dispatch({ type: 'DELETE_TODO', id: todo.id })}
                    disabled={!todo.completed}
                    title={todo.completed ? 'Delete todo' : 'Complete it first to delete'}
                  >
                    Delete
                  </button>
                </>
              )}

              {todo.isEditing && (
                <button
                  className="save"
                  onClick={() => dispatch({ type: 'SAVE_EDIT', id: todo.id })}
                  disabled={!todo.draft.trim()}
                >
                  Save
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
