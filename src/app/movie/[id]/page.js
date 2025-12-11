import Link from 'next/link';

async function getMovie(id) {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.TMDB_API_KEY}&append_to_response=credits`
  );
  return res.json();
}

export default async function MoviePage({ params }) {
  // We wait for the ID from the URL (e.g., movie/123)
  const { id } = await params;
  const movie = await getMovie(id);

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Back Button */}
      <Link href="/" className="absolute top-5 left-5 z-50 bg-red-600 px-4 py-2 rounded font-bold hover:bg-red-700">
        ← Back
      </Link>

      {/* Big Backdrop Image */}
      <div 
        className="relative h-[60vh] w-full bg-cover bg-center" 
        style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        <div className="absolute bottom-0 p-8">
           <h1 className="text-5xl font-extrabold mb-2">{movie.title}</h1>
           <p className="text-green-400 font-bold text-xl">
             {Math.round(movie.vote_average * 10)}% Match • {movie.runtime} min
           </p>
           <p className="text-gray-300 italic mt-2 text-lg">{movie.tagline}</p>
        </div>
      </div>

      {/* Overview & Cast */}
      <div className="p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-2 text-red-600">Overview</h2>
        <p className="text-lg text-gray-300 mb-8">{movie.overview}</p>

        <h2 className="text-2xl font-bold mb-4 text-red-600">Top Cast</h2>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {movie.credits?.cast?.slice(0, 10).map((actor) => (
            <div key={actor.id} className="min-w-[100px] text-center">
               <img 
                 src={actor.profile_path ? `https://image.tmdb.org/t/p/w200${actor.profile_path}` : 'https://via.placeholder.com/150'} 
                 className="rounded-lg mb-2"
               />
               <p className="text-sm font-bold">{actor.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}