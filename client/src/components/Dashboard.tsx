import React from 'react';
import { User, Assignment, Activity } from '../types';
import AssignmentCard from './AssignmentCard';
import ActivityFeed from './ActivityFeed';
import ProgressChart from './ProgressChart';
import { Calendar, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { format, isAfter, isBefore, startOfWeek, endOfWeek } from 'date-fns';

interface DashboardProps {
  user: User | null;
  assignments: Assignment[];
  activities: Activity[];
}

const Dashboard: React.FC<DashboardProps> = ({ user, assignments, activities }) => {
  if (!user) return null;

  const now = new Date();
  const weekStart = startOfWeek(now);
  const weekEnd = endOfWeek(now);

  // Calculate stats
  const totalAssignments = assignments.length;
  const completedAssignments = assignments.filter(a => a.isCompleted).length;
  const pendingAssignments = assignments.filter(a => !a.isCompleted);
  const overdueAssignments = pendingAssignments.filter(a => isBefore(a.dueDate, now));
  const dueThisWeek = pendingAssignments.filter(a => 
    isAfter(a.dueDate, weekStart) && isBefore(a.dueDate, weekEnd)
  );

  const completionRate = totalAssignments > 0 ? (completedAssignments / totalAssignments) * 100 : 0;

  const stats = [
    {
      title: 'Total Assignments',
      value: totalAssignments,
      icon: Calendar,
      color: 'blue',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Completed',
      value: completedAssignments,
      icon: CheckCircle,
      color: 'green',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Due This Week',
      value: dueThisWeek.length,
      icon: Clock,
      color: 'orange',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600'
    },
    {
      title: 'Completion Rate',
      value: `${Math.round(completionRate)}%`,
      icon: TrendingUp,
      color: 'purple',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">
          Welcome back, {user.name}! 🎓
        </h2>
        <p className="text-blue-100">
          Keep up the great work! You're on a {user.streak}-day streak.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className={`${stat.bgColor} rounded-lg p-4`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className={`text-2xl font-bold ${stat.textColor}`}>{stat.value}</p>
                </div>
                <Icon className={`w-8 h-8 ${stat.textColor}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Assignments */}
        <div className="lg:col-span-2">
          <div className="card">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Recent Assignments
            </h3>
            <div className="space-y-3">
              {assignments.slice(0, 5).map(assignment => (
                <AssignmentCard
                  key={assignment.id}
                  assignment={assignment}
                  showActions={false}
                />
              ))}
              {assignments.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p>No assignments yet. Add your first assignment to get started!</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="lg:col-span-1">
          <ActivityFeed activities={activities} />
        </div>
      </div>

      {/* Progress Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Weekly Progress
        </h3>
        <ProgressChart assignments={assignments} />
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="btn btn-primary flex items-center justify-center gap-2">
            <Calendar className="w-5 h-5" />
            Add Assignment
          </button>
          <button className="btn btn-secondary flex items-center justify-center gap-2">
            <CheckCircle className="w-5 h-5" />
            Mark Complete
          </button>
          <button className="btn btn-secondary flex items-center justify-center gap-2">
            <TrendingUp className="w-5 h-5" />
            View Progress
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
