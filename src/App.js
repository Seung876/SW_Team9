import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import MainPage from './pages/MainPage';
import VotePage from './pages/VotePage';
import CreateVotePage from './pages/CreateVotePage';
import LinkPage from './pages/LinkPage';
import MyPage from './pages/MyPage';
import ResultPage from './pages/ResultPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/main" element={<MainPage />} />
        <Route path="/vote" element={<VotePage />} />
        <Route path="/vote/:shortCode" element={<VotePage />} />
        <Route path="/create-vote" element={<CreateVotePage />} />
        <Route path="/edit-vote" element={<CreateVotePage />} />
        <Route path="/link" element={<LinkPage />} />
        <Route path="/mypage" element={<MyPage />} />
        <Route path="/result/:shortCode" element={<ResultPage />} />
      </Routes>
    </Router>
  );
}

export default App;
