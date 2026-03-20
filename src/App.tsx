import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TopicPage from './pages/TopicPage';
import BestOfPage from './pages/BestOfPage';
import WikiPage from './pages/WikiPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/topic/:id" element={<TopicPage />} />
      <Route path="/best-of" element={<BestOfPage />} />
      <Route path="/wiki" element={<WikiPage />} />
    </Routes>
  );
}

export default App;
