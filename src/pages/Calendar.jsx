import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Calendar = ({ currentDate, setCurrentDate, entries, hasEntry, isToday, isWeekend, setSelectedDate }) => {
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const handlePrevMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() - 1);
    setCurrentDate(newDate);
  };

  const handleNextMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + 1);
    setCurrentDate(newDate);
  };

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentDate);
  const adjustedStart = startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1;
  const days = [];

  // Empty cells before month starts
  for (let i = 0; i < adjustedStart; i++) {
    days.push(<div key={`empty-${i}`} className="aspect-square" />);
  }

  // Days of month
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const isWeekendDay = isWeekend(date);
    const isTodayDate = isToday(date);
    const hasEntryForDay = hasEntry(date);

    days.push(
      <div
        key={day}
        className={`aspect-square flex items-center justify-center relative rounded-xl transition-all ${
          isWeekendDay
            ? 'bg-stone-100 opacity-50 cursor-default'
            : isTodayDate
            ? 'bg-gradient-to-br from-amber-100 to-amber-50 border-2 border-amber-500 font-bold cursor-pointer hover:scale-105'
            : hasEntryForDay
            ? 'bg-stone-50 cursor-pointer hover:bg-stone-100 hover:scale-105'
            : 'bg-stone-50 cursor-pointer hover:bg-stone-100 hover:scale-105'
        }`}
        onClick={() => !isWeekendDay && setSelectedDate(date)}
      >
        <span className={`text-base ${hasEntryForDay ? 'font-bold text-stone-900' : 'font-medium text-stone-600'}`}>
          {day}
        </span>
        {hasEntryForDay && (
          <div className="absolute bottom-2 w-1.5 h-1.5 bg-emerald-500 rounded-full" />
        )}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto animate-fadeIn">
      {/* Calendar Header */}
      <div className="flex justify-between items-center mb-10 px-2">
        <button
          onClick={handlePrevMonth}
          className="w-11 h-11 flex items-center justify-center bg-white border-[1.5px] border-stone-200 rounded-lg text-stone-600 hover:bg-stone-50 hover:border-stone-300 transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-3xl font-semibold text-stone-900 tracking-tight">
          {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </h2>
        <button
          onClick={handleNextMonth}
          className="w-11 h-11 flex items-center justify-center bg-white border-[1.5px] border-stone-200 rounded-lg text-stone-600 hover:bg-stone-50 hover:border-stone-300 transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-2xl p-8 shadow-sm">
        {/* Weekday Labels */}
        <div className="grid grid-cols-7 gap-2 mb-4">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
            <div key={day} className="text-center text-sm font-bold text-stone-500 py-3 uppercase tracking-wider">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-2">{days}</div>
      </div>

      {/* Legend */}
      <div className="flex gap-8 justify-center mt-8">
        <div className="flex items-center gap-2 text-sm text-stone-600">
          <div className="w-4 h-4 bg-emerald-500 rounded" />
          <span>Has entries</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-stone-600">
          <div className="w-4 h-4 bg-gradient-to-br from-amber-100 to-amber-50 border-2 border-amber-500 rounded" />
          <span>Today</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-stone-600">
          <div className="w-4 h-4 bg-stone-100 rounded" />
          <span>Weekend (off)</span>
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

export default Calendar;

