import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { workspaceAPI, projectAPI, entryAPI } from '../services/workspaces';

const Layout = () => {
  const [workspaces, setWorkspaces] = useState([]);
  const [entries, setEntries] = useState([]);
  const [skills, setSkills] = useState([]);
  const [skillLogs, setSkillLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch workspaces on mount
  useEffect(() => {
    fetchWorkspaces();
  }, []);

  const fetchWorkspaces = async () => {
    try {
      setLoading(true);
      const data = await workspaceAPI.getAll();
      setWorkspaces(data);
    } catch (error) {
      console.error('Error fetching workspaces:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateWorkspace = async (data) => {
    try {
      const newWorkspace = await workspaceAPI.create(data);
      setWorkspaces([...workspaces, newWorkspace]);
      return newWorkspace;
    } catch (error) {
      console.error('Error creating workspace:', error);
      throw error;
    }
  };

  const handleUpdateWorkspace = async (data) => {
    try {
      const updatedWorkspace = await workspaceAPI.update(data.id, data);
      setWorkspaces(workspaces.map((w) => (w.id === data.id ? updatedWorkspace : w)));
      return updatedWorkspace;
    } catch (error) {
      console.error('Error updating workspace:', error);
      throw error;
    }
  };

  const handleDeleteWorkspace = async (id) => {
    try {
      await workspaceAPI.delete(id);
      setWorkspaces(workspaces.filter((w) => w.id !== id));
    } catch (error) {
      console.error('Error deleting workspace:', error);
      throw error;
    }
  };

  const handleCreateProject = async (workspaceId, data) => {
    try {
      const projectData = { ...data, workspace_id: workspaceId };
      const newProject = await projectAPI.create(projectData);
      await fetchWorkspaces(); // Refresh workspaces to get updated projects
      return newProject;
    } catch (error) {
      console.error('Error creating project:', error);
      throw error;
    }
  };

  const handleDeleteProject = async (workspaceId, projectId) => {
    try {
      await projectAPI.delete(projectId);
      await fetchWorkspaces(); // Refresh workspaces to get updated projects
    } catch (error) {
      console.error('Error deleting project:', error);
      throw error;
    }
  };

  const handleAddSkill = (data) => {
    const newSkill = { ...data, id: Date.now() };
    setSkills([...skills, newSkill]);
  };

  const handleDeleteSkill = (id) => {
    setSkills(skills.filter((s) => s.id !== id));
  };

  const handleSaveEntry = async (entry) => {
    try {
      const newEntry = await entryAPI.create(entry);
      setEntries([...entries, newEntry]);
      return newEntry;
    } catch (error) {
      console.error('Error saving entry:', error);
      throw error;
    }
  };

  const sharedProps = {
    workspaces,
    entries,
    skills,
    skillLogs,
    loading,
    onCreateWorkspace: handleCreateWorkspace,
    onUpdateWorkspace: handleUpdateWorkspace,
    onDeleteWorkspace: handleDeleteWorkspace,
    onCreateProject: handleCreateProject,
    onDeleteProject: handleDeleteProject,
    onAddSkill: handleAddSkill,
    onDeleteSkill: handleDeleteSkill,
    onSaveEntry: handleSaveEntry,
    fetchWorkspaces,
  };

  return (
    <div className="flex h-screen font-sans bg-stone-50 text-stone-800 overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Outlet context={sharedProps} />
      </main>
    </div>
  );
};

export default Layout;

