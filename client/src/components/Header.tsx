import React from 'react';
import { User } from '../types';
import { Trophy, Flame, Star, User as UserIcon } from 'lucide-react';

interface HeaderProps {
  user: User | null;
}

const Header: React.FC<HeaderProps> = ({ user }) => {
  if (!user) return null;

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Schoova</h1>
              <p className="text-sm text-gray-500">Gamified School Productivity</p>
            </div>
          </div>

          {/* User Stats */}
          <div className="flex items-center gap-6">
            {/* Points */}
            <div className="flex items-center gap-2 bg-yellow-50 px-3 py-2 rounded-lg">
              <Trophy className="w-5 h-5 text-yellow-600" />
              <div>
                <div className="text-sm font-semibold text-yellow-800">{user.points}</div>
                <div className="text-xs text-yellow-600">Points</div>
              </div>
            </div>

            {/* Streak */}
            <div className="flex items-center gap-2 bg-orange-50 px-3 py-2 rounded-lg">
              <Flame className="w-5 h-5 text-orange-600" />
              <div>
                <div className="text-sm font-semibold text-orange-800">{user.streak}</div>
                <div className="text-xs text-orange-600">Day Streak</div>
              </div>
            </div>

            {/* Level */}
            <div className="flex items-center gap-2 bg-purple-50 px-3 py-2 rounded-lg">
              <Star className="w-5 h-5 text-purple-600" />
              <div>
                <div className="text-sm font-semibold text-purple-800">Level {user.level}</div>
                <div className="text-xs text-purple-600">Student</div>
              </div>
            </div>

            {/* User Info */}
            <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg">
              <UserIcon className="w-5 h-5 text-gray-600" />
              <div>
                <div className="text-sm font-semibold text-gray-800">{user.name}</div>
                <div className="text-xs text-gray-500">
                  {user.isGuest ? 'Guest User' : 'Registered User'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
