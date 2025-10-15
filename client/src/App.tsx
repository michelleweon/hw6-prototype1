import React, { useState, useEffect } from 'react';
import { User, Assignment, Group, Activity, LeaderboardEntry } from './types';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import AssignmentForm from './components/AssignmentForm';
import GroupManagement from './components/GroupManagement';
import Leaderboard from './components/Leaderboard';
import { BookOpen, Users, Trophy, Plus } from 'lucide-react';

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'assignments' | 'groups' | 'leaderboard'>('dashboard');

  // Initialize guest user
  useEffect(() => {
    const guestUser: User = {
      id: 'guest-1',
      name: 'Guest User',
      isGuest: true,
      points: 0,
      streak: 0,
      level: 1,
      achievements: [],
      joinDate: new Date()
    };
    setCurrentUser(guestUser);
    
    // Initialize with some sample data
    const sampleAssignments: Assignment[] = [
      {
        id: '1',
        title: 'Math Homework - Chapter 5',
        description: 'Complete exercises 1-20 on quadratic equations',
        subject: 'Mathematics',
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
        points: 50,
        isCompleted: false,
        userId: 'guest-1',
        createdAt: new Date()
      },
      {
        id: '2',
        title: 'History Essay',
        description: 'Write a 1000-word essay on the causes of World War I',
        subject: 'History',
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        points: 100,
        isCompleted: true,
        completedAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
        userId: 'guest-1',
        createdAt: new Date()
      }
    ];
    
    setAssignments(sampleAssignments);
    
    // Update user points based on completed assignments
    const completedPoints = sampleAssignments
      .filter(a => a.isCompleted)
      .reduce((sum, a) => sum + a.points, 0);
    
    setCurrentUser(prev => prev ? { ...prev, points: completedPoints } : null);
  }, []);

  const addAssignment = (assignment: Omit<Assignment, 'id' | 'createdAt'>) => {
    const newAssignment: Assignment = {
      ...assignment,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    setAssignments(prev => [...prev, newAssignment]);
  };

  const completeAssignment = (assignmentId: string) => {
    setAssignments(prev => prev.map(assignment => {
      if (assignment.id === assignmentId && !assignment.isCompleted) {
        const completedAssignment = {
          ...assignment,
          isCompleted: true,
          completedAt: new Date()
        };
        
        // Update user points
        setCurrentUser(prevUser => prevUser ? {
          ...prevUser,
          points: prevUser.points + assignment.points,
          streak: prevUser.streak + 1
        } : null);
        
        // Add activity
        const activity: Activity = {
          id: Date.now().toString(),
          type: 'assignment_completed',
          title: 'Assignment Completed!',
          description: `Completed "${assignment.title}"`,
          points: assignment.points,
          timestamp: new Date(),
          userId: currentUser?.id || ''
        };
        setActivities(prev => [activity, ...prev]);
        
        return completedAssignment;
      }
      return assignment;
    }));
  };

  const createGroup = (group: Omit<Group, 'id' | 'createdAt' | 'totalPoints'>) => {
    const newGroup: Group = {
      ...group,
      id: Date.now().toString(),
      createdAt: new Date(),
      totalPoints: 0
    };
    setGroups(prev => [...prev, newGroup]);
  };

  const joinGroup = (groupId: string) => {
    if (currentUser) {
      setGroups(prev => prev.map(group => {
        if (group.id === groupId && !group.members.find(m => m.id === currentUser.id)) {
          return {
            ...group,
            members: [...group.members, currentUser]
          };
        }
        return group;
      }));
    }
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BookOpen },
    { id: 'assignments', label: 'Assignments', icon: Plus },
    { id: 'groups', label: 'Groups', icon: Users },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy }
  ] as const;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={currentUser} />
      
      <div className="container mx-auto px-4 py-6">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`btn flex items-center gap-2 ${
                  activeTab === tab.id 
                    ? 'btn-primary' 
                    : 'btn-secondary'
                }`}
              >
                <Icon size={20} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === 'dashboard' && (
          <Dashboard 
            user={currentUser}
            assignments={assignments}
            activities={activities}
          />
        )}
        
        {activeTab === 'assignments' && (
          <AssignmentForm 
            onSubmit={addAssignment}
            assignments={assignments}
            onComplete={completeAssignment}
          />
        )}
        
        {activeTab === 'groups' && (
          <GroupManagement 
            groups={groups}
            user={currentUser}
            onCreateGroup={createGroup}
            onJoinGroup={joinGroup}
          />
        )}
        
        {activeTab === 'leaderboard' && (
          <Leaderboard 
            leaderboard={leaderboard}
            user={currentUser}
          />
        )}
      </div>
    </div>
  );
}

export default App;
