import { differenceInDays, differenceInHours, addDays, addHours, startOfDay, parseISO, format } from 'date-fns';

/**
 * Auto-detect priority based on due date proximity
 */
export const suggestPriority = (dueDate) => {
  if (!dueDate) return 'medium';
  
  const now = new Date();
  const due = new Date(dueDate);
  const hoursUntilDue = differenceInHours(due, now);
  const daysUntilDue = differenceInDays(due, now);
  
  // Overdue or due within 24 hours
  if (hoursUntilDue < 24) return 'high';
  
  // Due within 3 days
  if (daysUntilDue <= 3) return 'high';
  
  // Due within 7 days
  if (daysUntilDue <= 7) return 'medium';
  
  // Due later
  return 'low';
};

/**
 * Calculate next due date for recurring tasks
 */
export const calculateNextDueDate = (currentDueDate, recurringPattern) => {
  if (!currentDueDate || !recurringPattern || recurringPattern === 'none') {
    return null;
  }
  
  const current = new Date(currentDueDate);
  
  switch (recurringPattern) {
    case 'daily':
      return addDays(current, 1).toISOString();
    case 'weekly':
      return addDays(current, 7).toISOString();
    case 'biweekly':
      return addDays(current, 14).toISOString();
    case 'monthly':
      const nextMonth = new Date(current);
      nextMonth.setMonth(nextMonth.getMonth() + 1);
      return nextMonth.toISOString();
    case 'yearly':
      const nextYear = new Date(current);
      nextYear.setFullYear(nextYear.getFullYear() + 1);
      return nextYear.toISOString();
    default:
      return null;
  }
};

/**
 * Generate snooze options for overdue tasks
 */
export const getSnoozeOptions = () => {
  const now = new Date();
  
  return [
    { label: '30 minutes', value: addHours(now, 0.5).toISOString() },
    { label: '1 hour', value: addHours(now, 1).toISOString() },
    { label: '3 hours', value: addHours(now, 3).toISOString() },
    { label: 'Tomorrow 9 AM', value: setTime(addDays(now, 1), 9, 0).toISOString() },
    { label: 'Next Monday', value: getNextMonday(now).toISOString() },
    { label: 'Next week', value: addDays(now, 7).toISOString() }
  ];
};

const setTime = (date, hours, minutes) => {
  const newDate = new Date(date);
  newDate.setHours(hours, minutes, 0, 0);
  return newDate;
};

const getNextMonday = (date) => {
  const result = new Date(date);
  const day = result.getDay();
  const daysUntilMonday = day === 0 ? 1 : 8 - day;
  result.setDate(result.getDate() + daysUntilMonday);
  result.setHours(9, 0, 0, 0);
  return result;
};

/**
 * Calculate streak data
 */
export const calculateStreak = (tasks) => {
  if (!tasks || tasks.length === 0) {
    return { currentStreak: 0, longestStreak: 0, lastCompletionDate: null };
  }

  // Get all completion dates
  const completionDates = tasks
    .filter(task => task.completed && task.completedAt)
    .map(task => startOfDay(parseISO(task.completedAt)))
    .sort((a, b) => b - a); // Sort descending

  if (completionDates.length === 0) {
    return { currentStreak: 0, longestStreak: 0, lastCompletionDate: null };
  }

  // Remove duplicates
  const uniqueDates = [...new Set(completionDates.map(d => d.getTime()))].map(t => new Date(t));

  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 1;
  
  const today = startOfDay(new Date());
  const yesterday = startOfDay(addDays(today, -1));
  
  // Check if streak is active (completed today or yesterday)
  const lastCompletion = uniqueDates[0];
  if (lastCompletion.getTime() === today.getTime() || lastCompletion.getTime() === yesterday.getTime()) {
    currentStreak = 1;
    
    // Count consecutive days
    for (let i = 1; i < uniqueDates.length; i++) {
      const expectedDate = addDays(uniqueDates[i - 1], -1);
      if (uniqueDates[i].getTime() === expectedDate.getTime()) {
        currentStreak++;
        tempStreak++;
      } else {
        break;
      }
    }
  }

  // Calculate longest streak
  tempStreak = 1;
  longestStreak = 1;
  
  for (let i = 1; i < uniqueDates.length; i++) {
    const expectedDate = addDays(uniqueDates[i - 1], -1);
    if (uniqueDates[i].getTime() === expectedDate.getTime()) {
      tempStreak++;
      longestStreak = Math.max(longestStreak, tempStreak);
    } else {
      tempStreak = 1;
    }
  }

  return {
    currentStreak: Math.max(currentStreak, 1),
    longestStreak: Math.max(longestStreak, currentStreak),
    lastCompletionDate: format(lastCompletion, 'MMM dd, yyyy')
  };
};

/**
 * Export tasks to JSON
 */
export const exportToJSON = (tasks, categories) => {
  const data = {
    exportDate: new Date().toISOString(),
    version: '1.0',
    tasks,
    categories
  };
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `tasks-backup-${format(new Date(), 'yyyy-MM-dd')}.json`;
  link.click();
  URL.revokeObjectURL(url);
};

/**
 * Export tasks to CSV
 */
export const exportToCSV = (tasks) => {
  const headers = ['Title', 'Description', 'Priority', 'Category', 'Due Date', 'Status', 'Created At'];
  const rows = tasks.map(task => [
    task.title,
    task.description || '',
    task.priority,
    task.category,
    task.dueDate || '',
    task.completed ? 'Completed' : 'Pending',
    task.createdAt || ''
  ]);
  
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `tasks-${format(new Date(), 'yyyy-MM-dd')}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};

/**
 * Import tasks from JSON
 */
export const importFromJSON = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        resolve(data);
      } catch (error) {
        reject(new Error('Invalid JSON file'));
      }
    };
    
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};
