import React, { useEffect } from 'react';
import {
  Routes,
  Route,
  useLocation
} from 'react-router-dom';

import './css/style.css';

// Import pages
import Dashboard from './pages/Dashboard';
import Agents from './pages/Agents';
import TestTasks from './pages/TestTasks';
import EvaluationResults from './pages/EvaluationResults';
import ErrorCases from './pages/ErrorCases';
import Optimization from './pages/Optimization';
import Settings from './pages/Settings';

function App() {

  const location = useLocation();

  useEffect(() => {
    document.querySelector('html').style.scrollBehavior = 'auto'
    window.scroll({ top: 0 })
    document.querySelector('html').style.scrollBehavior = ''
  }, [location.pathname]); // triggered on route change

  return (
    <>
      <Routes>
        <Route exact path="/" element={<Dashboard />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="/tasks" element={<TestTasks />} />
        <Route path="/results" element={<EvaluationResults />} />
        <Route path="/error-cases" element={<ErrorCases />} />
        <Route path="/optimization" element={<Optimization />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </>
  );
}

export default App;
