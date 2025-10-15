export interface User {
  id: string;
  name: string;
  email?: string;
  isGuest: boolean;
  points: number;
  streak: number;
  level: number;
  achievements: Achievement[];
  joinDate: Date;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  subject: string;
  dueDate: Date;
  points: number;
  isCompleted: boolean;
  completedAt?: Date;
  userId: string;
  groupId?: string;
  createdAt: Date;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  members: User[];
  assignments: Assignment[];
  totalPoints: number;
  createdAt: Date;
  createdBy: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  points: number;
  unlockedAt: Date;
}

export interface Activity {
  id: string;
  type: 'assignment_completed' | 'group_joined' | 'achievement_unlocked' | 'streak_milestone';
  title: string;
  description: string;
  points: number;
  timestamp: Date;
  userId: string;
}

export interface LeaderboardEntry {
  user: User;
  totalPoints: number;
  rank: number;
  weeklyPoints: number;
  monthlyPoints: number;
}
