import React from 'react'
import { CheckCircle2, Circle, Clock, User } from 'lucide-react'

export const TaskItem = ({ task, variant = 'default' }) => {
  const getStatusIcon = () => {
    switch (task.status) {
      case 'done':
        return CheckCircle2
      case 'inProgress':
        return Clock
      case 'todo':
        return Circle
      default:
        return Circle
    }
  }

  const getStatusColor = () => {
    switch (task.status) {
      case 'done':
        return 'text-green-500'
      case 'inProgress':
        return 'text-yellow-500'
      case 'todo':
        return 'text-dark-text-secondary'
      default:
        return 'text-dark-text-secondary'
    }
  }

  const StatusIcon = getStatusIcon()

  return (
    <div className="flex items-start space-x-3 p-3 bg-dark-surface-alt rounded-lg hover:bg-dark-border transition-colors">
      <div className={`mt-0.5 ${getStatusColor()}`}>
        <StatusIcon className="w-4 h-4" />
      </div>
      
      <div className="flex-1 min-w-0">
        <h4 className={`text-sm font-medium ${task.status === 'done' ? 'line-through text-dark-text-secondary' : 'text-dark-text'}`}>
          {task.name}
        </h4>
        {task.description && (
          <p className="text-xs text-dark-text-secondary mt-1 line-clamp-2">
            {task.description}
          </p>
        )}
        
        <div className="flex items-center space-x-3 mt-2">
          {task.dueDate && (
            <span className="text-xs text-dark-text-secondary">
              Due {new Date(task.dueDate).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric' 
              })}
            </span>
          )}
          
          <div className="flex items-center space-x-1 text-dark-text-secondary">
            <User className="w-3 h-3" />
            <span className="text-xs">Assigned</span>
          </div>
        </div>
      </div>
    </div>
  )
}