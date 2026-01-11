import { Check, Trash2, Edit, Calendar, Tag, AlertCircle, Clock, CheckCircle2 } from 'lucide-react';
import { format, isPast, formatDistanceToNow } from 'date-fns';
import { useState } from 'react';
import { getSnoozeOptions } from '../utils/smartFeatures';
import TimeTracker from './TimeTracker';

const priorityStyles = {
  high: 'border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20',
  medium: 'border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20',
  low: 'border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20'
};

const priorityBadges = {
  high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
};

const defaultCategoryColors = {
  Work: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  Study: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  Personal: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
  Health: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
};

const getCategoryColor = (category) => {
  return defaultCategoryColors[category] || 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200';
};

function TaskItem({ task, onToggleComplete, onDelete, onEdit, onSnooze, onUpdateTime }) {
  const [showSnooze, setShowSnooze] = useState(false);
  const isOverdue = task.dueDate && isPast(new Date(task.dueDate)) && !task.completed;

  const handleSnooze = (newDueDate) => {
    onSnooze(task.id, newDueDate);
    setShowSnooze(false);
  };

  const getDueDateText = () => {
    if (!task.dueDate) return null;
    const dueDate = new Date(task.dueDate);
    
    if (isOverdue) {
      return (
        <span className="text-red-600 dark:text-red-400 font-semibold">
          Overdue by {formatDistanceToNow(dueDate)}
        </span>
      );
    }
    
    return (
      <span className="text-gray-600 dark:text-gray-400">
        Due {formatDistanceToNow(dueDate, { addSuffix: true })}
      </span>
    );
  };

  return (
    <div className={`task-card ${priorityStyles[task.priority]} ${task.completed ? 'opacity-60 scale-95' : ''} animate-slide-in`}>
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() => onToggleComplete(task.id)}
          className={`mt-1 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${
            task.completed
              ? 'bg-primary-600 border-primary-600'
              : 'border-gray-300 dark:border-gray-600 hover:border-primary-500'
          }`}
        >
          {task.completed && <Check className="w-4 h-4 text-white" />}
        </button>

        {/* Task Content */}
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className={`text-lg font-semibold ${
              task.completed
                ? 'line-through text-gray-500 dark:text-gray-500'
                : 'text-gray-900 dark:text-white'
            }`}>
              {task.title}
            </h3>
            
            {/* Action Buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => onEdit(task)}
                className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg transition-all duration-300 hover:scale-110 active:scale-95 transform"
                aria-label="Edit task"
              >
                <Edit className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </button>
              <button
                onClick={() => onDelete(task.id)}
                className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-all duration-300 hover:scale-110 active:scale-95 transform"
                aria-label="Delete task"
              >
                <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
              </button>
            </div>
          </div>

          {task.description && (
            <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">
              {task.description}
            </p>
          )}

          {/* Subtasks */}
          {task.subtasks && task.subtasks.length > 0 && (
            <div className="mt-3 space-y-1">
              {task.subtasks.map(subtask => (
                <div key={subtask.id} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 
                    className={`w-4 h-4 ${subtask.completed ? 'text-green-500' : 'text-gray-400'}`} 
                  />
                  <span className={subtask.completed ? 'line-through text-gray-500' : 'text-gray-700 dark:text-gray-300'}>
                    {subtask.text}
                  </span>
                </div>
              ))}
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {task.subtasks.filter(st => st.completed).length} / {task.subtasks.length} completed
              </p>
            </div>
          )}

          {/* Badges and Info */}
          <div className="flex flex-wrap gap-2 mt-3">
            {/* Priority Badge */}
            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${priorityBadges[task.priority]}`}>
              <AlertCircle className="w-3 h-3" />
              {task.priority.toUpperCase()}
            </span>

            {/* Category Badge */}
            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(task.category)}`}>
              <Tag className="w-3 h-3" />
              {task.category}
            </span>

            {/* Recurring Badge */}
            {task.recurring && task.recurring !== 'none' && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                🔁 {task.recurring}
              </span>
            )}

            {/* Due Date */}
            {task.dueDate && (
              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                isOverdue
                  ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                  : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
              }`}>
                <Calendar className="w-3 h-3" />
                {format(new Date(task.dueDate), 'MMM dd, yyyy HH:mm')}
              </span>
            )}
          </div>

          {/* Due Date Warning */}
          {task.dueDate && (
            <div className="mt-2 text-xs">
              {getDueDateText()}
              {isOverdue && !task.completed && (
                <div className="mt-2">
                  <button
                    onClick={() => setShowSnooze(!showSnooze)}
                    className="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                  >
                    <Clock className="w-3 h-3" />
                    Snooze Task
                  </button>
                  
                  {showSnooze && (
                    <div className="mt-2 p-2 bg-gray-50 dark:bg-gray-700 rounded space-y-1">
                      <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">Snooze until:</p>
                      {getSnoozeOptions().map((option, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSnooze(option.value)}
                          className="block w-full text-left px-2 py-1 text-xs hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Time Tracker */}
          {!task.completed && onUpdateTime && (
            <TimeTracker task={task} onUpdateTime={onUpdateTime} />
          )}
        </div>
      </div>
    </div>
  );
}

export default TaskItem;
