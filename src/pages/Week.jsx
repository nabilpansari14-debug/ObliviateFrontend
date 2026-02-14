import React, { useEffect, useState } from 'react';
import { entryAPI } from '../services/workspaces';

const Week = ({ entries: entriesProp, hasEntry, isToday }) => {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    fetchWeekEntries();
  }, []);

  const fetchWeekEntries = async () => {
    try {
      const data = await entryAPI.getThisWeek();
      setEntries(data);
    } catch (error) {
      console.error('Error fetching week entries:', error);
    }
  };

  const getWeekDates = () => {
    const dates = [];
    const today = new Date();
    const currentDay = today.getDay();
    const monday = new Date(today);
    monday.setDate(today.getDate() - (currentDay === 0 ? 6 : currentDay - 1));

    // Get all 7 days of the week
    for (let i = 0; i < 7; i++) {
      const date = new Date(monday);
      date.setDate(monday.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const weekDates = getWeekDates();

  // Group entries by date
  const entriesByDate = entries.reduce((acc, entry) => {
    const dateKey = entry.entry_date || new Date(entry.created_at).toISOString().split('T')[0];
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push(entry);
    return acc;
  }, {});

  return (
    <div className="animate-fadeIn">
      <div className="grid grid-cols-7 gap-4 max-w-7xl mx-auto">
        {weekDates.map((date, index) => {
          const dateKey = date.toISOString().split('T')[0];
          const dayEntries = entriesByDate[dateKey] || [];
          const isTodayDate = isToday(date);
          const isWeekend = date.getDay() === 0 || date.getDay() === 6;

          return (
            <div
              key={index}
              className={`bg-white rounded-xl p-4 shadow-sm transition-all min-h-[300px] flex flex-col animate-slideUp ${
                isTodayDate
                  ? 'border-2 border-amber-500 bg-gradient-to-br from-amber-50 to-white'
                  : isWeekend
                  ? 'opacity-75'
                  : ''
              }`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex justify-between items-start mb-4 pb-3 border-b border-stone-100 relative">
                <div className={`text-xs font-bold uppercase tracking-wider ${isWeekend ? 'text-stone-400' : 'text-stone-500'}`}>
                  {date.toLocaleDateString('en-US', { weekday: 'short' })}
                </div>
                <div className={`text-2xl font-bold ${isTodayDate ? 'text-amber-600' : 'text-stone-900'}`}>
                  {date.getDate()}
                </div>
                {dayEntries.length > 0 && (
                  <div className="absolute top-0 right-0 w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_0_3px_rgba(16,185,129,0.2)]" />
                )}
              </div>
              <div className="flex-1 overflow-y-auto scrollbar-hide">
                {dayEntries.length > 0 ? (
                  <div className="flex flex-col gap-2">
                    {dayEntries.map((entry, i) => (
                      <div key={entry.id || i} className="p-2.5 bg-stone-50 rounded-lg hover:bg-stone-100 transition-colors">
                        <div className="text-xs font-semibold text-stone-700 mb-1 truncate">
                          {entry.title}
                        </div>
                        {entry.description && (
                          <p className="text-xs leading-relaxed text-stone-600 line-clamp-2">
                            {entry.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-stone-400 italic text-center py-6">No entries</p>
                )}
              </div>
            </div>
          );
        })}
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

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.4s ease;
        }

        .animate-slideUp {
          animation: slideUp 0.4s ease;
          animation-fill-mode: both;
        }
      `}</style>
    </div>
  );
};

export default Week;

