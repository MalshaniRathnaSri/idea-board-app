import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-5xl font-bold mb-4">Welcome to Idea Board</h1>
      <p className="text-lg mb-6 text-center max-w-xl">
        Share your ideas anonymously and upvote your favorite ones.
      </p>
      <Link href="/idea-board">
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Go to Idea Board
        </button>
      </Link>
    </div>
  );
}
