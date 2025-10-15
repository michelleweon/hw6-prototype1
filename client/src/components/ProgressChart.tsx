import React from 'react';
import { Assignment } from '../types';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isWithinInterval } from 'date-fns';

interface ProgressChartProps {
  assignments: Assignment[];
}

const ProgressChart: React.FC<ProgressChartProps> = ({ assignments }) => {
  const now = new Date();
  const weekStart = startOfWeek(now);
  const weekEnd = endOfWeek(now);
  
  // Get all days of the current week
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });
  
  // Calculate daily completion data
  const dailyData = weekDays.map(day => {
    const dayStart = new Date(day);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(day);
    dayEnd.setHours(23, 59, 59, 999);
    
    const completedOnDay = assignments.filter(assignment => 
      assignment.isCompleted && 
      assignment.completedAt &&
      isWithinInterval(assignment.completedAt, { start: dayStart, end: dayEnd })
    );
    
    const pointsEarned = completedOnDay.reduce((sum, assignment) => sum + assignment.points, 0);
    
    return {
      day,
      completed: completedOnDay.length,
      points: pointsEarned,
      isToday: format(day, 'yyyy-MM-dd') === format(now, 'yyyy-MM-dd')
    };
  });

  const maxCompleted = Math.max(...dailyData.map(d => d.completed), 1);
  const maxPoints = Math.max(...dailyData.map(d => d.points), 1);

  return (
    <div className="space-y-4">
      {/* Chart */}
      <div className="flex items-end justify-between h-32 gap-2">
        {dailyData.map((data, index) => (
          <div key={index} className="flex-1 flex flex-col items-center">
            {/* Bar Chart */}
            <div className="w-full flex flex-col justify-end h-24 mb-2">
              <div className="w-full bg-gray-200 rounded-t-sm relative">
                <div 
                  className="bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-sm transition-all duration-500"
                  style={{ 
                    height: `${(data.completed / maxCompleted) * 100}%`,
                    minHeight: data.completed > 0 ? '4px' : '0px'
                  }}
                />
                {data.points > 0 && (
                  <div 
                    className="bg-gradient-to-t from-green-500 to-green-400 rounded-t-sm absolute bottom-0 w-full"
                    style={{ 
                      height: `${(data.points / maxPoints) * 50}%`,
                      minHeight: data.points > 0 ? '2px' : '0px'
                    }}
                  />
                )}
              </div>
            </div>
            
            {/* Day Label */}
            <div className={`text-xs font-medium ${
              data.isToday ? 'text-blue-600' : 'text-gray-500'
            }`}>
              {format(data.day, 'EEE')}
            </div>
            
            {/* Day Number */}
            <div className={`text-xs ${
              data.isToday ? 'text-blue-600 font-semibold' : 'text-gray-400'
            }`}>
              {format(data.day, 'd')}
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-sm"></div>
          <span className="text-gray-600">Assignments Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
          <span className="text-gray-600">Points Earned</span>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">
            {dailyData.reduce((sum, d) => sum + d.completed, 0)}
          </div>
          <div className="text-sm text-gray-600">This Week</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">
            {dailyData.reduce((sum, d) => sum + d.points, 0)}
          </div>
          <div className="text-sm text-gray-600">Points Earned</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-600">
            {Math.round((dailyData.filter(d => d.completed > 0).length / 7) * 100)}%
          </div>
          <div className="text-sm text-gray-600">Active Days</div>
        </div>
      </div>
    </div>
  );
};

export default ProgressChart;
