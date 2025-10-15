import React, { useState } from 'react';
import { LeaderboardEntry, User } from '../types';
import { Trophy, Medal, Award, Crown, TrendingUp, Calendar } from 'lucide-react';

interface LeaderboardProps {
  leaderboard: LeaderboardEntry[];
  user: User | null;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ leaderboard, user }) => {
  const [timeFilter, setTimeFilter] = useState<'all' | 'weekly' | 'monthly'>('all');

  // Mock data for demonstration
  const mockLeaderboard: LeaderboardEntry[] = [
    {
      user: {
        id: '1',
        name: 'Alex Johnson',
        isGuest: false,
        points: 1250,
        streak: 15,
        level: 8,
        achievements: [],
        joinDate: new Date()
      },
      totalPoints: 1250,
      rank: 1,
      weeklyPoints: 180,
      monthlyPoints: 450
    },
    {
      user: {
        id: '2',
        name: 'Sarah Chen',
        isGuest: false,
        points: 1180,
        streak: 12,
        level: 7,
        achievements: [],
        joinDate: new Date()
      },
      totalPoints: 1180,
      rank: 2,
      weeklyPoints: 165,
      monthlyPoints: 420
    },
    {
      user: {
        id: '3',
        name: 'Mike Rodriguez',
        isGuest: false,
        points: 1100,
        streak: 8,
        level: 6,
        achievements: [],
        joinDate: new Date()
      },
      totalPoints: 1100,
      rank: 3,
      weeklyPoints: 150,
      monthlyPoints: 380
    },
    {
      user: {
        id: '4',
        name: 'Emma Wilson',
        isGuest: false,
        points: 950,
        streak: 6,
        level: 5,
        achievements: [],
        joinDate: new Date()
      },
      totalPoints: 950,
      rank: 4,
      weeklyPoints: 120,
      monthlyPoints: 320
    },
    {
      user: {
        id: '5',
        name: 'David Kim',
        isGuest: false,
        points: 880,
        streak: 4,
        level: 4,
        achievements: [],
        joinDate: new Date()
      },
      totalPoints: 880,
      rank: 5,
      weeklyPoints: 100,
      monthlyPoints: 280
    }
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return Crown;
      case 2:
        return Medal;
      case 3:
        return Award;
      default:
        return Trophy;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'text-yellow-600 bg-yellow-50';
      case 2:
        return 'text-gray-600 bg-gray-50';
      case 3:
        return 'text-orange-600 bg-orange-50';
      default:
        return 'text-blue-600 bg-blue-50';
    }
  };

  const getDisplayPoints = (entry: LeaderboardEntry) => {
    switch (timeFilter) {
      case 'weekly':
        return entry.weeklyPoints;
      case 'monthly':
        return entry.monthlyPoints;
      default:
        return entry.totalPoints;
    }
  };

  const filteredLeaderboard = mockLeaderboard.sort((a, b) => {
    const aPoints = getDisplayPoints(a);
    const bPoints = getDisplayPoints(b);
    return bPoints - aPoints;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Leaderboard</h2>
          <p className="text-gray-600">See how you stack up against your classmates</p>
        </div>
      </div>

      {/* Time Filter */}
      <div className="card">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-gray-700">Time Period:</span>
          <div className="flex gap-2">
            {[
              { key: 'all', label: 'All Time', icon: Trophy },
              { key: 'weekly', label: 'This Week', icon: Calendar },
              { key: 'monthly', label: 'This Month', icon: TrendingUp }
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setTimeFilter(key as any)}
                className={`btn flex items-center gap-2 ${
                  timeFilter === key ? 'btn-primary' : 'btn-secondary'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="space-y-3">
        {filteredLeaderboard.map((entry, index) => {
          const RankIcon = getRankIcon(entry.rank);
          const colorClass = getRankColor(entry.rank);
          const displayPoints = getDisplayPoints(entry);
          const isCurrentUser = user && entry.user.id === user.id;

          return (
            <div
              key={entry.user.id}
              className={`card transition-all duration-200 hover:shadow-lg ${
                isCurrentUser ? 'ring-2 ring-blue-500 bg-blue-50' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {/* Rank */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${colorClass}`}>
                    <RankIcon className="w-6 h-6" />
                  </div>

                  {/* User Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{entry.user.name}</h3>
                      {isCurrentUser && (
                        <span className="badge badge-info text-xs">You</span>
                      )}
                      <span className="text-sm text-gray-500">Level {entry.user.level}</span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{displayPoints} points</span>
                      <span>{entry.user.streak} day streak</span>
                      {entry.user.achievements.length > 0 && (
                        <span>{entry.user.achievements.length} achievements</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Points Display */}
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">{displayPoints}</div>
                  <div className="text-sm text-gray-500">
                    {timeFilter === 'all' ? 'Total' : 
                     timeFilter === 'weekly' ? 'This Week' : 'This Month'}
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-3">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      entry.rank === 1 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' :
                      entry.rank === 2 ? 'bg-gradient-to-r from-gray-400 to-gray-600' :
                      entry.rank === 3 ? 'bg-gradient-to-r from-orange-400 to-orange-600' :
                      'bg-gradient-to-r from-blue-400 to-blue-600'
                    }`}
                    style={{
                      width: `${Math.min((displayPoints / Math.max(...filteredLeaderboard.map(e => getDisplayPoints(e)))) * 100, 100)}%`
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Current User Stats */}
      {user && (
        <div className="card bg-gradient-to-r from-blue-500 to-purple-600 text-white">
          <h3 className="text-lg font-semibold mb-4">Your Performance</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{user.points}</div>
              <div className="text-sm text-blue-100">Total Points</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{user.streak}</div>
              <div className="text-sm text-blue-100">Day Streak</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">Level {user.level}</div>
              <div className="text-sm text-blue-100">Current Level</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;
