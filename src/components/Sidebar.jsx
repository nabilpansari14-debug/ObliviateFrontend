import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Calendar, TrendingUp, Book, Settings, User, Trophy, Lightbulb, Target, Briefcase } from 'lucide-react';
import WorkspaceSelector from './WorkspaceSelector';

const Sidebar = ({ 
  workspaces,
  projects,
  selectedWorkspace,
  selectedProject,
  onSelectWorkspace,
  onSelectProject,
  onCreateWorkspace,
  onCreateProject
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/today', icon: Book, label: 'Today' },
    { path: '/week', icon: Calendar, label: 'This Week' },
    { path: '/calendar', icon: TrendingUp, label: 'Calendar' },
    { path: '/achievements', icon: Trophy, label: 'Achievements' },
    { path: '/learnings', icon: Lightbulb, label: 'Learnings' },
    { path: '/skills', icon: Target, label: 'Skills' },
  ];

  const manageItems = [
    { path: '/workspaces', icon: Briefcase, label: 'Workspaces' },
  ];

  const footerItems = [
    { path: '/settings', icon: Settings, label: 'Settings' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  const isActive = (path) => {
    if (path === '/today' && location.pathname === '/') return true;
    return location.pathname === path;
  };

  return (
    <aside className="w-64 bg-gradient-to-b from-stone-900 to-stone-700 text-stone-50 flex flex-col p-8 shadow-lg">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-12 pb-8 border-b border-stone-50/10">
        <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-red-600 rounded-xl flex items-center justify-center text-2xl font-bold shadow-lg shadow-amber-500/30">
          O
        </div>
        <span className="text-2xl font-semibold tracking-tight">Obliviate</span>
      </div>

      {/* Workspace/Project Selector */}
      <WorkspaceSelector
        workspaces={workspaces}
        projects={projects}
        selectedWorkspace={selectedWorkspace}
        selectedProject={selectedProject}
        onSelectWorkspace={onSelectWorkspace}
        onSelectProject={onSelectProject}
        onCreateWorkspace={onCreateWorkspace}
        onCreateProject={onCreateProject}
      />

      {/* Navigation Menu */}
      <nav className="flex-1 flex flex-col gap-2 mt-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-lg transition-all text-left text-sm font-medium ${
                active
                  ? 'bg-amber-500/15 text-amber-300'
                  : 'text-stone-300 hover:bg-stone-50/8 hover:text-stone-50'
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}

        {/* Manage Section */}
        <div className="mt-4 pt-4 border-t border-stone-50/10">
          <p className="px-4 text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">
            Manage
          </p>
          {manageItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-lg transition-all text-left text-sm font-medium ${
                  active
                    ? 'bg-amber-500/15 text-amber-300'
                    : 'text-stone-300 hover:bg-stone-50/8 hover:text-stone-50'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="mt-auto pt-8 border-t border-stone-50/10 flex flex-col gap-2">
        {footerItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-lg transition-all text-left text-sm font-medium ${
                active
                  ? 'bg-amber-500/15 text-amber-300'
                  : 'text-stone-300 hover:bg-stone-50/8 hover:text-stone-50'
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
};

export default Sidebar;

