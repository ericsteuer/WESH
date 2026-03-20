import { Link } from 'react-router-dom';
import { mockBestOf } from '../data/mockData';

function BestOfPage() {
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
          <span className="text-3xl">⭐</span>
          Best Of / Faves
        </h1>
        <p className="text-gray-600 mt-2">Community-curated collections of the best discussions and recommendations</p>
      </div>

      {/* Content */}
      <div className="p-8 space-y-4">
        {mockBestOf.map((item) => (
          <div key={item.id} className="bg-white border-2 border-amber-300 rounded-xl p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {item.title}
            </h3>
            <p className="text-gray-600 mb-3">{item.description}</p>
            <div className="text-sm text-gray-500">
              Last updated: {new Date().toLocaleDateString()} • {Math.floor(Math.random() * 50) + 20} contributions
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BestOfPage;
