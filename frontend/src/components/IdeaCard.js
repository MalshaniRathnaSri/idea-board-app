'use client';

export default function IdeaCard({ idea, onUpvote }) {
  return (
    <div className="p-4 border rounded-lg shadow-md flex justify-between items-center">
      <p>{idea.text}</p>
      <button
        onClick={() => onUpvote(idea.id)}
        className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
      >
        👍 {idea.upvotes}
      </button>
    </div>
  );
}
