import { 
  TrendingUp, 
  Calendar, 
  Clock, 
  Target, 
  Award,
  PieChart,
  BarChart3,
  Activity
} from 'lucide-react';
import { 
  format, 
  startOfWeek, 
  endOfWeek, 
  startOfMonth, 
  endOfMonth,
  isWithinInterval,
  differenceInHours,
  parseISO
} from 'date-fns';

function AnalyticsDashboard({ tasks, categories }) {
  // Calculate statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Time-based stats
  const now = new Date();
  const weekStart = startOfWeek(now);
  const weekEnd = endOfWeek(now);
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);

  const thisWeekTasks = tasks.filter(t => 
    t.createdAt && isWithinInterval(parseISO(t.createdAt), { start: weekStart, end: weekEnd })
  );
  const thisMonthTasks = tasks.filter(t => 
    t.createdAt && isWithinInterval(parseISO(t.createdAt), { start: monthStart, end: monthEnd })
  );

  const thisWeekCompleted = thisWeekTasks.filter(t => t.completed).length;
  const thisMonthCompleted = thisMonthTasks.filter(t => t.completed).length;

  // Priority breakdown
  const highPriorityTasks = tasks.filter(t => t.priority === 'high' && !t.completed).length;
  const mediumPriorityTasks = tasks.filter(t => t.priority === 'medium' && !t.completed).length;
  const lowPriorityTasks = tasks.filter(t => t.priority === 'low' && !t.completed).length;

  // Category breakdown
  const categoryStats = categories.map(cat => ({
    name: cat,
    total: tasks.filter(t => t.category === cat).length,
    completed: tasks.filter(t => t.category === cat && t.completed).length,
    pending: tasks.filter(t => t.category === cat && !t.completed).length
  })).filter(stat => stat.total > 0);

  // Time tracking stats
  const totalTimeSpent = tasks.reduce((acc, task) => acc + (task.timeSpent || 0), 0);
  const avgTimePerTask = completedTasks > 0 
    ? Math.round(tasks.filter(t => t.completed).reduce((acc, t) => acc + (t.timeSpent || 0), 0) / completedTasks)
    : 0;

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  // Overdue tasks
  const overdueTasks = tasks.filter(t => {
    if (!t.dueDate || t.completed) return false;
    return new Date(t.dueDate) < now;
  }).length;

  // Upcoming tasks (next 7 days)
  const upcomingTasks = tasks.filter(t => {
    if (!t.dueDate || t.completed) return false;
    const dueDate = new Date(t.dueDate);
    const hoursUntilDue = differenceInHours(dueDate, now);
    return hoursUntilDue > 0 && hoursUntilDue <= 168; // 7 days
  }).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          📊 Analytics Dashboard
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Comprehensive overview of your productivity and task management
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 rounded-xl shadow-xl p-6 text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl transform card-hover animate-scale-in">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8" />
            <span className="text-3xl font-bold">{completionRate}%</span>
          </div>
          <p className="text-sm text-blue-100">Completion Rate</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 via-green-600 to-emerald-600 rounded-xl shadow-xl p-6 text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl transform card-hover animate-scale-in" style={{animationDelay: '0.1s'}}>
          <div className="flex items-center justify-between mb-2">
            <Target className="w-8 h-8" />
            <span className="text-3xl font-bold">{completedTasks}</span>
          </div>
          <p className="text-sm text-green-100">Tasks Completed</p>
        </div>

        <div className="bg-gradient-to-br from-yellow-500 via-orange-500 to-orange-600 rounded-xl shadow-xl p-6 text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl transform card-hover animate-scale-in" style={{animationDelay: '0.2s'}}>
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8" />
            <span className="text-3xl font-bold">{pendingTasks}</span>
          </div>
          <p className="text-sm text-yellow-100">Tasks Pending</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 via-purple-600 to-pink-600 rounded-xl shadow-xl p-6 text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl transform card-hover animate-scale-in" style={{animationDelay: '0.3s'}}>
          <div className="flex items-center justify-between mb-2">
            <Activity className="w-8 h-8" />
            <span className="text-3xl font-bold">{totalTasks}</span>
          </div>
          <p className="text-sm text-purple-100">Total Tasks</p>
        </div>
      </div>

      {/* Time Period Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* This Week */}
        <div className="bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-2xl hover:scale-105 transform card-hover animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-primary-600" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              This Week
            </h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Tasks Created</span>
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                {thisWeekTasks.length}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Completed</span>
              <span className="text-2xl font-bold text-green-600">
                {thisWeekCompleted}
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full transition-all"
                style={{ 
                  width: `${thisWeekTasks.length > 0 ? (thisWeekCompleted / thisWeekTasks.length) * 100 : 0}%` 
                }}
              />
            </div>
          </div>
        </div>

        {/* This Month */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-primary-600" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              This Month
            </h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Tasks Created</span>
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                {thisMonthTasks.length}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Completed</span>
              <span className="text-2xl font-bold text-green-600">
                {thisMonthCompleted}
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full transition-all"
                style={{ 
                  width: `${thisMonthTasks.length > 0 ? (thisMonthCompleted / thisMonthTasks.length) * 100 : 0}%` 
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Priority & Time Tracking */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Priority Breakdown */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-primary-600" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Priority Breakdown (Pending)
            </h3>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-red-600 dark:text-red-400">🔴 High Priority</span>
                <span className="text-sm font-semibold">{highPriorityTasks}</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-red-500 h-2 rounded-full"
                  style={{ width: `${pendingTasks > 0 ? (highPriorityTasks / pendingTasks) * 100 : 0}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-yellow-600 dark:text-yellow-400">🟡 Medium Priority</span>
                <span className="text-sm font-semibold">{mediumPriorityTasks}</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-yellow-500 h-2 rounded-full"
                  style={{ width: `${pendingTasks > 0 ? (mediumPriorityTasks / pendingTasks) * 100 : 0}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-green-600 dark:text-green-400">🟢 Low Priority</span>
                <span className="text-sm font-semibold">{lowPriorityTasks}</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${pendingTasks > 0 ? (lowPriorityTasks / pendingTasks) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Time Tracking Stats */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-primary-600" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Time Tracking
            </h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <span className="text-gray-700 dark:text-gray-300">Total Time Spent</span>
              <span className="text-2xl font-bold text-blue-600">
                {formatTime(totalTimeSpent)}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <span className="text-gray-700 dark:text-gray-300">Avg Time per Task</span>
              <span className="text-2xl font-bold text-green-600">
                {formatTime(avgTimePerTask)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg text-center">
                <div className="text-2xl font-bold text-red-600">{overdueTasks}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Overdue</div>
              </div>
              <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg text-center">
                <div className="text-2xl font-bold text-yellow-600">{upcomingTasks}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Next 7 Days</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <div className="flex items-center gap-2 mb-4">
          <PieChart className="w-5 h-5 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Tasks by Category
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categoryStats.map(stat => (
            <div key={stat.name} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                {stat.name}
              </h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Total</span>
                  <span className="font-semibold">{stat.total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-600 dark:text-green-400">Completed</span>
                  <span className="font-semibold">{stat.completed}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-yellow-600 dark:text-yellow-400">Pending</span>
                  <span className="font-semibold">{stat.pending}</span>
                </div>
              </div>
              <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-primary-500 h-2 rounded-full"
                  style={{ width: `${(stat.completed / stat.total) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Productivity Insights */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-xl shadow-2xl p-6 text-white transition-all duration-300 hover:shadow-glow-lg hover:scale-[1.02] transform animate-scale-in">
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-6 h-6" />
          <h3 className="text-xl font-semibold">Productivity Insights</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-sm mb-1">Most Productive</div>
            <div className="text-2xl font-bold">
              {categoryStats.length > 0 
                ? categoryStats.reduce((prev, curr) => 
                    curr.completed > prev.completed ? curr : prev
                  ).name 
                : 'N/A'}
            </div>
            <div className="text-xs opacity-80">Category with most completions</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-sm mb-1">Focus Area</div>
            <div className="text-2xl font-bold">
              {highPriorityTasks > 0 ? 'High Priority' : 'On Track'}
            </div>
            <div className="text-xs opacity-80">
              {highPriorityTasks > 0 ? `${highPriorityTasks} urgent tasks` : 'No urgent tasks'}
            </div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-sm mb-1">Performance</div>
            <div className="text-2xl font-bold">
              {completionRate >= 80 ? 'Excellent' : completionRate >= 60 ? 'Good' : 'Needs Focus'}
            </div>
            <div className="text-xs opacity-80">{completionRate}% completion rate</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsDashboard;
