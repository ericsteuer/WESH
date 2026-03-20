import { Link } from 'react-router-dom';
import { Topic } from '../types';

interface NonAnchoredTopicsProps {
  topics: Topic[];
}

function NonAnchoredTopics({ topics }: NonAnchoredTopicsProps) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-white bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4 rounded-t-xl">
        Non-anchored Topics
      </h2>
      <div className="bg-blue-100/30 border-2 border-blue-500 rounded-b-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-blue-200/50 border-b-2 border-blue-300">
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                Topic
              </th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                Post Creator
              </th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                Last Post
              </th>
            </tr>
          </thead>
          <tbody>
            {topics.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-6 py-12 text-center">
                  <div className="text-gray-400 text-lg">
                    {[...Array(7)].map((_, i) => (
                      <div key={i} className="py-2 border-b border-gray-200/50">
                        <div className="flex justify-between">
                          <span>- - - - - - - - -</span>
                          <span>- - - - - - - -</span>
                          <span>- - - - - - - -</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </td>
              </tr>
            ) : (
              topics.map((topic, index) => (
                <tr
                  key={topic.id}
                  className={`hover:bg-blue-100/50 transition-colors ${
                    index !== topics.length - 1 ? 'border-b border-gray-200' : ''
                  }`}
                >
                  <td className="px-6 py-4">
                    <Link
                      to={`/topic/${topic.id}`}
                      className="text-blue-700 hover:text-blue-900 font-medium hover:underline"
                    >
                      {topic.title}
                    </Link>
                    {topic.category && (
                      <span className="ml-2 px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">
                        {topic.category}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-gray-700">{topic.postCreator || '-'}</td>
                  <td className="px-6 py-4 text-gray-600 text-sm">
                    {topic.lastPostDate?.toLocaleDateString() || '-'}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default NonAnchoredTopics;
