import { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockTopics, mockRules, mockBestOf, mockWikiGuides } from '../data/mockData';
import { ViewMode } from '../types';
import SearchBar from '../components/SearchBar';
import ViewModeSelector from '../components/ViewModeSelector';
import AnchoredTopics from '../components/AnchoredTopics';
import NonAnchoredTopics from '../components/NonAnchoredTopics';
import RulesSection from '../components/RulesSection';
import BestOfSection from '../components/BestOfSection';
import WikiGuidesSection from '../components/WikiGuidesSection';

function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('categories');

  const anchoredTopics = mockTopics.filter(t => t.isAnchored);
  const nonAnchoredTopics = mockTopics.filter(t => !t.isAnchored);

  const filteredTopics = nonAnchoredTopics.filter(topic =>
    searchQuery === '' || 
    topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    topic.postCreator?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full max-w-5xl bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-100 to-slate-200 p-8 border-b-4 border-slate-300">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <ViewModeSelector activeMode={viewMode} onModeChange={setViewMode} />
      </div>

      {/* Main Content */}
      <div className="p-8 space-y-6">
        {/* Rules Section */}
        <RulesSection rules={mockRules} />

        {/* Anchored Topics */}
        <AnchoredTopics topics={anchoredTopics} />

        {/* Non-Anchored Topics */}
        <NonAnchoredTopics topics={filteredTopics} />

        {/* Best Of Section */}
        <BestOfSection items={mockBestOf} />

        {/* Wiki Guides Section */}
        <WikiGuidesSection guides={mockWikiGuides} />
      </div>
    </div>
  );
}

export default HomePage;
