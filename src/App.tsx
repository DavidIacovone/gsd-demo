import { useTodos } from './hooks/useTodos'

function App() {
  const { todos } = useTodos()

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-purple-600">Fandom Todo</h1>
      <p className="text-gray-500 mt-2">{todos.length} todos</p>
    </div>
  )
}

export default App
