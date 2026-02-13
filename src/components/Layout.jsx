import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import WorkspaceModal from './modals/WorkspaceModal';
import ProjectModal from './modals/ProjectModal';

const Layout = () => {
  // Mock data - replace with API calls
  const [workspaces, setWorkspaces] = useState([
    { id: 1, name: 'Acme Corp', workspace_type: 'company', is_active: true },
    { id: 2, name: 'Side Projects', workspace_type: 'personal', is_active: true },
  ]);

  const [projects, setProjects] = useState([
    { id: 1, workspace_id: 1, name: 'Product Launch', description: '' },
    { id: 2, workspace_id: 1, name: 'API Redesign', description: '' },
    { id: 3, workspace_id: 2, name: 'Portfolio Website', description: '' },
  ]);

  const [entries, setEntries] = useState([]);
  const [skills, setSkills] = useState([]);
  const [skillLogs, setSkillLogs] = useState([]);

  const [selectedWorkspace, setSelectedWorkspace] = useState(workspaces[0] || null);
  const [selectedProject, setSelectedProject] = useState(null);

  const [showWorkspaceModal, setShowWorkspaceModal] = useState(false);
  const [showProjectModal, setShowProjectModal] = useState(false);

  const handleCreateWorkspace = (data) => {
    const newWorkspace = { ...data, id: Date.now(), is_active: true };
    setWorkspaces([...workspaces, newWorkspace]);
  };

  const handleUpdateWorkspace = (data) => {
    setWorkspaces(workspaces.map((w) => (w.id === data.id ? data : w)));
  };

  const handleDeleteWorkspace = (id) => {
    setWorkspaces(workspaces.filter((w) => w.id !== id));
    if (selectedWorkspace?.id === id) {
      setSelectedWorkspace(workspaces[0] || null);
    }
  };

  const handleCreateProject = (data) => {
    const newProject = { ...data, id: Date.now(), is_active: true };
    setProjects([...projects, newProject]);
  };

  const handleDeleteProject = (id) => {
    setProjects(projects.filter((p) => p.id !== id));
    if (selectedProject?.id === id) {
      setSelectedProject(null);
    }
  };

  const handleAddSkill = (data) => {
    const newSkill = { ...data, id: Date.now() };
    setSkills([...skills, newSkill]);
  };

  const handleDeleteSkill = (id) => {
    setSkills(skills.filter((s) => s.id !== id));
  };

  const sharedProps = {
    workspaces,
    projects,
    entries,
    skills,
    skillLogs,
    selectedWorkspace,
    selectedProject,
    onSelectWorkspace: setSelectedWorkspace,
    onSelectProject: setSelectedProject,
    onCreateWorkspace: handleCreateWorkspace,
    onUpdateWorkspace: handleUpdateWorkspace,
    onDeleteWorkspace: handleDeleteWorkspace,
    onCreateProject: handleCreateProject,
    onDeleteProject: handleDeleteProject,
    onAddSkill: handleAddSkill,
    onDeleteSkill: handleDeleteSkill,
    onSaveEntry: (entry) => setEntries([...entries, { ...entry, id: Date.now() }]),
  };

  return (
    <div className="flex h-screen font-sans bg-stone-50 text-stone-800 overflow-hidden">
      <Sidebar
        workspaces={workspaces}
        projects={projects}
        selectedWorkspace={selectedWorkspace}
        selectedProject={selectedProject}
        onSelectWorkspace={setSelectedWorkspace}
        onSelectProject={setSelectedProject}
        onCreateWorkspace={() => setShowWorkspaceModal(true)}
        onCreateProject={() => setShowProjectModal(true)}
      />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Outlet context={sharedProps} />
      </main>

      <WorkspaceModal
        isOpen={showWorkspaceModal}
        onClose={() => setShowWorkspaceModal(false)}
        onSave={handleCreateWorkspace}
      />

      <ProjectModal
        isOpen={showProjectModal}
        onClose={() => setShowProjectModal(false)}
        onSave={handleCreateProject}
        workspace={selectedWorkspace}
      />
    </div>
  );
};

export default Layout;

