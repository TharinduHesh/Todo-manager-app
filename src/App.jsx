import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import ProgressDashboard from './components/ProgressDashboard';
import KanbanBoard from './components/KanbanBoard';
import StreakDisplay from './components/StreakDisplay';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import { requestNotificationPermission, scheduleTaskNotification } from './utils/notifications';
import { calculateNextDueDate, exportToJSON, exportToCSV, importFromJSON } from './utils/smartFeatures';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [categories, setCategories] = useState(() => {
    const savedCategories = localStorage.getItem('categories');
    return savedCategories ? JSON.parse(savedCategories) : ['Work', 'Study', 'Personal', 'Health'];
  });
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('darkMode');
    return savedTheme ? JSON.parse(savedTheme) : false;
  });
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'kanban'
  const [activeView, setActiveView] = useState('tasks'); // 'tasks' or 'dashboard'
  const [filters, setFilters] = useState({
    search: '',
    priority: 'all',
    category: 'all',
    status: 'all',
    sortBy: 'dueDate'
  });

  // Initialize and request notification permission
  useEffect(() => {
    requestNotificationPermission();
    setIsLoaded(true);
  }, []);

  // Save tasks to localStorage (only after initial load)
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  // Save categories to localStorage (only after initial load)
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('categories', JSON.stringify(categories));
    }
  }, [categories, isLoaded]);

  // Apply dark mode
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Check for upcoming tasks and send notifications
  useEffect(() => {
    tasks.forEach(task => {
      if (!task.completed) {
        scheduleTaskNotification(task);
      }
    });
  }, [tasks]);

  const addTask = (newTask) => {
    const task = {
      ...newTask,
      id: Date.now(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks([...tasks, task]);
    setShowForm(false);
  };

  const updateTask = (updatedTask) => {
    setTasks(tasks.map(task => task.id === updatedTask.id ? updatedTask : task));
    setEditingTask(null);
    setShowForm(false);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        const isNowCompleted = !task.completed;
        const updatedTask = { 
          ...task, 
          completed: isNowCompleted,
          completedAt: isNowCompleted ? new Date().toISOString() : null
        };
        
        // Handle recurring tasks
        if (isNowCompleted && task.recurring && task.recurring !== 'none') {
          const nextDueDate = calculateNextDueDate(task.dueDate, task.recurring);
          if (nextDueDate) {
            // Create a new recurring instance
            const newRecurringTask = {
              ...task,
              id: Date.now() + Math.random(),
              completed: false,
              completedAt: null,
              dueDate: nextDueDate,
              createdAt: new Date().toISOString()
            };
            setTimeout(() => setTasks(prev => [...prev, newRecurringTask]), 100);
          }
        }
        
        return updatedTask;
      }
      return task;
    }));
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const cancelForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const addCategory = (newCategory) => {
    const trimmedCategory = newCategory.trim();
    if (trimmedCategory && !categories.includes(trimmedCategory)) {
      setCategories([...categories, trimmedCategory]);
      return true;
    }
    return false;
  };

  const snoozeTask = (id, newDueDate) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, dueDate: newDueDate } : task
    ));
  };

  const updateTaskTime = (id, timeSpent) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, timeSpent } : task
    ));
  };

  const handleExportJSON = () => {
    exportToJSON(tasks, categories);
  };

  const handleExportCSV = () => {
    exportToCSV(tasks);
  };

  const handleImport = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      const data = await importFromJSON(file);
      if (data.tasks) {
        setTasks(data.tasks);
      }
      if (data.categories) {
        setCategories(data.categories);
      }
      alert('Tasks imported successfully!');
    } catch (error) {
      alert('Failed to import tasks: ' + error.message);
    }
    event.target.value = null;
  };

  // Filter and sort tasks
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                         task.description.toLowerCase().includes(filters.search.toLowerCase());
    const matchesPriority = filters.priority === 'all' || task.priority === filters.priority;
    const matchesCategory = filters.category === 'all' || task.category === filters.category;
    const matchesStatus = filters.status === 'all' || 
                         (filters.status === 'completed' && task.completed) ||
                         (filters.status === 'pending' && !task.completed);
    
    return matchesSearch && matchesPriority && matchesCategory && matchesStatus;
  }).sort((a, b) => {
    switch (filters.sortBy) {
      case 'dueDate':
        return new Date(a.dueDate) - new Date(b.dueDate);
      case 'priority':
        const priorityOrder = { high: 1, medium: 2, low: 3 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      case 'created':
        return new Date(b.createdAt) - new Date(a.createdAt);
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        darkMode={darkMode} 
        setDarkMode={setDarkMode}
        activeView={activeView}
        setActiveView={setActiveView}
      />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        {activeView === 'dashboard' ? (
          <AnalyticsDashboard tasks={tasks} categories={categories} />
        ) : (
          <>
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1">
                <ProgressDashboard tasks={tasks} />
              </div>
              <div className="lg:w-80">
                <StreakDisplay tasks={tasks} />
              </div>
            </div>
        
        <div className="mt-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              My Tasks
            </h2>
            <div className="flex flex-wrap gap-2">
              {/* View Mode Toggle */}
              <div className="flex bg-gray-200 dark:bg-gray-700 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'list'
                      ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow'
                      : 'text-gray-600 dark:text-gray-400'
                  }`}
                >
                  List View
                </button>
                <button
                  onClick={() => setViewMode('kanban')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'kanban'
                      ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow'
                      : 'text-gray-600 dark:text-gray-400'
                  }`}
                >
                  Kanban View
                </button>
              </div>
              
              {/* Import/Export */}
              <div className="flex gap-2">
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImport}
                  className="hidden"
                  id="import-file"
                />
                <label
                  htmlFor="import-file"
                  className="btn-secondary cursor-pointer text-sm"
                >
                  Import
                </label>
                <button onClick={handleExportJSON} className="btn-secondary text-sm">
                  Export JSON
                </button>
              </div>
              
              <button
                onClick={() => setShowForm(!showForm)}
                className="btn-primary flex items-center gap-2"
              >
                <span className="text-xl">+</span>
                Add Task
              </button>
            </div>
          </div>

          {showForm && (
            <div className="mb-6 animate-slide-in">
              <TaskForm
                onSubmit={editingTask ? updateTask : addTask}
                onCancel={cancelForm}
                initialTask={editingTask}
                categories={categories}
                onAddCategory={addCategory}
              />
            </div>
          )}

          <FilterBar filters={filters} setFilters={setFilters} categories={categories} />

          {viewMode === 'list' ? (
            <>
              <TaskList
                tasks={filteredTasks}
                onToggleComplete={toggleComplete}
                onDelete={deleteTask}
                onEdit={handleEdit}
                onSnooze={snoozeTask}
                onUpdateTime={updateTaskTime}
              />

              {filteredTasks.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 dark:text-gray-400 text-lg">
                    {tasks.length === 0 ? 'No tasks yet. Create your first task!' : 'No tasks match your filters.'}
                  </p>
                </div>
              )}
            </>
          ) : (
            <KanbanBoard
              tasks={filteredTasks}
              onToggleComplete={toggleComplete}
              onDelete={deleteTask}
              onEdit={handleEdit}
              onSnooze={snoozeTask}
              onUpdateTime={updateTaskTime}
            />
          )}
            </div>
          </>
        )}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
