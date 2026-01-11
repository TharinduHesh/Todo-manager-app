import TaskItem from './TaskItem';

function KanbanBoard({ tasks, onToggleComplete, onDelete, onEdit, onSnooze, onUpdateTime }) {
  const todoTasks = tasks.filter(task => !task.completed && !task.inProgress);
  const inProgressTasks = tasks.filter(task => task.inProgress && !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  const Column = ({ title, tasks, color }) => (
    <div className="flex-1 min-w-[280px]">
      <div className={`${color} rounded-t-lg px-4 py-3`}>
        <h3 className="font-semibold text-white flex items-center justify-between">
          {title}
          <span className="bg-white/30 px-2 py-0.5 rounded-full text-sm">
            {tasks.length}
          </span>
        </h3>
      </div>
      <div className="bg-gray-100 dark:bg-gray-800 rounded-b-lg p-4 min-h-[500px] space-y-3">
        {tasks.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-8">
            No tasks here
          </p>
        ) : (
          tasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleComplete={onToggleComplete}
              onDelete={onDelete}
              onEdit={onEdit}
              onSnooze={onSnooze}
              onUpdateTime={onUpdateTime}
            />
          ))
        )}
      </div>
    </div>
  );

  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex gap-4 min-w-max">
        <Column
          title="📋 To Do"
          tasks={todoTasks}
          color="bg-blue-500"
        />
        <Column
          title="⚡ In Progress"
          tasks={inProgressTasks}
          color="bg-yellow-500"
        />
        <Column
          title="✅ Completed"
          tasks={completedTasks}
          color="bg-green-500"
        />
      </div>
    </div>
  );
}

export default KanbanBoard;
