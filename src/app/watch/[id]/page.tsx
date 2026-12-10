import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function WatchPage({ params }: { params: { id: string } }) {
  const res = await fetch(`https://api.themoviedb.org/3/movie/${params.id}?api_key=e24eb2bf20bf0c7c12e076960d639e6f`);
  const movie = await res.json();

  return (
    <div className="h-screen w-full bg-black flex flex-col relative">
      <div className="absolute top-0 w-full p-8 z-50 flex items-center bg-gradient-to-b from-black/80 to-transparent">
        <Link href="/" className="flex items-center gap-2 text-white hover:text-red-500 font-bold transition">
          <ArrowLeft className="w-6 h-6" /> Back to Cinexus
        </Link>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <video controls autoPlay className="w-full max-h-screen aspect-video" poster={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}>
          <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="absolute bottom-0 w-full p-12 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none">
        <h1 className="text-4xl font-bold text-white mb-2">{movie.title}</h1>
        <p className="text-gray-300 max-w-3xl line-clamp-2">{movie.overview}</p>
      </div>
    </div>
  );
}
