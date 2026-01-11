# Task / To-Do Manager Application

A modern, feature-rich task management application built with React and Tailwind CSS featuring smart AI-powered features, streak tracking, and advanced productivity tools.

## 🎯 Features

### Core Functionality
- ✅ **Task Management** - Create, edit, delete, and mark tasks as complete
- 🎨 **Priority System** - Color-coded priorities (High 🔴, Medium 🟡, Low 🟢)
- 📅 **Due Dates & Deadlines** - Set due dates with visual countdown and overdue alerts
- 🔔 **Smart Notifications** - Browser notifications (10min, 1hr, 1day before)
- 🌓 **Dark/Light Mode** - Toggle theme with persistent preference
- 🔍 **Search & Filter** - Search by name, filter by priority/status/category
- 📊 **Progress Tracking** - Visual dashboard with completion percentage
- 🏷️ **Categories** - Work, Study, Personal, Health + custom categories

### 🧠 Smart & Intelligent Features
- 🤖 **Auto Priority Detection** - Automatically suggests priority based on due date proximity
- 🔁 **Recurring Tasks** - Daily, weekly, monthly, yearly task repetition
- ✅ **Subtasks & Checklists** - Break down tasks into smaller actionable steps
- ⏱️ **Time Tracking** - Start/pause timer to track time spent on each task
- 😴 **Smart Snooze System** - Quick snooze options for overdue tasks
- 🎯 **Custom Categories** - Add unlimited custom categories beyond defaults

### 📊 Productivity & Analytics
- 🔥 **Streak System** - Track daily completion streaks for motivation
- 📈 **Progress Dashboard** - Real-time stats: total, completed, pending, overdue
- 📊 **Kanban Board View** - Visualize tasks in To Do / In Progress / Completed columns
- ⏰ **Time Reports** - See total time spent on tasks

### 🎨 UI/UX Features
- 📱 **Responsive Design** - Works perfectly on all devices
- 🎭 **Two View Modes** - List view and Kanban board view
- 💾 **Import/Export** - Backup and restore tasks (JSON format)
- 🎨 **Smooth Animations** - Polished transitions and interactions
- 🎯 **Intuitive Interface** - Clean, modern design

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## 🛠️ Technology Stack

- **Frontend**: React 18
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Build Tool**: Vite
- **Storage**: LocalStorage

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx              # App header with theme toggle
│   ├── TaskForm.jsx            # Add/Edit task form with smart features
│   ├── TaskList.jsx            # Task list container
│   ├── TaskItem.jsx            # Individual task card with time tracker
│   ├── FilterBar.jsx           # Search and filter controls
│   ├── ProgressDashboard.jsx   # Statistics and progress
│   ├── KanbanBoard.jsx         # Kanban board view
│   ├── StreakDisplay.jsx       # Streak tracking display
│   └── TimeTracker.jsx         # Time tracking component
├── utils/
│   ├── notifications.js        # Notification system
│   └── smartFeatures.js        # Smart AI-like features
├── App.jsx                     # Main app component
├── main.jsx                    # App entry point
└── index.css                   # Global styles
```

## 🎨 Color Scheme

### Priority Colors
- **High**: Red (#EF4444)
- **Medium**: Yellow (#F59E0B)
- **Low**: Green (#10B981)

### Category Colors
- **Work**: Blue
- **Study**: Purple
- **Personal**: Pink
- **Health**: Green
- **Custom**: Indigo (default for user-created categories)

## 📋 Task Properties

Each task includes:
- Title (required)
- Description
- Priority level (High/Medium/Low) - Auto-suggested based on due date
- Category (Work/Study/Personal/Health + custom)
- Due date & time
- Reminder preference
- Recurring pattern (None/Daily/Weekly/Bi-weekly/Monthly/Yearly)
- Subtasks/Checklist
- Time tracking
- Completion status
- Created timestamp
- Completed timestamp (for streak tracking)

## 🔔 Smart Features Guide

### Auto Priority Detection
When you set a due date, the app automatically suggests:
- **High Priority**: Due within 3 days or overdue
- **Medium Priority**: Due within 7 days
- **Low Priority**: Due later than 7 days

### Recurring Tasks
Create tasks that automatically regenerate:
1. Set the task's recurrence (daily, weekly, monthly, etc.)
2. When you complete it, a new instance is created with the next due date
3. Perfect for habits, bills, and routine tasks

### Subtasks
Break down complex tasks:
1. Add subtasks in the task form
2. Track progress: "X / Y completed"
3. View all subtasks in the task card

### Time Tracking
Track time spent on tasks:
1. Click the Play button to start timer
2. Click Pause to stop
3. Time is saved automatically
4. View total time in task card

### Smart Snooze
For overdue tasks:
1. Click "Snooze Task" button
2. Choose from smart options:
   - 30 minutes / 1 hour / 3 hours
   - Tomorrow 9 AM
   - Next Monday / Next week

### Streak System
Build consistency:
- Complete at least one task per day
- Track your current streak
- View your longest streak
- Get motivational messages

### Kanban Board
Visualize your workflow:
1. Toggle to "Kanban View"
2. See tasks in three columns:
   - 📋 To Do
   - ⚡ In Progress
   - ✅ Completed

### Import/Export
Backup your data:
- **Export JSON**: Full backup with all task data
- **Import**: Restore from JSON backup
- Data includes tasks and custom categories

## 💡 Usage Tips

1. **Quick Add**: Click "+ Add Task" to create a new task
2. **Auto Priority**: Let the app suggest priority based on your due date
3. **Use Recurring**: Set up daily habits or weekly routines
4. **Break It Down**: Use subtasks for complex projects
5. **Track Time**: Start timer when working on tasks
6. **Build Streaks**: Complete at least one task daily
7. **Try Kanban**: Switch views for different perspectives
8. **Backup Often**: Export your tasks regularly

## 🔮 Advanced Features

### Productivity Tips
- Use High priority sparingly (only urgent items)
- Set realistic due dates for auto-priority to work well
- Break large tasks into subtasks
- Use time tracking to identify time sinks
- Maintain your streak for motivation
- Export data weekly as backup

### Keyboard Shortcuts (Future Enhancement)
- `N` - New task
- `S` - Focus search
- `V` - Toggle view mode
- `D` - Toggle dark mode

## 🔐 Privacy & Data

- **100% Local** - All data stored in your browser's localStorage
- **No Server** - No data sent to external servers
- **Export Anytime** - Your data, your control
- **No Tracking** - No analytics or tracking scripts

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ for productivity enthusiasts

---

**Stay organized, stay productive, stay consistent! 🚀🔥**
