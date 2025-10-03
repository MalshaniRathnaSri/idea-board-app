'use client';

import { useEffect, useState } from 'react';
import IdeaCard from '@/components/IdeaCard';

export default function IdeaBoardPage() {
    const [ideas, setIdeas] = useState([]);
    const [text, setText] = useState('');

    const API_URL =
        process.env.NEXT_PUBLIC_API_URL ||
        (typeof window !== 'undefined' ? 'http://localhost:5000' : 'http://backend:5000');

    const fetchIdeas = async () => {
        const res = await fetch(`${API_URL}/api/ideas`);
        const data = await res.json();
        setIdeas(data);
    };

    useEffect(() => {
        fetchIdeas();
    }, []);

    const submitIdea = async (e) => {
        e.preventDefault();
        if (!text) return;
        await fetch(`${API_URL}/api/ideas`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text }),
        });
        setText('');
        fetchIdeas();
    };

    const upvoteIdea = async (id) => {
        await fetch(`${API_URL}/api/ideas/${id}/upvote`, { method: 'POST' });
        fetchIdeas();
    };

    return (
        <div className="min-h-screen p-8 bg-gray-100">
            <h1 className="text-4xl font-bold mb-6 text-center">Idea Board</h1>

            <form onSubmit={submitIdea} className="mb-6 flex gap-2 justify-center">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    maxLength={280}
                    placeholder="Type your idea..."
                    className="p-2 border rounded w-1/2"
                />
                <button className="px-4 bg-blue-600 text-white rounded hover:bg-blue-700">
                    Submit
                </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ideas.map((idea) => (
                    <IdeaCard key={idea.id} idea={idea} onUpvote={upvoteIdea} />
                ))}
            </div>
        </div>
    );
}
