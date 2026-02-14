import React from 'react';
import { Calendar, Clock, Briefcase, FolderOpen } from 'lucide-react';

const Today = ({ entries, selectedDate, onOpenModal }) => {
  const dateKey = selectedDate.toISOString().split('T')[0];
  const todayEntries = Array.isArray(entries) ? entries : (entries[dateKey] || []);

  const getPeriodIcon = (period) => {
    switch (period) {
      case 'daily': return '📝';
      case 'weekly': return '📊';
      case 'monthly': return '📅';
      default: return '📝';
    }
  };

  const getPeriodLabel = (period) => {
    switch (period) {
      case 'daily': return 'Daily Log';
      case 'weekly': return 'Weekly Update';
      case 'monthly': return 'Monthly Update';
      default: return 'Entry';
    }
  };

  const formatTime = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="max-w-5xl mx-auto animate-fadeIn">
      <div className="space-y-6">
        {todayEntries.length > 0 ? (
          todayEntries.map((entry) => (
            <div
              key={entry.id}
              className="bg-white rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-all overflow-hidden"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{getPeriodIcon(entry.period)}</span>
                    <div>
                      <h3 className="text-lg font-semibold text-stone-900">{entry.title}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded">
                          {getPeriodLabel(entry.period)}
                        </span>
                        {entry.workspace && (
                          <span className="text-xs text-stone-500 flex items-center gap-1">
                            <Briefcase size={12} />
                            {entry.workspace.name}
                          </span>
                        )}
                        {entry.projects && entry.projects.length > 0 && (
                          <span className="text-xs text-stone-500 flex items-center gap-1">
                            <FolderOpen size={12} />
                            {entry.projects[0].name}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-stone-500 flex items-center gap-1 justify-end">
                      <Clock size={12} />
                      {formatTime(entry.created_at)}
                    </div>
                    <div className="text-xs text-stone-400 flex items-center gap-1 justify-end mt-1">
                      <Calendar size={12} />
                      {formatDate(entry.entry_date || entry.created_at)}
                    </div>
                  </div>
                </div>

                {/* Description */}
                {entry.description && (
                  <div className="mt-4">
                    <p className="text-base leading-relaxed text-stone-700 whitespace-pre-wrap">
                      {entry.description}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-2xl p-12 shadow-sm">
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="text-6xl mb-4 opacity-60">✍️</div>
              <h3 className="text-xl font-semibold text-stone-900 mb-2">No entries yet for today</h3>
              <p className="text-stone-500 mb-8 max-w-md">
                Start documenting your day by creating your first entry. Capture your thoughts, achievements, and reflections.
              </p>
              <button
                onClick={onOpenModal}
                className="px-6 py-3.5 bg-stone-900 text-white rounded-lg text-sm font-semibold hover:bg-stone-800 transition-all shadow-md hover:shadow-lg"
              >
                Create Your First Entry
              </button>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.4s ease;
        }
      `}</style>
    </div>
  );
};

export default Today;

