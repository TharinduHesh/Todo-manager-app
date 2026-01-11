import { Play, Pause, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';

function TimeTracker({ task, onUpdateTime }) {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(task.timeSpent || 0);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setElapsedTime(prev => {
          const newTime = prev + 1;
          onUpdateTime(task.id, newTime);
          return newTime;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, task.id, onUpdateTime]);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hrs > 0) {
      return `${hrs}h ${mins}m ${secs}s`;
    }
    if (mins > 0) {
      return `${mins}m ${secs}s`;
    }
    return `${secs}s`;
  };

  return (
    <div className="flex items-center gap-2 mt-2">
      <button
        onClick={() => setIsRunning(!isRunning)}
        className={`p-2 rounded-lg transition-colors ${
          isRunning
            ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
            : 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
        }`}
      >
        {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
      </button>
      <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
        <Clock className="w-4 h-4" />
        <span className="font-mono">{formatTime(elapsedTime)}</span>
      </div>
    </div>
  );
}

export default TimeTracker;
