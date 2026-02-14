import React, { useState, useMemo, useEffect } from 'react';
import { useLocation, useOutletContext } from 'react-router-dom';
import { Plus } from 'lucide-react';
import Today from './Today';
import Week from './Week';
import Calendar from './Calendar';
import EntryModal from '../components/modals/EntryModal';
import { entryAPI } from '../services/workspaces';

const Dashboard = () => {
  const location = useLocation();
  const context = useOutletContext();
  const { workspaces, onSaveEntry } = context;

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [entries, setEntries] = useState([]);
  const [showEntryModal, setShowEntryModal] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch today's entries
  useEffect(() => {
    fetchTodayEntries();
  }, []);

  const fetchTodayEntries = async () => {
    try {
      setLoading(true);
      const data = await entryAPI.getToday();
      setEntries(data);
    } catch (error) {
      console.error('Error fetching entries:', error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate streak
  const streak = useMemo(() => {
    let currentStreak = 0;
    let date = new Date();

    while (true) {
      const day = date.getDay();
      // Skip weekends
      if (day !== 0 && day !== 6) {
        const dateKey = date.toISOString().split('T')[0];
        if (entries[dateKey]) {
          currentStreak++;
        } else {
          break;
        }
      }
      date.setDate(date.getDate() - 1);
      if (currentStreak > 100) break; // Safety limit
    }

    return currentStreak;
  }, [entries]);

  const handleAddEntry = async (entryData) => {
    try {
      await onSaveEntry(entryData);
      // Refresh entries after saving
      await fetchTodayEntries();
    } catch (error) {
      console.error('Error saving entry:', error);
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isWeekend = (date) => {
    const day = date.getDay();
    return day === 0 || day === 6;
  };

  const hasEntry = (date) => {
    const dateKey = date.toISOString().split('T')[0];
    return entries[dateKey] && entries[dateKey].length > 0;
  };

  const getPageTitle = () => {
    if (location.pathname === '/today' || location.pathname === '/') return 'Today';
    if (location.pathname === '/week') return 'This Week';
    if (location.pathname === '/calendar') return 'Calendar View';
    return 'Dashboard';
  };

  return (
    <>
      {/* Navbar */}
      <header className="flex justify-between items-center px-12 py-8 bg-white border-b border-stone-200">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-semibold text-stone-900 tracking-tight">{getPageTitle()}</h1>
          <p className="text-sm text-stone-500 font-medium">{formatDate(currentDate)}</p>
        </div>

        <div className="flex items-center gap-6">
          {/* Streak Indicator */}
          <div className="flex items-center gap-3 px-5 py-3 bg-gradient-to-br from-amber-100 to-amber-50 rounded-xl shadow-sm">
            <div className="text-2xl leading-none">🔥</div>
            <div className="flex flex-col gap-0.5">
              <span className="text-2xl font-bold text-amber-900 leading-none">{streak}</span>
              <span className="text-xs text-amber-800 font-semibold uppercase tracking-wider">day streak</span>
            </div>
          </div>

          {/* New Entry Button */}
          <button
            onClick={() => setShowEntryModal(true)}
            className="flex items-center gap-2 px-6 py-3.5 bg-stone-900 text-white rounded-lg text-sm font-semibold hover:bg-stone-800 hover:-translate-y-0.5 hover:shadow-lg transition-all shadow-md"
          >
            <Plus size={18} />
            <span>New Entry</span>
          </button>
        </div>
      </header>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-12">
        {location.pathname === '/today' || location.pathname === '/' ? (
          <Today
            entries={loading ? [] : entries}
            selectedDate={selectedDate}
            onOpenModal={() => setShowEntryModal(true)}
          />
        ) : location.pathname === '/week' ? (
          <Week entries={entries} hasEntry={hasEntry} isToday={isToday} />
        ) : location.pathname === '/calendar' ? (
          <Calendar
            currentDate={currentDate}
            setCurrentDate={setCurrentDate}
            entries={entries}
            hasEntry={hasEntry}
            isToday={isToday}
            isWeekend={isWeekend}
            setSelectedDate={setSelectedDate}
          />
        ) : null}
      </div>

      {/* Entry Modal */}
      <EntryModal
        isOpen={showEntryModal}
        onClose={() => setShowEntryModal(false)}
        onSave={handleAddEntry}
        workspaces={workspaces}
      />
    </>
  );
};

export default Dashboard;
