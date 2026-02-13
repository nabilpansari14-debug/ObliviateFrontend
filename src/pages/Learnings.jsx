import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { Lightbulb, Calendar, Briefcase, Tag as TagIcon } from 'lucide-react';

const Learnings = () => {
  const { entries = [], workspaces = [] } = useOutletContext();
  const learnings = entries.filter((entry) => entry.entry_type === 'learning');

  const getWorkspaceName = (workspaceId) => {
    const workspace = workspaces.find((w) => w.id === workspaceId);
    return workspace?.name || 'Unknown';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <>
      <header className="flex justify-between items-center px-12 py-8 bg-white border-b border-stone-200">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <span className="text-3xl">💡</span>
            <h1 className="text-3xl font-semibold text-stone-900 tracking-tight">Learnings</h1>
          </div>
          <p className="text-sm text-stone-500 font-medium">Knowledge gained and lessons learned</p>
        </div>
        <div className="flex items-center gap-2 px-5 py-3 bg-emerald-50 rounded-lg border border-emerald-200">
          <Lightbulb size={20} className="text-emerald-600" />
          <span className="text-2xl font-bold text-emerald-900">{learnings.length}</span>
          <span className="text-sm text-emerald-700 font-medium">Total</span>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-12">
        <div className="max-w-5xl mx-auto">
          {learnings.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="text-6xl mb-6 opacity-60">💡</div>
              <h3 className="text-xl font-semibold text-stone-900 mb-2">No learnings yet</h3>
              <p className="text-stone-500 max-w-md">
                Document your learnings to build a knowledge base of your growth
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {learnings.map((learning) => (
                <div
                  key={learning.id}
                  className="bg-white rounded-2xl p-8 shadow-sm border-l-4 border-emerald-500 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">💡</span>
                        <h3 className="text-xl font-semibold text-stone-900">{learning.title}</h3>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-stone-500">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {formatDate(learning.entry_date)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase size={14} />
                          {getWorkspaceName(learning.workspace_id)}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {learning.energy_level && (
                        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-lg">
                          <span className="text-sm font-semibold text-emerald-900">
                            Energy: {learning.energy_level}/10
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-stone-700 leading-relaxed mb-4">{learning.content}</p>

                  {learning.tags && learning.tags.length > 0 && (
                    <div className="flex items-center gap-2 flex-wrap pt-4 border-t border-stone-100">
                      <TagIcon size={14} className="text-stone-400" />
                      {learning.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-stone-100 text-stone-700 rounded-full text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Learnings;

