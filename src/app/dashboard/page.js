import Link from 'next/link';
import AnalyticsCharts from '@/components/AnalyticsCharts';

// Helper function to fetch specific analytics data safely
async function getMovies(sortBy) {
  const apiKey = process.env.TMDB_API_KEY;
  
  if (!apiKey) {
    console.error("❌ ERROR: TMDB_API_KEY is missing in .env.local");
    return { results: [] }; // Return empty data so the app doesn't crash
  }

  const url = `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&language=en-US&sort_by=${sortBy}&include_adult=false&vote_count.gte=1000&page=1`;

  try {
    const res = await fetch(url, { next: { revalidate: 3600 } }); // Cache for 1 hour
    
    if (!res.ok) {
      console.error(`❌ API Error for ${sortBy}: ${res.status} ${res.statusText}`);
      return { results: [] };
    }

    return await res.json();
  } catch (error) {
    console.error(`❌ Network Error for ${sortBy}:`, error);
    return { results: [] };
  }
}

export default async function Dashboard() {
  // 1. Fetch Highest Revenue (Money Makers)
  const revenueData = await getMovies('revenue.desc');
  
  // 2. Fetch Top Rated (Critical Hits)
  const ratingData = await getMovies('vote_average.desc');

  // Ensure results exist to prevent crashing on .map
  const revenueMovies = revenueData.results || [];
  const topRatedMovies = ratingData.results || [];

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans p-8">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-10 border-b border-gray-700 pb-4">
        <h1 className="text-4xl font-extrabold text-red-600 tracking-tighter">NOTFLIX <span className="text-white text-2xl font-light">| Analytics</span></h1>
        <Link href="/" className="bg-gray-700 px-5 py-2 rounded hover:bg-gray-600 transition font-bold">
            ← Back to Home
        </Link>
      </div>

      {/* HYBRID VISUAL SECTION (Client Side) */}
      <AnalyticsCharts 
        revenueMovies={revenueMovies} 
        topRatedMovies={topRatedMovies} 
      />

      {/* DATA TABLES SECTION (Server Side) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* CHART 1: Table */}
        <div className="bg-black rounded-xl border border-gray-800 overflow-hidden shadow-2xl">
           <div className="bg-green-900/20 p-4 border-b border-gray-800">
              <h2 className="text-xl font-bold text-green-400 flex items-center gap-2">
                 💰 All-Time Box Office Kings
              </h2>
           </div>
           <div className="p-4">
              {/* Keep your existing Table code here... */}
              {revenueMovies.length === 0 ? (
                <p className="text-red-400">Failed to load data.</p>
              ) : (
                <table className="w-full text-left">
                   <thead>
                      <tr className="text-gray-500 text-sm border-b border-gray-800">
                         <th className="pb-2">Rank</th>
                         <th className="pb-2">Title</th>
                         <th className="pb-2 text-right">Release</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-800">
                      {revenueMovies.slice(0, 10).map((movie, index) => (
                         <tr key={movie.id} className="hover:bg-gray-900 transition group cursor-default">
                            <td className="py-3 text-gray-400 font-mono">#{index + 1}</td>
                            <td className="py-3 font-bold text-lg group-hover:text-red-500 transition">
                               <Link href={`/movie/${movie.id}`}>{movie.title}</Link>
                            </td>
                            <td className="py-3 text-right text-gray-500">
                                {movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}
                            </td>
                         </tr>
                      ))}
                   </tbody>
                </table>
              )}
           </div>
        </div>

        {/* CHART 2: List */}
        <div className="bg-black rounded-xl border border-gray-800 overflow-hidden shadow-2xl">
           <div className="bg-yellow-900/20 p-4 border-b border-gray-800">
              <h2 className="text-xl font-bold text-yellow-400 flex items-center gap-2">
                 ⭐ Critical Masterpieces
              </h2>
           </div>
           <div className="p-4">
              {/* Keep your existing List code here... */}
              {topRatedMovies.length === 0 ? (
                 <p className="text-red-400">Failed to load data.</p>
              ) : (
                <ul className="space-y-3">
                   {topRatedMovies.slice(0, 10).map((movie, index) => (
                      <li key={movie.id} className="flex items-center justify-between p-3 bg-gray-900/50 rounded hover:bg-gray-800 transition">
                         <div className="flex items-center gap-4">
                            <span className={`text-2xl font-bold ${index < 3 ? 'text-yellow-500' : 'text-gray-600'}`}>
                               {index + 1}
                            </span>
                            <div>
                               <Link href={`/movie/${movie.id}`} className="font-bold hover:underline">
                                  {movie.title}
                               </Link>
                               <p className="text-xs text-gray-400">{movie.vote_count} verified votes</p>
                            </div>
                         </div>
                         <div className="bg-yellow-500 text-black font-bold px-2 py-1 rounded text-sm">
                            {movie.vote_average.toFixed(1)}
                         </div>
                      </li>
                   ))}
                </ul>
              )}
           </div>
        </div>

      </div>
    </div>
  );
}