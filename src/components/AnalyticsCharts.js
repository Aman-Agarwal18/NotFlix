"use client"; // This makes it a Client Component (required for charts)

import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area 
} from 'recharts';

export default function AnalyticsCharts({ revenueMovies, topRatedMovies }) {
  

    if (!revenueMovies || !topRatedMovies) {
    return <div className="text-white">Loading Charts...</div>;
  }
  // Prepare data for the Revenue Chart
  const revenueData = revenueMovies.slice(0, 10).map(movie => ({
    name: movie.title.length > 15 ? movie.title.substring(0, 15) + '...' : movie.title,
    fullTitle: movie.title,
    revenue: movie.popularity * 1000000, // Simulating revenue based on popularity for demo (TMDB doesn't always give raw revenue in discovery)
  }));

  // Prepare data for Ratings Chart
  const ratingData = topRatedMovies.slice(0, 10).map(movie => ({
    name: movie.title.length > 15 ? movie.title.substring(0, 15) + '...' : movie.title,
    rating: movie.vote_average,
    votes: movie.vote_count
  }));

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 mb-10">
      
      {/* VISUAL 1: Popularity Trends (Area Chart) */}
      <div className="bg-black/50 border border-gray-800 rounded-xl p-6 shadow-xl">
        <h3 className="text-xl font-bold text-red-500 mb-6 flex items-center gap-2">
          📈 Popularity Trends
        </h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorPop" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} angle={-45} textAnchor="end" height={60} />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#ef4444" fillOpacity={1} fill="url(#colorPop)" name="Popularity Score" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* VISUAL 2: Critical Ratings (Bar Chart) */}
      <div className="bg-black/50 border border-gray-800 rounded-xl p-6 shadow-xl">
        <h3 className="text-xl font-bold text-yellow-500 mb-6 flex items-center gap-2">
          📊 Critic Ratings vs Volume
        </h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ratingData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} angle={-45} textAnchor="end" height={60}/>
              <YAxis stroke="#9ca3af" domain={[0, 10]} />
              <Tooltip 
                 cursor={{fill: '#374151', opacity: 0.4}}
                 contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
              />
              <Bar dataKey="rating" fill="#eab308" name="Vote Average (0-10)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}