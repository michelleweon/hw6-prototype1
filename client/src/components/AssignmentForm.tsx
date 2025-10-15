import React, { useState } from 'react';
import { Assignment } from '../types';
import AssignmentCard from './AssignmentCard';
import { Plus, Filter, Search } from 'lucide-react';

interface AssignmentFormProps {
  onSubmit: (assignment: Omit<Assignment, 'id' | 'createdAt'>) => void;
  assignments: Assignment[];
  onComplete: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const AssignmentForm: React.FC<AssignmentFormProps> = ({ 
  onSubmit, 
  assignments, 
  onComplete,
  onEdit,
  onDelete 
}) => {
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'completed'>('all');
  const [filterSubject, setFilterSubject] = useState('all');
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    subject: '',
    dueDate: '',
    points: 50,
    groupId: ''
  });

  const subjects = [
    'Mathematics', 'English', 'Science', 'History', 'Art', 'Music', 
    'Physical Education', 'Computer Science', 'Foreign Language', 'Other'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.subject || !formData.dueDate) {
      alert('Please fill in all required fields');
      return;
    }

    const assignment: Omit<Assignment, 'id' | 'createdAt'> = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      subject: formData.subject,
      dueDate: new Date(formData.dueDate),
      points: formData.points,
      isCompleted: false,
      userId: 'guest-1', // This would come from current user context
      groupId: formData.groupId || undefined
    };

    onSubmit(assignment);
    setFormData({
      title: '',
      description: '',
      subject: '',
      dueDate: '',
      points: 50,
      groupId: ''
    });
    setShowForm(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'points' ? parseInt(value) || 0 : value
    }));
  };

  // Filter assignments
  const filteredAssignments = assignments.filter(assignment => {
    const matchesSearch = assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.subject.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'completed' && assignment.isCompleted) ||
                         (filterStatus === 'pending' && !assignment.isCompleted);
    
    const matchesSubject = filterSubject === 'all' || assignment.subject === filterSubject;
    
    return matchesSearch && matchesStatus && matchesSubject;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Assignments</h2>
          <p className="text-gray-600">Manage your academic tasks and track progress</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Assignment
        </button>
      </div>

      {/* Add Assignment Form */}
      {showForm && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Add New Assignment</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="e.g., Math Homework - Chapter 5"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Subject *</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                >
                  <option value="">Select a subject</option>
                  {subjects.map(subject => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="form-textarea"
                placeholder="Describe the assignment requirements..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="form-group">
                <label className="form-label">Due Date *</label>
                <input
                  type="datetime-local"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Points</label>
                <input
                  type="number"
                  name="points"
                  value={formData.points}
                  onChange={handleInputChange}
                  className="form-input"
                  min="1"
                  max="1000"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Group ID (Optional)</label>
                <input
                  type="text"
                  name="groupId"
                  value={formData.groupId}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Enter group ID if applicable"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button type="submit" className="btn btn-primary">
                Add Assignment
              </button>
              <button 
                type="button" 
                onClick={() => setShowForm(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filters */}
      <div className="card">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search assignments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input w-64"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="form-input"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          
          <select
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
            className="form-input"
          >
            <option value="all">All Subjects</option>
            {subjects.map(subject => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Assignments List */}
      <div className="space-y-4">
        {filteredAssignments.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-gray-400 mb-4">
              <Plus className="w-12 h-12 mx-auto mb-3" />
              <p className="text-lg font-medium">No assignments found</p>
              <p className="text-sm">Try adjusting your filters or add a new assignment</p>
            </div>
          </div>
        ) : (
          filteredAssignments.map(assignment => (
            <AssignmentCard
              key={assignment.id}
              assignment={assignment}
              onComplete={onComplete}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default AssignmentForm;
