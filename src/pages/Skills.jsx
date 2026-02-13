import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Target, Plus, TrendingUp, X } from 'lucide-react';

const Skills = () => {
  const { skills = [], skillLogs = [], onAddSkill, onDeleteSkill } = useOutletContext();
  const [newSkillName, setNewSkillName] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const getSkillProgress = (skillId) => {
    const logs = skillLogs.filter((log) => log.skill_id === skillId);
    return logs.length;
  };

  const getSkillTotalImprovement = (skillId) => {
    const logs = skillLogs.filter((log) => log.skill_id === skillId);
    return logs.reduce((sum, log) => sum + (log.improvement_level || 0), 0);
  };

  const handleAddSkill = () => {
    if (newSkillName.trim()) {
      onAddSkill({ name: newSkillName.trim() });
      setNewSkillName('');
      setShowAddForm(false);
    }
  };

  return (
    <>
      <header className="flex justify-between items-center px-12 py-8 bg-white border-b border-stone-200">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🎯</span>
            <h1 className="text-3xl font-semibold text-stone-900 tracking-tight">Skills</h1>
          </div>
          <p className="text-sm text-stone-500 font-medium">Track your professional growth over time</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 px-6 py-3.5 bg-stone-900 text-white rounded-lg text-sm font-semibold hover:bg-stone-800 hover:-translate-y-0.5 hover:shadow-lg transition-all shadow-md"
        >
          <Plus size={18} />
          <span>Track New Skill</span>
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-12">
        <div className="max-w-6xl mx-auto">
          {/* Add Skill Form */}
          {showAddForm && (
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200 mb-8">
              <div className="flex items-center gap-4">
                <input
                  type="text"
                  className="flex-1 px-4 py-3 border-[1.5px] border-stone-200 rounded-lg text-base transition-all focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10"
                  placeholder="e.g., React, Python, Machine Learning..."
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                  autoFocus
                />
                <button
                  onClick={handleAddSkill}
                  disabled={!newSkillName.trim()}
                  className="px-6 py-3 bg-stone-900 text-white rounded-lg text-sm font-semibold hover:bg-stone-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Add Skill
                </button>
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setNewSkillName('');
                  }}
                  className="p-3 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
          )}

          {/* Skills Grid */}
          {skills.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="text-6xl mb-6 opacity-60">🎯</div>
              <h3 className="text-xl font-semibold text-stone-900 mb-2">No skills tracked yet</h3>
              <p className="text-stone-500 mb-8 max-w-md">
                Start tracking skills to monitor your professional growth and development
              </p>
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center gap-2 px-6 py-3.5 bg-stone-900 text-white rounded-lg text-sm font-semibold hover:bg-stone-800 transition-colors"
              >
                <Plus size={18} />
                Track Your First Skill
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-6">
              {skills.map((skill) => {
                const progressCount = getSkillProgress(skill.id);
                const totalImprovement = getSkillTotalImprovement(skill.id);

                return (
                  <div
                    key={skill.id}
                    className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100 hover:shadow-md transition-shadow group"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-2">
                        <Target size={20} className="text-amber-500" />
                        <h3 className="text-lg font-semibold text-stone-900">{skill.name}</h3>
                      </div>
                      <button
                        onClick={() => onDeleteSkill(skill.id)}
                        className="opacity-0 group-hover:opacity-100 p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-stone-500">Practice Sessions</span>
                        <span className="text-xl font-bold text-stone-900">{progressCount}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-stone-500">Total Growth</span>
                        <div className="flex items-center gap-1">
                          <TrendingUp size={16} className="text-emerald-500" />
                          <span className="text-xl font-bold text-emerald-600">{totalImprovement}</span>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="pt-2">
                        <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all duration-500"
                            style={{
                              width: `${Math.min((totalImprovement / 100) * 100, 100)}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Skills;

