import TaskItem from './TaskItem';

function TaskList({ tasks, onToggleComplete, onDelete, onEdit, onSnooze, onUpdateTime }) {
  return (
    <div className="space-y-3">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
          onEdit={onEdit}
          onSnooze={onSnooze}
          onUpdateTime={onUpdateTime}
        />
      ))}
    </div>
  );
}

export default TaskList;
