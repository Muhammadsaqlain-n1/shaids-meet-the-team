import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import TeamHome from './pages/TeamHome.jsx';
import Team2026 from './pages/Team2026.jsx';
import Team2025 from './pages/Team2025.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <ScrollToTop />
      <div className="app-frame" key={pathname}>
        <Routes>
          <Route path="/" element={<TeamHome />} />
          <Route path="/team" element={<TeamHome />} />
          <Route path="/team/2026-27" element={<Team2026 />} />
          <Route path="/team/2025-26" element={<Team2025 />} />
          <Route path="*" element={<TeamHome />} />
        </Routes>
      </div>
    </>
  );
}
