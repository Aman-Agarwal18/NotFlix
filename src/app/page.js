import Link from 'next/link';
import Image from 'next/image';
import SearchBox from '@/components/SearchBox'; // <--- IMPORTED HERE

// --- SERVER SIDE FETCHING HELPER ---
async function fetchMovies(endpoint) {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) return [];

  const separator = endpoint.includes('?') ? '&' : '?';
  const url = `https://api.themoviedb.org/3/${endpoint}${separator}api_key=${apiKey}&language=en-US`;

  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error('Fetch failed');
    const data = await res.json();
    return data.results || [];
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function Home() {
  const trendingMovies = await fetchMovies('trending/movie/week');
  const topRatedMovies = await fetchMovies('movie/top_rated');
  const actionMovies = await fetchMovies('discover/movie?with_genres=28');
  const comedyMovies = await fetchMovies('discover/movie?with_genres=35');

  const bannerMovie = trendingMovies[Math.floor(Math.random() * trendingMovies.length)];

  return (
    <div className="bg-gray-900 min-h-screen text-white pb-10">
      
      {/* --- HERO BANNER --- */}
      {bannerMovie && (
        <div className="relative h-[80vh] w-full flex flex-col justify-end pb-20 px-8">
          
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
             <Image 
                src={`https://image.tmdb.org/t/p/original${bannerMovie.backdrop_path}`}
                alt={bannerMovie.title}
                fill
                className="object-cover opacity-50"
                priority
             />
             <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />
          </div>

          {/* Banner Content */}
          <div className="relative z-10 max-w-3xl space-y-6">
             <h1 className="text-5xl md:text-7xl font-extrabold text-white drop-shadow-xl tracking-tight">
                {bannerMovie.title}
             </h1>
             <p className="text-gray-200 line-clamp-3 text-lg md:text-xl drop-shadow-md max-w-2xl">
                {bannerMovie.overview}
             </p>
             
             {/* ACTIONS + SEARCH BAR CONTAINER */}
             <div className="flex flex-col md:flex-row gap-4 items-start md:items-center mt-6">
                <div className="flex gap-4">
                  <Link href={`/movie/${bannerMovie.id}`} className="bg-white text-black px-8 py-3 rounded font-bold hover:bg-gray-200 transition flex items-center gap-2">
                     <span>▶</span> Play
                  </Link>
                  <Link href="/dashboard" className="bg-gray-600/80 text-white px-8 py-3 rounded font-bold hover:bg-gray-500 transition backdrop-blur-sm">
                     Analytics
                  </Link>
                </div>
                
                {/* SEARCH BAR INSERTED HERE */}
                <div className="w-full md:w-auto md:ml-4">
                  <SearchBox />
                </div>
             </div>

          </div>
        </div>
      )}

      {/* --- MOVIE ROWS --- */}
      <div className="px-8 space-y-12 -mt-10 relative z-20">
        <MovieRow title="🔥 Trending Now" movies={trendingMovies} />
        <MovieRow title="⭐ Top Rated" movies={topRatedMovies} />
        <MovieRow title="💥 Action Thrillers" movies={actionMovies} />
        <MovieRow title="😂 Comedies" movies={comedyMovies} />
      </div>

    </div>
  );
}

// --- SIMPLE ROW COMPONENT ---
function MovieRow({ title, movies }) {
  if (!movies || movies.length === 0) return null;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-gray-100 pl-2 border-l-4 border-red-600">
        {title}
      </h2>
      <div className="flex overflow-x-scroll scrollbar-hide gap-4 pb-4 px-2">
        {movies.map((movie) => (
           <Link key={movie.id} href={`/movie/${movie.id}`} className="min-w-[160px] md:min-w-[200px] transition transform hover:scale-105 hover:z-50 duration-300">
             <div className="relative h-[250px] md:h-[300px] rounded-lg overflow-hidden border border-gray-800 shadow-lg">
               {movie.poster_path ? (
                 <Image 
                   src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                   alt={movie.title}
                   fill
                   className="object-cover"
                   sizes="(max-width: 768px) 160px, 200px"
                 />
               ) : (
                 <div className="h-full w-full bg-gray-800 flex items-center justify-center text-xs p-2 text-center">No Image</div>
               )}
             </div>
           </Link>
        ))}
      </div>
    </div>
  );
}