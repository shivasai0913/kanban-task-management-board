# Kanban Task Management Board

A beautiful, production-grade Kanban board built with **React 18**, **Vite**, and **Tailwind CSS v3.4.17**.

## ✨ Features

- **Drag & Drop** – Move tasks between columns via `@hello-pangea/dnd`
- **5 Columns** – Backlog, To Do, In Progress, Review, Done
- **Task Details Modal** – Edit title, description, priority, assignee, due date, labels, and checklist
- **Checklist Progress Bar** – Visual progress tracking per task
- **Priority Badges** – Low, Medium, High, Critical with color coding
- **Label Tags** – Design, Frontend, Backend, Bug, Feature, Docs
- **Assignee Avatars** – Color-coded user avatars
- **Due Date Warnings** – Overdue tasks highlighted in red
- **Search & Filter** – Filter tasks by title and priority in real-time
- **Add Tasks** – Quick-add cards in any column
- **Move Tasks** – Move task to any column from the modal
- **Delete Tasks** – Remove tasks from the board
- **Bold Brutalist Design** – Ink + paper color palette, chunky borders, offset shadows

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## 🛠 Tech Stack

| Tool | Version |
|------|---------|
| React | ^18.2.0 |
| Vite | ^5.1.0 |
| Tailwind CSS | 3.4.17 |
| @hello-pangea/dnd | ^16.5.0 |
| lucide-react | ^0.263.1 |

## 📁 Project Structure

```
kanban-board/
├── src/
│   ├── components/
│   │   ├── TaskCard.jsx     # Individual task card with drag handle
│   │   ├── Column.jsx       # Droppable column with add-task form
│   │   └── TaskModal.jsx    # Full task editor modal
│   ├── App.jsx              # Board state, drag logic, filters
│   ├── data.js              # Initial data, constants, ID generator
│   ├── main.jsx             # Entry point
│   └── index.css            # Tailwind directives + custom utilities
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## 🎨 Design System

- **Fonts**: Syne (display/headings) + DM Sans (body) + JetBrains Mono (labels/meta)
- **Colors**: Ink (#0D0D0D), Paper (#F5F0E8), Amber, Coral, Jade, Violet, Sky accents
- **Style**: Brutalist neo-print — heavy borders, offset box shadows, stamp-like column headers

## ⌨️ Keyboard Shortcuts

- `Escape` — Close task modal
- `Enter` — Submit new task / checklist item
