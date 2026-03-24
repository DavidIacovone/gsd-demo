import { useState } from 'react'
import { useTodos } from './hooks/useTodos'
import { AddTodoForm } from './components/AddTodoForm'
import { TodoList } from './components/TodoList'
import { isToday, isUpcoming } from './utils/dates'

type ViewFilter = 'all' | 'today' | 'upcoming'

function App() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos()
  const [view, setView] = useState<ViewFilter>('all')

  const filteredTodos = todos.filter(todo => {
    if (view === 'all') return true
    if (!todo.dueDate) return false
    if (view === 'today') return isToday(todo.dueDate)
    if (view === 'upcoming') return isUpcoming(todo.dueDate)
    return true
  })

  const VIEW_TABS: { key: ViewFilter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'today', label: 'Today' },
    { key: 'upcoming', label: 'Upcoming' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-purple-600">Fandom Todo</h1>
          <p className="text-gray-500 mt-1">{todos.length} todo{todos.length !== 1 ? 's' : ''}</p>
        </header>

        <div className="mb-6">
          <AddTodoForm onAdd={addTodo} />
        </div>

        {/* View filter tabs — DATE-03 */}
        <div className="flex gap-1 mb-4 bg-gray-100 rounded-lg p-1 w-fit">
          {VIEW_TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setView(tab.key)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                view === tab.key
                  ? 'bg-white text-purple-600 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      </div>
    </div>
  )
}

export default App
