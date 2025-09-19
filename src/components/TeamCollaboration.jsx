import React, { useState } from 'react'
import { CollaboratorAvatar } from './CollaboratorAvatar'
import { 
  Users, 
  MessageCircle, 
  Video, 
  Share2, 
  Bell,
  Search,
  Plus,
  Clock,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react'

export const TeamCollaboration = ({ onViewChange }) => {
  const [activeTab, setActiveTab] = useState('activity')

  const collaborationData = {
    onlineMembers: [
      { name: 'Alex Chen', status: 'designing', lastActive: 'now' },
      { name: 'Sarah Kim', status: 'reviewing', lastActive: 'now' },
      { name: 'Mike Johnson', status: 'coding', lastActive: '5m ago' },
      { name: 'Lisa Wong', status: 'idle', lastActive: '1h ago' }
    ],
    recentActivity: [
      {
        id: '1',
        user: 'Sarah Kim',
        action: 'commented on mobile wireframes',
        time: '2 minutes ago',
        project: 'Mobile Banking App'
      },
      {
        id: '2',
        user: 'Mike Johnson',
        action: 'completed user research task',
        time: '15 minutes ago',
        project: 'E-commerce Platform'
      },
      {
        id: '3',
        user: 'Alex Chen',
        action: 'shared new design variations',
        time: '1 hour ago',
        project: 'Mobile Banking App'
      },
      {
        id: '4',
        user: 'Lisa Wong',
        action: 'started prototype testing',
        time: '2 hours ago',
        project: 'Healthcare Dashboard'
      }
    ],
    notifications: [
      {
        id: '1',
        type: 'comment',
        message: 'Sarah Kim commented on your design',
        time: '5m ago',
        urgent: false
      },
      {
        id: '2',
        type: 'deadline',
        message: 'Mobile Banking App deadline in 2 days',
        time: '1h ago',
        urgent: true
      },
      {
        id: '3',
        type: 'mention',
        message: 'You were mentioned in project discussion',
        time: '3h ago',
        urgent: false
      }
    ]
  }

  const tabs = [
    { id: 'activity', name: 'Activity', icon: Clock },
    { id: 'team', name: 'Team', icon: Users },
    { id: 'notifications', name: 'Notifications', icon: Bell }
  ]

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-h1 text-dark-text mb-2 flex items-center space-x-3">
          <Users className="w-8 h-8 text-primary" />
          <span>Team Collaboration</span>
        </h1>
        <p className="text-dark-text-secondary">
          Stay connected with your team, track activity, and collaborate in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Online Team Members */}
          <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-dark-text">Team Online</h3>
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            </div>
            
            <div className="space-y-3">
              {collaborationData.onlineMembers.map((member, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="relative">
                    <CollaboratorAvatar name={member.name} size="sm" />
                    <div className={`absolute -bottom-1 -right-1 w-3 h-3 border-2 border-dark-surface rounded-full ${
                      member.lastActive === 'now' ? 'bg-green-500' : 'bg-yellow-500'
                    }`}></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-dark-text truncate">{member.name}</p>
                    <p className="text-xs text-dark-text-secondary">{member.status}</p>
                  </div>
                  <button className="p-1 hover:bg-dark-surface-alt rounded">
                    <MessageCircle className="w-4 h-4 text-dark-text-secondary" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
            <h3 className="text-lg font-semibold text-dark-text mb-4">Quick Actions</h3>
            
            <div className="space-y-3">
              <button className="w-full flex items-center space-x-3 p-3 bg-primary hover:bg-blue-600 rounded-lg transition-colors">
                <Video className="w-4 h-4 text-white" />
                <span className="text-sm text-white">Start Video Call</span>
              </button>
              
              <button className="w-full flex items-center space-x-3 p-3 bg-dark-surface-alt hover:bg-dark-border rounded-lg transition-colors">
                <Share2 className="w-4 h-4 text-accent" />
                <span className="text-sm text-dark-text">Share Screen</span>
              </button>
              
              <button className="w-full flex items-center space-x-3 p-3 bg-dark-surface-alt hover:bg-dark-border rounded-lg transition-colors">
                <Plus className="w-4 h-4 text-primary" />
                <span className="text-sm text-dark-text">Invite Member</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Tabs */}
          <div className="border-b border-dark-border">
            <nav className="flex space-x-8">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-dark-text-secondary hover:text-dark-text hover:border-dark-border'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.name}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          {activeTab === 'activity' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-dark-text">Recent Activity</h2>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-dark-text-secondary" />
                  <input
                    type="text"
                    placeholder="Search activity..."
                    className="pl-10 pr-4 py-2 bg-dark-surface-alt border border-dark-border rounded-lg text-sm"
                  />
                </div>
              </div>

              <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
                <div className="space-y-4">
                  {collaborationData.recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-4 pb-4 border-b border-dark-border last:border-b-0 last:pb-0">
                      <CollaboratorAvatar name={activity.user} size="sm" />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-dark-text">{activity.user}</span>
                          <span className="text-dark-text-secondary">{activity.action}</span>
                        </div>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className="text-sm text-primary">{activity.project}</span>
                          <span className="text-sm text-dark-text-secondary">{activity.time}</span>
                        </div>
                      </div>
                      <button className="p-2 hover:bg-dark-surface-alt rounded-lg transition-colors">
                        <MessageCircle className="w-4 h-4 text-dark-text-secondary" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-dark-text">Team Members</h2>
                <button className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg">
                  <Plus className="w-4 h-4" />
                  <span>Invite Member</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {collaborationData.onlineMembers.map((member, index) => (
                  <div key={index} className="bg-dark-surface border border-dark-border rounded-lg p-6">
                    <div className="flex items-start space-x-4">
                      <div className="relative">
                        <CollaboratorAvatar name={member.name} size="lg" />
                        <div className={`absolute -bottom-1 -right-1 w-4 h-4 border-2 border-dark-surface rounded-full ${
                          member.lastActive === 'now' ? 'bg-green-500' : 'bg-yellow-500'
                        }`}></div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-dark-text">{member.name}</h3>
                        <p className="text-dark-text-secondary capitalize">{member.status}</p>
                        <p className="text-sm text-dark-text-secondary mt-1">Last active: {member.lastActive}</p>
                        <div className="flex items-center space-x-2 mt-4">
                          <button className="bg-primary text-white px-3 py-1 rounded text-sm">
                            Message
                          </button>
                          <button className="border border-dark-border text-dark-text px-3 py-1 rounded text-sm hover:bg-dark-surface-alt">
                            View Work
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-dark-text">Notifications</h2>

              <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
                <div className="space-y-4">
                  {collaborationData.notifications.map((notification) => (
                    <div key={notification.id} className={`flex items-start space-x-4 p-4 rounded-lg ${
                      notification.urgent ? 'bg-red-500/10 border border-red-500/20' : 'bg-dark-surface-alt'
                    }`}>
                      <div className={`p-2 rounded-lg ${
                        notification.urgent ? 'bg-red-500/20' : 'bg-primary/20'
                      }`}>
                        {notification.type === 'comment' && <MessageCircle className="w-4 h-4 text-primary" />}
                        {notification.type === 'deadline' && <AlertTriangle className="w-4 h-4 text-red-500" />}
                        {notification.type === 'mention' && <Bell className="w-4 h-4 text-primary" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-dark-text">{notification.message}</p>
                        <p className="text-sm text-dark-text-secondary mt-1">{notification.time}</p>
                      </div>
                      <button className="text-dark-text-secondary hover:text-dark-text">
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}