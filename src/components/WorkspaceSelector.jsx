import React, { useState } from 'react';
import { ChevronDown, Plus, Briefcase, FolderOpen } from 'lucide-react';

const WORKSPACE_ICONS = {
  company: '🏢',
  personal: '👤',
  freelance: '💼',
  startup: '🚀',
};

const WorkspaceSelector = ({ 
  workspaces = [], 
  projects = [],
  selectedWorkspace, 
  selectedProject,
  onSelectWorkspace,
  onSelectProject,
  onCreateWorkspace,
  onCreateProject 
}) => {
  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);
  const [isProjectOpen, setIsProjectOpen] = useState(false);

  return (
    <div className="space-y-2 py-4">
      {/* Workspace Selector */}
      <div className="relative">
        <button
          onClick={() => setIsWorkspaceOpen(!isWorkspaceOpen)}
          className="w-full flex items-center justify-between px-4 py-3 bg-stone-800/50 rounded-lg hover:bg-stone-800 transition-colors"
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">
              {selectedWorkspace ? WORKSPACE_ICONS[selectedWorkspace.workspace_type] : '🏢'}
            </span>
            <span className="text-sm font-medium text-stone-100 truncate">
              {selectedWorkspace?.name || 'Select Workspace'}
            </span>
          </div>
          <ChevronDown
            size={16}
            className={`text-stone-400 transition-transform ${isWorkspaceOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {/* Workspace Dropdown */}
        {isWorkspaceOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-stone-800 rounded-lg shadow-xl border border-stone-700 z-50 max-h-64 overflow-y-auto">
            {workspaces.map((workspace) => (
              <button
                key={workspace.id}
                onClick={() => {
                  onSelectWorkspace(workspace);
                  setIsWorkspaceOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-4 py-3 text-left hover:bg-stone-700 transition-colors ${
                  selectedWorkspace?.id === workspace.id ? 'bg-stone-700' : ''
                }`}
              >
                <span className="text-lg">{WORKSPACE_ICONS[workspace.workspace_type]}</span>
                <span className="text-sm text-stone-100 truncate">{workspace.name}</span>
              </button>
            ))}
            <button
              onClick={() => {
                onCreateWorkspace();
                setIsWorkspaceOpen(false);
              }}
              className="w-full flex items-center gap-2 px-4 py-3 text-left border-t border-stone-700 hover:bg-stone-700 transition-colors text-amber-400"
            >
              <Plus size={16} />
              <span className="text-sm font-medium">New Workspace</span>
            </button>
          </div>
        )}
      </div>

      {/* Project Selector */}
      {selectedWorkspace && (
        <div className="relative">
          <button
            onClick={() => setIsProjectOpen(!isProjectOpen)}
            className="w-full flex items-center justify-between px-4 py-3 bg-stone-800/30 rounded-lg hover:bg-stone-800/50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <FolderOpen size={16} className="text-stone-400" />
              <span className="text-sm font-medium text-stone-300 truncate">
                {selectedProject?.name || 'All Projects'}
              </span>
            </div>
            <ChevronDown
              size={16}
              className={`text-stone-400 transition-transform ${isProjectOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {/* Project Dropdown */}
          {isProjectOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-stone-800 rounded-lg shadow-xl border border-stone-700 z-50 max-h-64 overflow-y-auto">
              <button
                onClick={() => {
                  onSelectProject(null);
                  setIsProjectOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-4 py-3 text-left hover:bg-stone-700 transition-colors ${
                  !selectedProject ? 'bg-stone-700' : ''
                }`}
              >
                <FolderOpen size={16} className="text-stone-400" />
                <span className="text-sm text-stone-100">All Projects</span>
              </button>
              {projects
                .filter((p) => p.workspace_id === selectedWorkspace.id)
                .map((project) => (
                  <button
                    key={project.id}
                    onClick={() => {
                      onSelectProject(project);
                      setIsProjectOpen(false);
                    }}
                    className={`w-full flex items-center gap-2 px-4 py-3 text-left hover:bg-stone-700 transition-colors ${
                      selectedProject?.id === project.id ? 'bg-stone-700' : ''
                    }`}
                  >
                    <FolderOpen size={16} className="text-stone-400" />
                    <span className="text-sm text-stone-100 truncate">{project.name}</span>
                  </button>
                ))}
              <button
                onClick={() => {
                  onCreateProject();
                  setIsProjectOpen(false);
                }}
                className="w-full flex items-center gap-2 px-4 py-3 text-left border-t border-stone-700 hover:bg-stone-700 transition-colors text-amber-400"
              >
                <Plus size={16} />
                <span className="text-sm font-medium">New Project</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default WorkspaceSelector;

