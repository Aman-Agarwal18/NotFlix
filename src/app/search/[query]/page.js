import Link from 'next/link';
import Image from 'next/image';

async function searchMovies(term) {
  const apiKey = process.env.TMDB_API_KEY;
  const url = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${encodeURIComponent(term)}&language=en-US&page=1&include_adult=false`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    return data.results || [];
  } catch (error) {
    console.error(error);
    return [];
  }
}

// ⚠️ CHANGE: We accept 'props' instead of destructuring '{ params }' directly
export default async function SearchPage(props) {
  
  // ⚠️ FIX FOR NEXT.JS 15: We must await the params object
  const params = await props.params; 
  
  // Now we can safely read the query
  const searchTerm = decodeURIComponent(params.query);
  const movies = await searchMovies(searchTerm);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
        <div>
           <h1 className="text-3xl font-bold">Search Results</h1>
           <p className="text-gray-400 mt-1">
             Found {movies.length} results for <span className="text-red-500 font-bold">"{searchTerm}"</span>
           </p>
        </div>
        <Link href="/" className="bg-gray-700 px-4 py-2 rounded hover:bg-gray-600 transition">
           ← Back Home
        </Link>
      </div>

      {/* RESULTS GRID */}
      {movies.length === 0 ? (
        <div className="text-center py-20">
           <h2 className="text-2xl font-bold text-gray-500">No movies found.</h2>
           <p className="text-gray-600">Try searching for something else.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {movies.map((movie) => (
            <Link key={movie.id} href={`/movie/${movie.id}`} className="group relative bg-black rounded-xl overflow-hidden border border-gray-800 shadow-lg hover:scale-105 transition duration-300">
               <div className="aspect-[2/3] relative w-full">
                  {movie.poster_path ? (
                    <Image 
                       src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                       alt={movie.title}
                       fill
                       className="object-cover group-hover:opacity-75 transition"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-800 text-gray-500">No Image</div>
                  )}
               </div>
               <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition duration-300">
                  <h3 className="font-bold text-sm text-white line-clamp-1">{movie.title}</h3>
                  <div className="flex justify-between items-center mt-1">
                     <span className="text-xs text-yellow-400">⭐ {movie.vote_average.toFixed(1)}</span>
                  </div>
               </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}