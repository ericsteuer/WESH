import { Link } from 'react-router-dom';
import { BestOf } from '../types';

interface BestOfSectionProps {
  items: BestOf[];
}

function BestOfSection({ items }: BestOfSectionProps) {
  return (
    <section>
      <Link to="/best-of" className="block bg-gradient-to-r from-amber-50 to-amber-100 border-2 border-amber-300 rounded-xl px-6 py-5 hover:shadow-lg transition-shadow cursor-pointer group">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">⭐</span>
            <span className="text-xl font-bold text-gray-800">BEST OF/FAVES</span>
          </div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-gray-600 group-hover:text-gray-800 transition-colors"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </Link>
    </section>
  );
}

export default BestOfSection;
