import { differenceInMinutes, differenceInHours, differenceInDays } from 'date-fns';

export const requestNotificationPermission = async () => {
  if ('Notification' in window && Notification.permission === 'default') {
    await Notification.requestPermission();
  }
};

export const sendNotification = (title, body, icon = '🔔') => {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, {
      body,
      icon: icon,
      badge: icon,
      requireInteraction: false,
      tag: 'task-reminder'
    });
  }
};

export const scheduleTaskNotification = (task) => {
  if (!task.dueDate || task.completed) return;

  const dueDate = new Date(task.dueDate);
  const now = new Date();
  
  // Calculate time difference
  const minutesUntilDue = differenceInMinutes(dueDate, now);
  const hoursUntilDue = differenceInHours(dueDate, now);
  const daysUntilDue = differenceInDays(dueDate, now);

  let shouldNotify = false;
  let message = '';

  // Check based on reminder preference
  switch (task.reminderTime) {
    case '10min':
      if (minutesUntilDue <= 10 && minutesUntilDue > 0) {
        shouldNotify = true;
        message = `Due in ${minutesUntilDue} minutes!`;
      }
      break;
    case '1hour':
      if (hoursUntilDue <= 1 && minutesUntilDue > 0) {
        shouldNotify = true;
        message = minutesUntilDue < 60 
          ? `Due in ${minutesUntilDue} minutes!`
          : `Due in 1 hour!`;
      }
      break;
    case '1day':
      if (daysUntilDue <= 1 && hoursUntilDue > 0) {
        shouldNotify = true;
        message = hoursUntilDue < 24
          ? `Due in ${hoursUntilDue} hours!`
          : `Due tomorrow!`;
      }
      break;
    default:
      break;
  }

  // Send notification if needed
  if (shouldNotify) {
    const priorityIcon = task.priority === 'high' ? '🔴' : task.priority === 'medium' ? '🟡' : '🟢';
    sendNotification(
      `Task Reminder: ${task.title}`,
      `${priorityIcon} ${message}\nCategory: ${task.category}`,
      '⏰'
    );
  }

  // Notify if overdue
  if (minutesUntilDue < 0) {
    const minutesOverdue = Math.abs(minutesUntilDue);
    const hoursOverdue = Math.floor(minutesOverdue / 60);
    
    if (hoursOverdue > 0 && hoursOverdue <= 24) {
      sendNotification(
        `⚠️ Overdue Task: ${task.title}`,
        `This task is overdue by ${hoursOverdue} hour${hoursOverdue > 1 ? 's' : ''}!`,
        '⚠️'
      );
    }
  }
};
