import React from 'react';
import { Activity } from '../types';
import { CheckCircle, Users, Trophy, Flame, Clock } from 'lucide-react';
import { format } from 'date-fns';

interface ActivityFeedProps {
  activities: Activity[];
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities }) => {
  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'assignment_completed':
        return CheckCircle;
      case 'group_joined':
        return Users;
      case 'achievement_unlocked':
        return Trophy;
      case 'streak_milestone':
        return Flame;
      default:
        return Clock;
    }
  };

  const getActivityColor = (type: Activity['type']) => {
    switch (type) {
      case 'assignment_completed':
        return 'text-green-600 bg-green-50';
      case 'group_joined':
        return 'text-blue-600 bg-blue-50';
      case 'achievement_unlocked':
        return 'text-yellow-600 bg-yellow-50';
      case 'streak_milestone':
        return 'text-orange-600 bg-orange-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Clock className="w-5 h-5" />
        Recent Activity
      </h3>
      
      {activities.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <Clock className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No recent activity</p>
          <p className="text-sm">Complete assignments to see your activity here!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {activities.slice(0, 10).map(activity => {
            const Icon = getActivityIcon(activity.type);
            const colorClass = getActivityColor(activity.type);
            
            return (
              <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${colorClass}`}>
                  <Icon className="w-4 h-4" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-gray-900">{activity.title}</p>
                    {activity.points > 0 && (
                      <span className="text-sm font-medium text-blue-600">
                        +{activity.points} pts
                      </span>
                    )}
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-1">{activity.description}</p>
                  
                  <p className="text-xs text-gray-500">
                    {format(activity.timestamp, 'MMM dd, h:mm a')}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ActivityFeed;
