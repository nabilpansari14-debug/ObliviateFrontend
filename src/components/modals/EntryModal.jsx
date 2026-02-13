import React, { useState } from 'react';
import { X, Check, Smile, Zap, Tag as TagIcon, Target } from 'lucide-react';

const ENTRY_TYPES = [
  { value: 'daily', label: 'Daily Log', icon: '📝', color: 'blue' },
  { value: 'weekly', label: 'Weekly Summary', icon: '📊', color: 'purple' },
  { value: 'monthly', label: 'Monthly Reflection', icon: '📅', color: 'indigo' },
  { value: 'achievement', label: 'Achievement', icon: '🏆', color: 'yellow' },
  { value: 'learning', label: 'Learning', icon: '💡', color: 'green' },
  { value: 'mistake', label: 'Mistake', icon: '⚠️', color: 'red' },
  { value: 'idea', label: 'Idea', icon: '💭', color: 'pink' },
  { value: 'future_plan', label: 'Future Plan', icon: '🎯', color: 'cyan' },
  { value: 'note', label: 'Note', icon: '📌', color: 'gray' },
];

const MOOD_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const ENERGY_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const EntryModal = ({ isOpen, onClose, onSave, selectedWorkspace, selectedProject }) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    entry_type: 'daily',
    mood: null,
    energy_level: null,
    tags: [],
    skills: [],
  });

  const [newTag, setNewTag] = useState('');

  const handleSave = () => {
    if (formData.title.trim() && formData.content.trim()) {
      onSave({
        ...formData,
        workspace_id: selectedWorkspace?.id,
        project_id: selectedProject?.id,
        entry_date: new Date().toISOString().split('T')[0],
      });
      resetForm();
      onClose();
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      entry_type: 'daily',
      mood: null,
      energy_level: null,
      tags: [],
      skills: [],
    });
    setNewTag('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData({ ...formData, tags: [...formData.tags, newTag.trim()] });
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData({ ...formData, tags: formData.tags.filter((tag) => tag !== tagToRemove) });
  };

  if (!isOpen) return null;

  const selectedType = ENTRY_TYPES.find((type) => type.value === formData.entry_type);

  return (
    <div
      className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn overflow-y-auto py-8"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-2xl w-[90%] max-w-4xl shadow-2xl animate-modalSlide my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-8 pb-6 border-b border-stone-100">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{selectedType?.icon}</span>
            <div>
              <h3 className="text-2xl font-semibold text-stone-900">New Entry</h3>
              <p className="text-sm text-stone-500">
                {selectedWorkspace?.name}
                {selectedProject && ` → ${selectedProject.name}`}
              </p>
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
        <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Entry Type Selection */}
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-3">Entry Type</label>
            <div className="grid grid-cols-3 gap-2">
              {ENTRY_TYPES.map((type) => (
                <button
                  key={type.value}
                  onClick={() => setFormData({ ...formData, entry_type: type.value })}
                  className={`flex items-center gap-2 p-3 rounded-lg border-2 transition-all text-left ${
                    formData.entry_type === type.value
                      ? 'border-amber-500 bg-amber-50 text-amber-900'
                      : 'border-stone-200 hover:border-stone-300 text-stone-700'
                  }`}
                >
                  <span className="text-xl">{type.icon}</span>
                  <span className="text-sm font-medium">{type.label}</span>
                </button>
              ))}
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
            />
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-2">Content</label>
            <textarea
              className="w-full min-h-[200px] p-4 border-[1.5px] border-stone-200 rounded-lg text-base leading-relaxed resize-y transition-all focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10"
              placeholder="Write your thoughts..."
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            />
          </div>

          {/* Mood & Energy in a Grid */}
          <div className="grid grid-cols-2 gap-6">
            {/* Mood */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-stone-700 mb-3">
                <Smile size={16} />
                Mood
              </label>
              <div className="flex gap-1">
                {MOOD_LEVELS.map((level) => (
                  <button
                    key={level}
                    onClick={() => setFormData({ ...formData, mood: level })}
                    className={`flex-1 h-10 rounded-lg text-sm font-semibold transition-all ${
                      formData.mood === level
                        ? 'bg-amber-500 text-white shadow-md'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Energy */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-stone-700 mb-3">
                <Zap size={16} />
                Energy Level
              </label>
              <div className="flex gap-1">
                {ENERGY_LEVELS.map((level) => (
                  <button
                    key={level}
                    onClick={() => setFormData({ ...formData, energy_level: level })}
                    className={`flex-1 h-10 rounded-lg text-sm font-semibold transition-all ${
                      formData.energy_level === level
                        ? 'bg-emerald-500 text-white shadow-md'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-stone-700 mb-3">
              <TagIcon size={16} />
              Tags
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                className="flex-1 px-4 py-2 border-[1.5px] border-stone-200 rounded-lg text-sm transition-all focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10"
                placeholder="Add a tag..."
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
              />
              <button
                onClick={addTag}
                className="px-4 py-2 bg-stone-900 text-white rounded-lg text-sm font-semibold hover:bg-stone-800 transition-colors"
              >
                Add
              </button>
            </div>
            {formData.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-medium"
                  >
                    {tag}
                    <button
                      onClick={() => removeTag(tag)}
                      className="hover:text-amber-900 transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-4 p-4 pt-0 pb-8 px-8 border-t border-stone-100 mt-6">
          <button
            onClick={handleClose}
            className="px-6 py-3.5 bg-transparent text-stone-600 border-[1.5px] border-stone-200 rounded-lg text-sm font-semibold hover:bg-stone-50 hover:border-stone-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!formData.title.trim() || !formData.content.trim()}
            className="flex items-center gap-2 px-6 py-3.5 bg-stone-900 text-white rounded-lg text-sm font-semibold hover:bg-stone-800 hover:-translate-y-0.5 hover:shadow-lg transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none"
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
