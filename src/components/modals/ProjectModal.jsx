import React, { useState, useEffect } from 'react';
import { X, Check, FolderOpen } from 'lucide-react';

const ProjectModal = ({ isOpen, onClose, onSave, project = null, workspace }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });

  // Reset form when modal opens/closes or project changes
  useEffect(() => {
    if (isOpen) {
      if (project) {
        setFormData({
          name: project.name || '',
          description: project.description || '',
        });
      } else {
        setFormData({ name: '', description: '' });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleSave = async () => {
    if (formData.name.trim()) {
      try {
        await onSave(formData);
        handleClose();
      } catch (error) {
        console.error('Error saving project:', error);
        // Error handling - could show a toast notification here
      }
    }
  };

  const handleClose = () => {
    setFormData({ name: '', description: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-2xl w-[90%] max-w-2xl shadow-2xl animate-modalSlide"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-8 pb-6 border-b border-stone-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <FolderOpen size={20} className="text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-stone-900">
                {project ? 'Edit Project' : 'New Project'}
              </h3>
              {workspace && <p className="text-sm text-stone-500">{workspace.name}</p>}
            </div>
          </div>
          <button
            onClick={handleClose}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-stone-500 hover:bg-stone-50 hover:text-stone-900 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-8 space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-2">Project Name</label>
            <input
              type="text"
              className="w-full px-4 py-3 border-[1.5px] border-stone-200 rounded-lg text-base transition-all focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10"
              placeholder="e.g., Mobile App Redesign, API v2, Marketing Campaign..."
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              autoFocus
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-2">
              Description <span className="text-stone-400 font-normal">(optional)</span>
            </label>
            <textarea
              className="w-full min-h-[120px] p-4 border-[1.5px] border-stone-200 rounded-lg text-base leading-relaxed resize-y transition-all focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10"
              placeholder="What's this project about?"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-4 p-8 pt-0 border-t border-stone-100">
          <button
            onClick={handleClose}
            className="px-6 py-3.5 bg-transparent text-stone-600 border-[1.5px] border-stone-200 rounded-lg text-sm font-semibold hover:bg-stone-50 hover:border-stone-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!formData.name.trim()}
            className="flex items-center gap-2 px-6 py-3.5 bg-stone-900 text-white rounded-lg text-sm font-semibold hover:bg-stone-800 hover:-translate-y-0.5 hover:shadow-lg transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Check size={18} />
            {project ? 'Update' : 'Create'} Project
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

export default ProjectModal;



