import { useState } from 'react'
import './App.css'

interface Task {
  id: number
  text: string
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isAdding, setIsAdding] = useState(false)
  const [input, setInput] = useState('')

  const handleSave = () => {
    if (input.trim() === '') return
    setTasks([...tasks, { id: Date.now(), text: input.trim() }])
    setInput('')
    setIsAdding(false)
  }

  const handleCancel = () => {
    setInput('')
    setIsAdding(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave()
    if (e.key === 'Escape') handleCancel()
  }

  return (
    <div className="container">
      <h1>오늘의 할 일</h1>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            {task.text}
          </li>
        ))}
      </ul>

      {isAdding ? (
        <div className="add-form">
          <input
            autoFocus
            type="text"
            placeholder="할 일을 입력하세요"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="task-input"
          />
          <div className="form-actions">
            <button onClick={handleSave} className="btn btn-save">저장</button>
            <button onClick={handleCancel} className="btn btn-cancel">취소</button>
          </div>
        </div>
      ) : (
        <button onClick={() => setIsAdding(true)} className="btn btn-add">
          + Task 추가
        </button>
      )}
    </div>
  )
}
