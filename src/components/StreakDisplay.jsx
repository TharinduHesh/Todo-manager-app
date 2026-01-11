import { Flame, Trophy, Calendar } from 'lucide-react';
import { calculateStreak } from '../utils/smartFeatures';

function StreakDisplay({ tasks }) {
  const streakData = calculateStreak(tasks);
  const { currentStreak, longestStreak, lastCompletionDate } = streakData;

  return (
    <div className="bg-gradient-to-br from-orange-500 via-red-500 to-pink-600 rounded-xl shadow-2xl p-6 text-white transition-all duration-300 hover:shadow-glow-lg hover:scale-105 transform animate-scale-in">
      <div className="flex items-center gap-2 mb-4">
        <Flame className="w-6 h-6" />
        <h3 className="text-xl font-bold">Your Streak</h3>
      </div>

      {/* Current Streak */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Flame className="w-12 h-12 animate-float" />
          <span className="text-5xl font-bold">{currentStreak}</span>
        </div>
        <p className="text-orange-100 text-sm">
          {currentStreak === 1 ? 'day streak' : 'days streak'}
        </p>
      </div>

      {/* Stats */}
      <div className="space-y-3 border-t border-orange-400 pt-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            <span className="text-sm">Longest Streak</span>
          </div>
          <span className="font-bold">{longestStreak} days</span>
        </div>

        {lastCompletionDate && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span className="text-sm">Last Completion</span>
            </div>
            <span className="font-bold text-sm">{lastCompletionDate}</span>
          </div>
        )}
      </div>

      {/* Motivation Message */}
      <div className="mt-4 p-3 bg-white/20 rounded-lg">
        <p className="text-sm text-center">
          {currentStreak === 0 && "Complete a task today to start your streak!"}
          {currentStreak === 1 && "Great start! Keep it going tomorrow!"}
          {currentStreak >= 2 && currentStreak < 7 && "You're on fire! 🔥"}
          {currentStreak >= 7 && currentStreak < 30 && "Amazing consistency! Keep pushing!"}
          {currentStreak >= 30 && "You're a productivity legend! 🏆"}
        </p>
      </div>
    </div>
  );
}

export default StreakDisplay;
