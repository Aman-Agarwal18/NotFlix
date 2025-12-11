"use client"; // This component runs in the browser

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SearchBox() {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!search) return;
    // Redirects to /search/YOUR_QUERY (You'll need to create this page later if you haven't)
    router.push(`/search/${search}`); 
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mt-6 relative group">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <svg className="h-5 w-5 text-gray-400 group-focus-within:text-red-500 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <input 
        type="text" 
        placeholder="Search for movies..." 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="block w-full pl-10 pr-3 py-3 border border-transparent rounded-full leading-5 bg-gray-800/80 text-gray-300 placeholder-gray-400 focus:outline-none focus:bg-gray-900 focus:text-white focus:ring-2 focus:ring-red-600 sm:text-sm transition backdrop-blur-sm"
      />
    </form>
  );
}