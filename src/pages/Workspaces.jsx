import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Plus, Edit, Trash2, FolderOpen } from 'lucide-react';
import WorkspaceModal from '../components/modals/WorkspaceModal';
import ProjectModal from '../components/modals/ProjectModal';

const WORKSPACE_ICONS = {
  company: '🏢',
  personal: '👤',
  freelance: '💼',
  startup: '🚀',
};

const Workspaces = () => {
  const {
    workspaces = [],
    projects = [],
    onCreateWorkspace,
    onUpdateWorkspace,
    onDeleteWorkspace,
    onCreateProject,
    onDeleteProject,
  } = useOutletContext();
  const [showWorkspaceModal, setShowWorkspaceModal] = useState(false);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [selectedWorkspace, setSelectedWorkspace] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleEditWorkspace = (workspace) => {
    setSelectedWorkspace(workspace);
    setShowWorkspaceModal(true);
  };

  const handleCreateProject = (workspace) => {
    setSelectedWorkspace(workspace);
    setSelectedProject(null);
    setShowProjectModal(true);
  };

  const getProjectsForWorkspace = (workspaceId) => {
    return projects.filter((p) => p.workspace_id === workspaceId);
  };

  return (
    <>
      <header className="flex justify-between items-center px-12 py-8 bg-white border-b border-stone-200">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-semibold text-stone-900 tracking-tight">Workspaces</h1>
          <p className="text-sm text-stone-500 font-medium">Manage your career contexts</p>
        </div>
        <button
          onClick={() => {
            setSelectedWorkspace(null);
            setShowWorkspaceModal(true);
          }}
          className="flex items-center gap-2 px-6 py-3.5 bg-stone-900 text-white rounded-lg text-sm font-semibold hover:bg-stone-800 hover:-translate-y-0.5 hover:shadow-lg transition-all shadow-md"
        >
          <Plus size={18} />
          <span>New Workspace</span>
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-12">
        <div className="max-w-6xl mx-auto">
          {workspaces.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="text-6xl mb-6 opacity-60">🏢</div>
              <h3 className="text-xl font-semibold text-stone-900 mb-2">No workspaces yet</h3>
              <p className="text-stone-500 mb-8 max-w-md">
                Create your first workspace to start organizing your professional journey
              </p>
              <button
                onClick={() => setShowWorkspaceModal(true)}
                className="flex items-center gap-2 px-6 py-3.5 bg-stone-900 text-white rounded-lg text-sm font-semibold hover:bg-stone-800 transition-colors"
              >
                <Plus size={18} />
                Create Workspace
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {workspaces.map((workspace) => (
                <div
                  key={workspace.id}
                  className="bg-white rounded-2xl p-8 shadow-sm border border-stone-100 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{WORKSPACE_ICONS[workspace.workspace_type]}</div>
                      <div>
                        <h3 className="text-xl font-semibold text-stone-900">{workspace.name}</h3>
                        <p className="text-sm text-stone-500 capitalize">{workspace.workspace_type}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditWorkspace(workspace)}
                        className="p-2 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => onDeleteWorkspace(workspace.id)}
                        className="p-2 text-stone-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Projects */}
                  <div className="border-t border-stone-100 pt-6">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="text-sm font-semibold text-stone-700 flex items-center gap-2">
                        <FolderOpen size={16} />
                        Projects ({getProjectsForWorkspace(workspace.id).length})
                      </h4>
                      <button
                        onClick={() => handleCreateProject(workspace)}
                        className="text-sm font-medium text-amber-600 hover:text-amber-700 transition-colors"
                      >
                        + Add Project
                      </button>
                    </div>

                    {getProjectsForWorkspace(workspace.id).length === 0 ? (
                      <p className="text-sm text-stone-400 italic py-4">No projects yet</p>
                    ) : (
                      <div className="grid grid-cols-3 gap-3">
                        {getProjectsForWorkspace(workspace.id).map((project) => (
                          <div
                            key={project.id}
                            className="flex items-center justify-between p-4 bg-stone-50 rounded-lg hover:bg-stone-100 transition-colors group"
                          >
                            <div className="flex items-center gap-2 flex-1 min-w-0">
                              <FolderOpen size={16} className="text-stone-400 flex-shrink-0" />
                              <span className="text-sm font-medium text-stone-900 truncate">
                                {project.name}
                              </span>
                            </div>
                            <button
                              onClick={() => onDeleteProject(project.id)}
                              className="opacity-0 group-hover:opacity-100 p-1 text-stone-400 hover:text-red-600 transition-all"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <WorkspaceModal
        isOpen={showWorkspaceModal}
        onClose={() => {
          setShowWorkspaceModal(false);
          setSelectedWorkspace(null);
        }}
        onSave={(data) => {
          if (selectedWorkspace) {
            onUpdateWorkspace({ ...data, id: selectedWorkspace.id });
          } else {
            onCreateWorkspace(data);
          }
        }}
        workspace={selectedWorkspace}
      />

      <ProjectModal
        isOpen={showProjectModal}
        onClose={() => {
          setShowProjectModal(false);
          setSelectedProject(null);
        }}
        onSave={onCreateProject}
        project={selectedProject}
        workspace={selectedWorkspace}
      />
    </>
  );
};

export default Workspaces;

