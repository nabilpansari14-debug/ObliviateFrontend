import React from 'react';

const Today = ({ entries, selectedDate, onOpenModal }) => {
  const dateKey = selectedDate.toISOString().split('T')[0];
  const todayEntries = entries[dateKey] || [];

  return (
    <div className="max-w-4xl mx-auto animate-fadeIn">
      <div className="bg-white rounded-2xl p-10 shadow-sm">
        <h2 className="text-2xl font-semibold text-stone-900 mb-8">Today's Reflections</h2>
        <div className="flex flex-col gap-6">
          {todayEntries.length > 0 ? (
            todayEntries.map((entry) => (
              <div
                key={entry.id}
                className="p-6 bg-stone-50 rounded-xl border-l-4 border-amber-500 transition-all hover:translate-x-1 hover:shadow-md"
              >
                <div className="text-xs text-stone-500 font-semibold mb-3 uppercase tracking-wider">
                  {new Date(entry.timestamp).toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
                <p className="text-base leading-relaxed text-stone-800">{entry.text}</p>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="text-6xl mb-4 opacity-60">✍️</div>
              <p className="text-lg text-stone-500 mb-6">No entries yet for today</p>
              <button
                onClick={onOpenModal}
                className="px-6 py-3.5 bg-transparent text-stone-600 border-[1.5px] border-stone-200 rounded-lg text-sm font-semibold hover:bg-stone-50 hover:border-stone-300 transition-colors"
              >
                Start Writing
              </button>
            </div>
          )}
        </div>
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

