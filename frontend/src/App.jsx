import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import { ToastProvider } from './components/common/Toast';
import Dashboard from './pages/Dashboard';
import KeywordExplorer from './pages/KeywordExplorer';
import SerpAnalysis from './pages/SerpAnalysis';
import ContentIdeas from './pages/ContentIdeas';
import TrendingKeywords from './pages/TrendingKeywords';
import CompetitorAnalysis from './pages/CompetitorAnalysis';
import KeywordClusters from './pages/KeywordClusters';
import SavedKeywords from './pages/SavedKeywords';

export default function App() {
  const [savedKeywords, setSavedKeywords] = useState([]);

  return (
    <ToastProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/keyword-explorer" element={<KeywordExplorer />} />
          <Route path="/serp-analysis" element={<SerpAnalysis />} />
          <Route path="/content-ideas" element={<ContentIdeas />} />
          <Route path="/trending" element={<TrendingKeywords />} />
          <Route path="/competitors" element={<CompetitorAnalysis />} />
          <Route path="/clusters" element={<KeywordClusters />} />
          <Route path="/saved" element={<SavedKeywords savedKeywords={savedKeywords} />} />
        </Route>
      </Routes>
    </ToastProvider>
  );
}
