import React, { useState } from 'react'
import { Droppable, Draggable } from '@hello-pangea/dnd'
import TaskCard from './TaskCard'

export default function Column({ column, tasks, onAddTask, onTaskClick }) {
  const [isAddingTask, setIsAddingTask] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState('')

  const handleAdd = () => {
    if (newTaskTitle.trim()) {
      onAddTask(column.id, newTaskTitle.trim())
      setNewTaskTitle('')
      setIsAddingTask(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAdd()
    if (e.key === 'Escape') {
      setIsAddingTask(false)
      setNewTaskTitle('')
    }
  }

  return (
    <div className="flex-shrink-0 w-72 flex flex-col">
      {/* Column Header */}
      <div className={`${column.color} border-2 border-ink rounded-t-xl px-4 py-3 flex items-center justify-between shadow-card`}>
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${column.dot} border border-current opacity-70`} />
          <h3 className="font-display font-bold text-sm uppercase tracking-widest">
            {column.title}
          </h3>
        </div>
        <span className="font-mono text-xs opacity-70 bg-black/10 px-2 py-0.5 rounded-full">
          {tasks.length}
        </span>
      </div>

      {/* Droppable area */}
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`
              flex-1 min-h-32 border-x-2 border-b-2 border-ink rounded-b-xl p-3 space-y-2
              transition-colors duration-200
              ${snapshot.isDraggingOver
                ? 'bg-amber-50 border-accent-amber'
                : 'bg-paper-warm'
              }
              scrollbar-thin overflow-y-auto max-h-[calc(100vh-220px)]
            `}
          >
            {tasks.map((task, index) => (
              <Draggable key={task.id} draggableId={task.id} index={index}>
                {(provided, snapshot) => (
                  <TaskCard
                    task={task}
                    provided={provided}
                    snapshot={snapshot}
                    onClick={() => onTaskClick(task)}
                  />
                )}
              </Draggable>
            ))}
            {provided.placeholder}

            {/* Add task form */}
            {isAddingTask ? (
              <div className="bg-paper-cool border-2 border-ink rounded-lg p-3 shadow-card animate-slide-in">
                <textarea
                  autoFocus
                  value={newTaskTitle}
                  onChange={e => setNewTaskTitle(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Task title..."
                  rows={2}
                  className="w-full bg-transparent font-display font-semibold text-sm text-ink placeholder-ink/30 resize-none outline-none"
                />
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={handleAdd}
                    className="flex-1 bg-ink text-paper font-display font-bold text-xs py-1.5 rounded border-2 border-ink hover:bg-ink/80 transition-colors"
                  >
                    Add Task
                  </button>
                  <button
                    onClick={() => { setIsAddingTask(false); setNewTaskTitle('') }}
                    className="px-3 border-2 border-ink rounded text-xs font-mono hover:bg-ink/5 transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setIsAddingTask(true)}
                className="w-full py-2 text-xs font-mono text-ink/40 border-2 border-dashed border-ink/20 rounded-lg hover:border-ink/40 hover:text-ink/60 transition-all duration-150"
              >
                + Add task
              </button>
            )}
          </div>
        )}
      </Droppable>
    </div>
  )
}
