import { Link } from 'react-router-dom';

function WikiPage() {
  return (
    <div className="w-full max-w-5xl bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-100 to-slate-200 p-8 border-b-4 border-slate-300">
        <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium mb-4 inline-flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Forum
        </Link>
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
          <span className="text-3xl">📚</span>
          Wiki Guides
        </h1>
        <p className="text-gray-600 mt-2">Community knowledge base and FAQ</p>
      </div>

      {/* Content */}
      <div className="p-8 space-y-4">
        <div className="bg-white border-2 border-blue-300 rounded-xl p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-3">Welcome to WESH</h3>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 mb-4">
              WESH is a forum for discovering and discussing music, film, art, and culture without the noise. 
              Here's what makes this space different:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li><strong>Anchored conversations</strong> stay at the top so discussions can deepen over time</li>
              <li><strong>Context over volume</strong> - explain why something matters, not just what it is</li>
              <li><strong>Search works</strong> - find conversations later, not just see them briefly</li>
              <li><strong>Small community feel</strong> - like a Discord server, not a public forum</li>
              <li><strong>Thoughtful engagement</strong> - quality over quantity, always</li>
            </ul>
          </div>
        </div>

        <div className="bg-white border-2 border-blue-300 rounded-xl p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-3">How to Contribute Quality Posts</h3>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 mb-4">
              Quality over quantity. Context over hot takes. Here's how to make valuable contributions:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li><strong>Share the why:</strong> Don't just drop a link. Explain what drew you to it and what makes it worth discussing</li>
              <li><strong>Add context:</strong> Historical background, related works, personal experience - help others understand</li>
              <li><strong>Ask questions:</strong> Spark discussion by being genuinely curious</li>
              <li><strong>Build on others:</strong> Respond thoughtfully to what people share</li>
              <li><strong>Take your time:</strong> This isn't Twitter. Read carefully, think before posting</li>
            </ul>
          </div>
        </div>

        <div className="bg-white border-2 border-blue-300 rounded-xl p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-3">Finding Great Discussions</h3>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 mb-4">Tips for discovering and navigating conversations:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li><strong>Search works:</strong> Use the search bar to find topics, creators, or categories</li>
              <li><strong>Anchored topics:</strong> Start here for ongoing, deeper discussions</li>
              <li><strong>View modes:</strong> Sort by categories, posters, tags, or date to find what you're looking for</li>
              <li><strong>Best Of/Faves:</strong> Community-curated highlights of the best content</li>
            </ul>
          </div>
        </div>

        <div className="bg-white border-2 border-blue-300 rounded-xl p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-3">Community Etiquette</h3>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 mb-4">Social norms that keep this space thoughtful:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li><strong>Read before you post:</strong> Check if the conversation already exists</li>
              <li><strong>Engage before you criticize:</strong> Build trust through positive contributions first</li>
              <li><strong>Share what excites you:</strong> Enthusiasm is contagious</li>
              <li><strong>Respect different tastes:</strong> "Not for me" is fine, but explain why constructively</li>
              <li><strong>Give credit:</strong> If you learned something from someone here, mention them</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WikiPage;
