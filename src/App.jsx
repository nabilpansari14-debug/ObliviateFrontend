import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Achievements from './pages/Achievements';
import Learnings from './pages/Learnings';
import Skills from './pages/Skills';
import Workspaces from './pages/Workspaces';
import Settings from './pages/Settings';
import Profile from './pages/Profile';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/today" replace />} />
          <Route path="today" element={<Dashboard />} />
          <Route path="week" element={<Dashboard />} />
          <Route path="calendar" element={<Dashboard />} />
          <Route path="achievements" element={<Achievements />} />
          <Route path="learnings" element={<Learnings />} />
          <Route path="skills" element={<Skills />} />
          <Route path="workspaces" element={<Workspaces />} />
          <Route path="settings" element={<Settings />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
