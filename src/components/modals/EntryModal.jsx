import React, { useState } from 'react';
import { X, Check } from 'lucide-react';

const EntryModal = ({ isOpen, onClose, onSave, workspaces }) => {
  const getDefaultDateTime = () => {
    const now = new Date();
    const date = now.toISOString().split('T')[0];
    const time = now.toTimeString().slice(0, 5); // HH:MM format
    return { date, time };
  };

  const [formData, setFormData] = useState({
    period: 'daily',
    workspace_id: '',
    project_id: '',
    title: '',
    description: '',
    entry_date: getDefaultDateTime().date,
    entry_time: getDefaultDateTime().time,
  });

  const handleSave = () => {
    if (formData.title.trim()) {
      // Combine date and time into entry_date
      const entryDate = formData.entry_date || getDefaultDateTime().date;
      const entryTime = formData.entry_time || getDefaultDateTime().time;
      
      const entryData = {
        period: formData.period,
        workspace_id: formData.workspace_id || null,
        project_ids: formData.project_id ? [parseInt(formData.project_id)] : [],
        title: formData.title,
        description: formData.description.trim() || '',
        entry_date: entryDate,
        entry_time: entryTime,
      };
      onSave(entryData);
      resetForm();
      onClose();
    }
  };

  const resetForm = () => {
    const { date, time } = getDefaultDateTime();
    setFormData({
      period: 'daily',
      workspace_id: '',
      project_id: '',
      title: '',
      description: '',
      entry_date: date,
      entry_time: time,
    });
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };


  if (!isOpen) return null;

  const selectedWorkspace = workspaces?.find(w => w.id === parseInt(formData.workspace_id));
  const workspaceProjects = selectedWorkspace?.projects || [];

  return (
    <div
      className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn overflow-y-auto py-8"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-2xl w-[90%] max-w-2xl shadow-2xl animate-modalSlide my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-8 pb-6 border-b border-stone-100">
          <div>
            <h3 className="text-2xl font-semibold text-stone-900">New Entry</h3>
            <p className="text-sm text-stone-500">Create a new log entry</p>
          </div>
          <button
            onClick={handleClose}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-stone-500 hover:bg-stone-50 hover:text-stone-900 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-8 space-y-6 max-h-[60vh] overflow-y-auto">
          {/* Entry Type and Workspace Row */}
          <div className="grid grid-cols-2 gap-4">
            {/* Period Dropdown */}
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-2">Entry Type</label>
              <select
                value={formData.period}
                onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                className="w-full px-4 py-3 border-[1.5px] border-stone-200 rounded-lg text-base transition-all focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 bg-white"
              >
                <option value="daily">📝 Daily Log</option>
                <option value="weekly">📊 Weekly Update</option>
                <option value="monthly">📅 Monthly Update</option>
              </select>
            </div>

            {/* Workspace Dropdown */}
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-2">
                Workspace <span className="text-stone-400 font-normal">(optional)</span>
              </label>
              <select
                value={formData.workspace_id}
                onChange={(e) => setFormData({ ...formData, workspace_id: e.target.value, project_id: '' })}
                className="w-full px-4 py-3 border-[1.5px] border-stone-200 rounded-lg text-base transition-all focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 bg-white"
              >
                <option value="">None (Personal)</option>
                {workspaces?.map((workspace) => {
                  const icons = {
                    company: '🏢',
                    personal: '👤',
                    freelance: '💼',
                    startup: '🚀',
                  };
                  return (
                    <option key={workspace.id} value={workspace.id}>
                      {icons[workspace.workspace_type] || '📁'} {workspace.name}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          {/* Projects Row (only show if workspace selected and has projects) */}
          {formData.workspace_id && workspaceProjects.length > 0 && (
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-2">
                Project <span className="text-stone-400 font-normal">(optional)</span>
              </label>
              <select
                value={formData.project_id}
                onChange={(e) => setFormData({ ...formData, project_id: e.target.value })}
                className="w-full px-4 py-3 border-[1.5px] border-stone-200 rounded-lg text-base transition-all focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 bg-white"
              >
                <option value="">None</option>
                {workspaceProjects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Date and Time Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-2">Date</label>
              <input
                type="date"
                value={formData.entry_date}
                onChange={(e) => setFormData({ ...formData, entry_date: e.target.value })}
                className="w-full px-4 py-3 border-[1.5px] border-stone-200 rounded-lg text-base transition-all focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 bg-white"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-2">Time</label>
              <input
                type="time"
                value={formData.entry_time}
                onChange={(e) => setFormData({ ...formData, entry_time: e.target.value })}
                className="w-full px-4 py-3 border-[1.5px] border-stone-200 rounded-lg text-base transition-all focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 bg-white"
              />
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-2">Title</label>
            <input
              type="text"
              className="w-full px-4 py-3 border-[1.5px] border-stone-200 rounded-lg text-base transition-all focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10"
              placeholder="What's this entry about?"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              autoFocus
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-2">
              Description <span className="text-stone-400 font-normal">(optional)</span>
            </label>
            <textarea
              className="w-full min-h-[150px] p-4 border-[1.5px] border-stone-200 rounded-lg text-base leading-relaxed resize-y transition-all focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10"
              placeholder="Write your thoughts... (optional)"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-4 px-8 py-6 border-t border-stone-100">
          <button
            onClick={handleClose}
            className="px-6 py-3 bg-transparent text-stone-600 border-[1.5px] border-stone-200 rounded-lg text-sm font-semibold hover:bg-stone-50 hover:border-stone-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!formData.title.trim()}
            className="flex items-center gap-2 px-6 py-3 bg-stone-900 text-white rounded-lg text-sm font-semibold hover:bg-stone-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Check size={18} />
            Save Entry
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes modalSlide {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.2s ease;
        }

        .animate-modalSlide {
          animation: modalSlide 0.3s ease;
        }
      `}</style>
    </div>
  );
};

export default EntryModal;
