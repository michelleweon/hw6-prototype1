import React, { useState } from 'react';
import { Group, User } from '../types';
import { Users, Plus, UserPlus, Calendar, Trophy, BookOpen } from 'lucide-react';

interface GroupManagementProps {
  groups: Group[];
  user: User | null;
  onCreateGroup: (group: Omit<Group, 'id' | 'createdAt' | 'totalPoints'>) => void;
  onJoinGroup: (groupId: string) => void;
}

const GroupManagement: React.FC<GroupManagementProps> = ({ 
  groups, 
  user, 
  onCreateGroup, 
  onJoinGroup 
}) => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showJoinForm, setShowJoinForm] = useState(false);
  const [joinGroupId, setJoinGroupId] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      alert('Please enter a group name');
      return;
    }

    if (!user) return;

    const newGroup: Omit<Group, 'id' | 'createdAt' | 'totalPoints'> = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      members: [user],
      assignments: [],
      createdBy: user.id
    };

    onCreateGroup(newGroup);
    setFormData({ name: '', description: '' });
    setShowCreateForm(false);
  };

  const handleJoinGroup = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!joinGroupId.trim()) {
      alert('Please enter a group ID');
      return;
    }

    onJoinGroup(joinGroupId.trim());
    setJoinGroupId('');
    setShowJoinForm(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Study Groups</h2>
          <p className="text-gray-600">Collaborate with classmates and track group progress</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowJoinForm(!showJoinForm)}
            className="btn btn-secondary flex items-center gap-2"
          >
            <UserPlus className="w-5 h-5" />
            Join Group
          </button>
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="btn btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Create Group
          </button>
        </div>
      </div>

      {/* Create Group Form */}
      {showCreateForm && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Create New Study Group</h3>
          <form onSubmit={handleCreateGroup} className="space-y-4">
            <div className="form-group">
              <label className="form-label">Group Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="form-input"
                placeholder="e.g., CS1060 Study Group"
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="form-textarea"
                placeholder="Describe the group's purpose and goals..."
                rows={3}
              />
            </div>

            <div className="flex gap-3">
              <button type="submit" className="btn btn-primary">
                Create Group
              </button>
              <button 
                type="button" 
                onClick={() => setShowCreateForm(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Join Group Form */}
      {showJoinForm && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Join Existing Group</h3>
          <form onSubmit={handleJoinGroup} className="space-y-4">
            <div className="form-group">
              <label className="form-label">Group ID *</label>
              <input
                type="text"
                value={joinGroupId}
                onChange={(e) => setJoinGroupId(e.target.value)}
                className="form-input"
                placeholder="Enter the group ID provided by your classmate"
                required
              />
              <p className="text-sm text-gray-500 mt-1">
                Ask your classmate for the group ID to join their study group
              </p>
            </div>

            <div className="flex gap-3">
              <button type="submit" className="btn btn-primary">
                Join Group
              </button>
              <button 
                type="button" 
                onClick={() => setShowJoinForm(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Groups List */}
      <div className="space-y-4">
        {groups.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-gray-400 mb-4">
              <Users className="w-12 h-12 mx-auto mb-3" />
              <p className="text-lg font-medium">No study groups yet</p>
              <p className="text-sm">Create a new group or join an existing one to get started</p>
            </div>
          </div>
        ) : (
          groups.map(group => (
            <div key={group.id} className="card">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{group.name}</h3>
                    <span className="badge badge-info">ID: {group.id}</span>
                  </div>
                  
                  {group.description && (
                    <p className="text-gray-600 mb-3">{group.description}</p>
                  )}

                  <div className="flex items-center gap-6 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {group.members.length} member{group.members.length !== 1 ? 's' : ''}
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      {group.assignments.length} assignment{group.assignments.length !== 1 ? 's' : ''}
                    </div>
                    <div className="flex items-center gap-1">
                      <Trophy className="w-4 h-4" />
                      {group.totalPoints} points
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      Created {new Date(group.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  {/* Members */}
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-700">Members:</span>
                    <div className="flex -space-x-2">
                      {group.members.slice(0, 5).map((member, index) => (
                        <div
                          key={member.id}
                          className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-semibold border-2 border-white"
                          title={member.name}
                        >
                          {member.name.charAt(0).toUpperCase()}
                        </div>
                      ))}
                      {group.members.length > 5 && (
                        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 text-xs font-semibold border-2 border-white">
                          +{group.members.length - 5}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 ml-4">
                  <button className="btn btn-secondary text-sm">
                    View Details
                  </button>
                  {group.createdBy === user?.id && (
                    <button className="btn btn-secondary text-sm">
                      Manage
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default GroupManagement;
