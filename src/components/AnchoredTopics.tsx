import { Link } from 'react-router-dom';
import { Topic } from '../types';

interface AnchoredTopicsProps {
  topics: Topic[];
}

function AnchoredTopics({ topics }: AnchoredTopicsProps) {
  if (topics.length === 0) return null;

  return (
    <section>
      <h2 className="text-2xl font-bold text-white bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4 rounded-t-xl">
        Anchored Topics
      </h2>
      <div className="bg-white border-2 border-blue-500 rounded-b-xl overflow-hidden">
        {topics.map((topic, index) => (
          <Link
            key={topic.id}
            to={`/topic/${topic.id}`}
            className={`flex items-center justify-between px-6 py-5 hover:bg-blue-50 transition-colors ${
              index !== topics.length - 1 ? 'border-b border-gray-200' : ''
            } ${index % 2 === 0 ? 'bg-amber-50/40' : 'bg-amber-100/30'}`}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">📌</span>
              <span className="text-lg font-semibold text-gray-800">{topic.title}</span>
            </div>
            <span className="text-blue-600 font-medium flex items-center gap-2">
              Anchored
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default AnchoredTopics;
