import { AnimatePresence, motion } from 'motion/react'
import type { Todo } from '../types/todo'
import { TodoCard } from './TodoCard'

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-white/30 text-lg">No todos yet. Add one above!</p>
      </div>
    )
  }

  return (
    <ul className="space-y-3">
      <AnimatePresence>
        {todos.map(todo => (
          <motion.li
            key={todo.id}
            layout
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: 48, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="motion-reduce:transition-none"
          >
            <TodoCard todo={todo} onToggle={onToggle} onDelete={onDelete} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  )
}
