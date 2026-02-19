import React, { useState, useCallback } from 'react'
import { DragDropContext } from '@hello-pangea/dnd'
import Column from './components/Column'
import TaskModal from './components/TaskModal'
import { INITIAL_DATA, generateId } from './data'

export default function App() {
  const [boardData, setBoardData] = useState(INITIAL_DATA)
  const [selectedTask, setSelectedTask] = useState(null)
  const [selectedTaskColumn, setSelectedTaskColumn] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterPriority, setFilterPriority] = useState('all')

  const onDragEnd = useCallback((result) => {
    const { destination, source, draggableId } = result
    if (!destination) return
    if (destination.droppableId === source.droppableId && destination.index === source.index) return

    setBoardData(prev => {
      const sourceCol = { ...prev.columns[source.droppableId] }
      const destCol = { ...prev.columns[destination.droppableId] }
      const sourceTaskIds = [...sourceCol.taskIds]
      sourceTaskIds.splice(source.index, 1)

      if (source.droppableId === destination.droppableId) {
        sourceTaskIds.splice(destination.index, 0, draggableId)
        return {
          ...prev,
          columns: {
            ...prev.columns,
            [source.droppableId]: { ...sourceCol, taskIds: sourceTaskIds },
          },
        }
      }

      const destTaskIds = [...destCol.taskIds]
      destTaskIds.splice(destination.index, 0, draggableId)

      return {
        ...prev,
        columns: {
          ...prev.columns,
          [source.droppableId]: { ...sourceCol, taskIds: sourceTaskIds },
          [destination.droppableId]: { ...destCol, taskIds: destTaskIds },
        },
      }
    })
  }, [])

  const handleAddTask = useCallback((columnId, title) => {
    const newTask = {
      id: generateId(),
      title,
      description: '',
      priority: 'medium',
      labels: [],
      assignee: '',
      dueDate: '',
      checklist: [],
    }
    setBoardData(prev => ({
      ...prev,
      tasks: { ...prev.tasks, [newTask.id]: newTask },
      columns: {
        ...prev.columns,
        [columnId]: {
          ...prev.columns[columnId],
          taskIds: [newTask.id, ...prev.columns[columnId].taskIds],
        },
      },
    }))
  }, [])

  const handleTaskClick = useCallback((task) => {
    const colId = Object.keys(boardData.columns).find(colId =>
      boardData.columns[colId].taskIds.includes(task.id)
    )
    setSelectedTask(task)
    setSelectedTaskColumn(colId)
  }, [boardData.columns])

  const handleSaveTask = useCallback((updatedTask) => {
    setBoardData(prev => ({
      ...prev,
      tasks: { ...prev.tasks, [updatedTask.id]: updatedTask },
    }))
    setSelectedTask(updatedTask)
  }, [])

  const handleDeleteTask = useCallback((taskId) => {
    setBoardData(prev => {
      const tasks = { ...prev.tasks }
      delete tasks[taskId]
      const columns = {}
      for (const [colId, col] of Object.entries(prev.columns)) {
        columns[colId] = { ...col, taskIds: col.taskIds.filter(id => id !== taskId) }
      }
      return { ...prev, tasks, columns }
    })
  }, [])

  const handleMoveTask = useCallback((newColumnId) => {
    if (!selectedTask || newColumnId === selectedTaskColumn) return
    setBoardData(prev => {
      const srcCol = prev.columns[selectedTaskColumn]
      const dstCol = prev.columns[newColumnId]
      return {
        ...prev,
        columns: {
          ...prev.columns,
          [selectedTaskColumn]: { ...srcCol, taskIds: srcCol.taskIds.filter(id => id !== selectedTask.id) },
          [newColumnId]: { ...dstCol, taskIds: [selectedTask.id, ...dstCol.taskIds] },
        },
      }
    })
    setSelectedTaskColumn(newColumnId)
  }, [selectedTask, selectedTaskColumn])

  const totalTasks = Object.keys(boardData.tasks).length
  const doneTasks = boardData.columns.done?.taskIds.length || 0

  const getFilteredTasks = (columnId) => {
    return boardData.columns[columnId].taskIds
      .map(id => boardData.tasks[id])
      .filter(task => {
        if (!task) return false
        if (searchQuery && !task.title.toLowerCase().includes(searchQuery.toLowerCase())) return false
        if (filterPriority !== 'all' && task.priority !== filterPriority) return false
        return true
      })
  }

  return (
    <div className="min-h-screen bg-paper font-body">
      {/* Header */}
      <header className="bg-ink text-paper border-b-4 border-ink px-6 py-4 sticky top-0 z-40">
        <div className="max-w-screen-2xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {/* Logo mark */}
              <div className="grid grid-cols-2 gap-0.5">
                <div className="w-2.5 h-2.5 bg-accent-amber rounded-sm" />
                <div className="w-2.5 h-2.5 bg-accent-jade rounded-sm" />
                <div className="w-2.5 h-2.5 bg-accent-sky rounded-sm" />
                <div className="w-2.5 h-2.5 bg-accent-coral rounded-sm" />
              </div>
              <h1 className="font-display font-black text-xl tracking-tight">
                KANBAN<span className="text-accent-amber">.</span>
              </h1>
            </div>
            <div className="hidden sm:flex items-center gap-1 text-xs font-mono text-paper/40">
              <span className="bg-paper/10 px-2 py-0.5 rounded">{doneTasks}/{totalTasks} done</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-paper/40 text-sm">⌕</span>
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search tasks..."
                className="bg-paper/10 border border-paper/20 rounded-lg pl-8 pr-4 py-1.5 text-sm text-paper placeholder-paper/30 outline-none focus:border-paper/50 transition-colors w-52 font-body"
              />
            </div>

            {/* Priority filter */}
            <select
              value={filterPriority}
              onChange={e => setFilterPriority(e.target.value)}
              className="bg-paper/10 border border-paper/20 rounded-lg px-3 py-1.5 text-sm text-paper outline-none focus:border-paper/50 transition-colors font-mono cursor-pointer"
            >
              <option value="all">All priorities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
      </header>

      {/* Board */}
      <main className="px-6 py-6">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex gap-5 overflow-x-auto pb-4">
            {boardData.columnOrder.map(columnId => {
              const column = boardData.columns[columnId]
              const tasks = getFilteredTasks(columnId)
              return (
                <Column
                  key={columnId}
                  column={column}
                  tasks={tasks}
                  onAddTask={handleAddTask}
                  onTaskClick={handleTaskClick}
                />
              )
            })}
          </div>
        </DragDropContext>
      </main>

      {/* Task Modal */}
      {selectedTask && (
        <TaskModal
          task={selectedTask}
          columnId={selectedTaskColumn}
          onClose={() => { setSelectedTask(null); setSelectedTaskColumn(null) }}
          onSave={handleSaveTask}
          onDelete={handleDeleteTask}
          onMove={handleMoveTask}
        />
      )}
    </div>
  )
}
