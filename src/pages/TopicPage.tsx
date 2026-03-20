import { useParams, Link } from 'react-router-dom';
import { mockTopics } from '../data/mockData';

function TopicPage() {
  const { id } = useParams<{ id: string }>();
  const topic = mockTopics.find(t => t.id === id);

  if (!topic) {
    return (
      <div className="w-full max-w-5xl bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Topic Not Found</h1>
        <Link to="/" className="text-blue-600 hover:text-blue-800 underline">
          ← Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-100 to-slate-200 p-8 border-b-4 border-slate-300">
        <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium mb-4 inline-block">
          ← Back to Forum
        </Link>
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
          {topic.isAnchored && <span className="text-2xl">📌</span>}
          {topic.title}
        </h1>
        {topic.category && (
          <span className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
            {topic.category}
          </span>
        )}
      </div>

      {/* Topic Content */}
      <div className="p-8">
        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mb-6">
          <p className="text-gray-700">
            {topic.isAnchored 
              ? 'This is a permanent space for ongoing discussion. Jump in anytime to share discoveries, ask questions, or engage with what others have posted.'
              : 'Join the discussion and share your thoughts, experiences, and recommendations.'}
          </p>
        </div>

        {/* Sample Posts */}
        <div className="space-y-4">
          {topic.lastPost && (
            <div className="border border-gray-200 rounded-lg p-6 bg-white hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {topic.postCreator?.[0]?.toUpperCase() || 'A'}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-gray-800">{topic.postCreator || 'Anonymous'}</span>
                    <span className="text-sm text-gray-500">
                      {topic.lastPostDate?.toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {topic.lastPost}
                  </p>
                  <div className="mt-3 flex gap-4 text-sm">
                    <button className="text-blue-600 hover:text-blue-800 font-medium">Reply</button>
                    <button className="text-gray-500 hover:text-gray-700">Like</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Additional sample posts for anchored topics */}
          {topic.isAnchored && (
            <>
              <div className="border border-gray-200 rounded-lg p-6 bg-white hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    C
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold text-gray-800">community_member</span>
                      <span className="text-sm text-gray-500">Yesterday</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      Great discussion happening here! Adding my perspective...
                    </p>
                    <div className="mt-3 flex gap-4 text-sm">
                      <button className="text-blue-600 hover:text-blue-800 font-medium">Reply</button>
                      <button className="text-gray-500 hover:text-gray-700">Like</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-6 bg-white hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    M
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold text-gray-800">moderator</span>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">MOD</span>
                      <span className="text-sm text-gray-500">2 days ago</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      This is exactly the kind of thoughtful conversation we love to see. Keep it going!
                    </p>
                    <div className="mt-3 flex gap-4 text-sm">
                      <button className="text-blue-600 hover:text-blue-800 font-medium">Reply</button>
                      <button className="text-gray-500 hover:text-gray-700">Like</button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Reply Box */}
        <div className="mt-8 bg-gray-50 border-2 border-gray-300 rounded-xl p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Add Your Thoughts</h3>
          <textarea 
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 resize-none" 
            rows={4} 
            placeholder="Share your perspective, recommendations, or insights..."
          />
          <button className="mt-3 px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
            Post Reply
          </button>
        </div>
      </div>
    </div>
  );
}

export default TopicPage;
