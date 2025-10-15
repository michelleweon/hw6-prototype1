import React from 'react';
import { Assignment } from '../types';
import { Calendar, Clock, CheckCircle, Circle, Star, BookOpen } from 'lucide-react';
import { format, isAfter, isBefore, differenceInDays } from 'date-fns';

interface AssignmentCardProps {
  assignment: Assignment;
  showActions?: boolean;
  onComplete?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const AssignmentCard: React.FC<AssignmentCardProps> = ({ 
  assignment, 
  showActions = true, 
  onComplete,
  onEdit,
  onDelete 
}) => {
  const now = new Date();
  const isOverdue = !assignment.isCompleted && isBefore(assignment.dueDate, now);
  const daysUntilDue = differenceInDays(assignment.dueDate, now);
  
  const getDueDateColor = () => {
    if (assignment.isCompleted) return 'text-green-600';
    if (isOverdue) return 'text-red-600';
    if (daysUntilDue <= 1) return 'text-orange-600';
    if (daysUntilDue <= 3) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const getDueDateText = () => {
    if (assignment.isCompleted) return 'Completed';
    if (isOverdue) return `Overdue by ${Math.abs(daysUntilDue)} day${Math.abs(daysUntilDue) !== 1 ? 's' : ''}`;
    if (daysUntilDue === 0) return 'Due today';
    if (daysUntilDue === 1) return 'Due tomorrow';
    return `Due in ${daysUntilDue} days`;
  };

  const getPriorityColor = () => {
    if (assignment.isCompleted) return 'bg-green-100 text-green-800';
    if (isOverdue) return 'bg-red-100 text-red-800';
    if (daysUntilDue <= 1) return 'bg-orange-100 text-orange-800';
    if (daysUntilDue <= 3) return 'bg-yellow-100 text-yellow-800';
    return 'bg-gray-100 text-gray-800';
  };

  return (
    <div className={`card transition-all duration-200 hover:shadow-lg ${
      assignment.isCompleted ? 'opacity-75' : ''
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          {/* Header */}
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center gap-2">
              {assignment.isCompleted ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <Circle className="w-5 h-5 text-gray-400" />
              )}
              <h4 className={`font-semibold ${
                assignment.isCompleted ? 'line-through text-gray-500' : 'text-gray-900'
              }`}>
                {assignment.title}
              </h4>
            </div>
            
            {/* Points Badge */}
            <div className="flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium">
              <Star className="w-4 h-4" />
              {assignment.points}
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {assignment.description}
          </p>

          {/* Meta Information */}
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
            <div className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              {assignment.subject}
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {format(assignment.dueDate, 'MMM dd, yyyy')}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span className={getDueDateColor()}>
                {getDueDateText()}
              </span>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex items-center gap-2">
            <span className={`badge ${getPriorityColor()}`}>
              {assignment.isCompleted ? 'Completed' : 
               isOverdue ? 'Overdue' :
               daysUntilDue <= 1 ? 'Urgent' :
               daysUntilDue <= 3 ? 'Due Soon' : 'Upcoming'}
            </span>
            
            {assignment.groupId && (
              <span className="badge badge-info">
                Group Assignment
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        {showActions && (
          <div className="flex items-center gap-2 ml-4">
            {!assignment.isCompleted && onComplete && (
              <button
                onClick={() => onComplete(assignment.id)}
                className="btn btn-success text-sm"
              >
                <CheckCircle className="w-4 h-4" />
                Complete
              </button>
            )}
            
            {onEdit && (
              <button
                onClick={() => onEdit(assignment.id)}
                className="btn btn-secondary text-sm"
              >
                Edit
              </button>
            )}
            
            {onDelete && (
              <button
                onClick={() => onDelete(assignment.id)}
                className="btn btn-secondary text-sm text-red-600 hover:bg-red-50"
              >
                Delete
              </button>
            )}
          </div>
        )}
      </div>

      {/* Completion Info */}
      {assignment.isCompleted && assignment.completedAt && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="flex items-center gap-2 text-sm text-green-600">
            <CheckCircle className="w-4 h-4" />
            Completed on {format(assignment.completedAt, 'MMM dd, yyyy at h:mm a')}
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignmentCard;
