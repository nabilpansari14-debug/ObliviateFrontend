import React from 'react';

const Week = ({ entries, hasEntry, isToday }) => {
  const getWeekDates = () => {
    const dates = [];
    const today = new Date();
    const currentDay = today.getDay();
    const monday = new Date(today);
    monday.setDate(today.getDate() - (currentDay === 0 ? 6 : currentDay - 1));

    for (let i = 0; i < 5; i++) {
      const date = new Date(monday);
      date.setDate(monday.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const weekDates = getWeekDates();

  return (
    <div className="animate-fadeIn">
      <div className="grid grid-cols-5 gap-6 max-w-7xl mx-auto">
        {weekDates.map((date, index) => {
          const dateKey = date.toISOString().split('T')[0];
          const dayEntries = entries[dateKey] || [];
          const isTodayDate = isToday(date);

          return (
            <div
              key={index}
              className={`bg-white rounded-2xl p-6 shadow-sm transition-all min-h-[280px] flex flex-col animate-slideUp ${
                isTodayDate
                  ? 'border-2 border-amber-500 bg-gradient-to-br from-amber-50 to-white'
                  : ''
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex justify-between items-start mb-6 pb-4 border-b border-stone-100 relative">
                <div className="text-sm font-bold text-stone-500 uppercase tracking-wider">
                  {date.toLocaleDateString('en-US', { weekday: 'short' })}
                </div>
                <div className="text-3xl font-bold text-stone-900">{date.getDate()}</div>
                {hasEntry(date) && (
                  <div className="absolute top-0 right-0 w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_0_3px_rgba(16,185,129,0.2)]" />
                )}
              </div>
              <div className="flex-1">
                {dayEntries.length > 0 ? (
                  <div className="flex flex-col gap-3">
                    {dayEntries.map((entry, i) => (
                      <p key={i} className="text-sm leading-relaxed text-stone-600 p-3 bg-stone-50 rounded-lg">
                        {entry.text.substring(0, 80)}
                        {entry.text.length > 80 ? '...' : ''}
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-stone-400 italic text-center py-8">No entries</p>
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

