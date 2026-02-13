import React, { useState } from 'react';
import { X, Check } from 'lucide-react';

const EntryModal = ({ isOpen, onClose, onSave }) => {
  const [entryText, setEntryText] = useState('');

  const handleSave = () => {
    if (entryText.trim()) {
      onSave(entryText);
      setEntryText('');
      onClose();
    }
  };

  const handleClose = () => {
    setEntryText('');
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
        <div className="flex justify-between items-center p-8 pb-4 border-b border-stone-100">
          <h3 className="text-2xl font-semibold text-stone-900">New Entry</h3>
          <button
            onClick={handleClose}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-stone-500 hover:bg-stone-50 hover:text-stone-900 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-8">
          <textarea
            className="w-full min-h-[200px] p-4 border-[1.5px] border-stone-200 rounded-lg text-base font-sans leading-relaxed resize-y transition-all focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10"
            placeholder="What's on your mind today?"
            value={entryText}
            onChange={(e) => setEntryText(e.target.value)}
            autoFocus
          />
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-4 p-4 pt-0 pb-8 px-8">
          <button
            onClick={handleClose}
            className="px-6 py-3.5 bg-transparent text-stone-600 border-[1.5px] border-stone-200 rounded-lg text-sm font-semibold hover:bg-stone-50 hover:border-stone-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-3.5 bg-stone-900 text-white rounded-lg text-sm font-semibold hover:bg-stone-800 hover:-translate-y-0.5 hover:shadow-lg transition-all shadow-md"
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

