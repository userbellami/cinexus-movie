import Image from "next/image";
import Link from "next/link";
import { Play, Info } from "lucide-react";
import Navbar from "@/components/Navbar";
import MovieRow from "@/components/MovieRow";

const TMDB_KEY = "e24eb2bf20bf0c7c12e076960d639e6f";
const BASE_URL = "https://api.themoviedb.org/3";

export default async function Home() {
  const [trendingRes, topRatedRes] = await Promise.all([
    fetch(`${BASE_URL}/trending/movie/day?api_key=${TMDB_KEY}`, { next: { revalidate: 3600 } }),
    fetch(`${BASE_URL}/movie/top_rated?api_key=${TMDB_KEY}`, { next: { revalidate: 3600 } })
  ]);
  const trending = await trendingRes.json();
  const topRated = await topRatedRes.json();
  const hero = trending.results[0];

  return (
    <main className="min-h-screen bg-[#141414]">
      <Navbar />
      <div className="relative h-[85vh] w-full">
        <Image src={`https://image.tmdb.org/t/p/original${hero.backdrop_path}`} alt={hero.title} fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
        <div className="absolute bottom-[20%] left-8 max-w-2xl z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">{hero.title}</h1>
          <p className="text-lg text-gray-300 mb-8 line-clamp-3">{hero.overview}</p>
          <div className="flex gap-4">
            <Link href={`/watch/${hero.id}`} className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded font-bold hover:bg-gray-200 transition">
              <Play className="w-6 h-6 fill-black" /> Play
            </Link>
            <button className="flex items-center gap-2 bg-gray-500/70 text-white px-8 py-3 rounded font-bold hover:bg-gray-500/90 transition">
              <Info className="w-6 h-6" /> More Info
            </button>
          </div>
        </div>
      </div>
      <div className="relative z-20 -mt-32">
        <MovieRow title="Trending Now" movies={trending.results} />
        <MovieRow title="Top Rated" movies={topRated.results} />
      </div>
    </main>
  );
}
