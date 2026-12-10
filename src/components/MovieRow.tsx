import Image from "next/image";
import Link from "next/link";

export default function MovieRow({ title, movies }: { title: string, movies: any[] }) {
  if (!movies) return null;
  return (
    <div className="mb-12 px-8">
      <h2 className="text-xl font-semibold mb-4 text-gray-200">{title}</h2>
      <div className="flex gap-4 overflow-x-scroll hide-scrollbar pb-8 pt-2">
        {movies.map((movie) => (
          <Link href={`/watch/${movie.id}`} key={movie.id} className="relative flex-shrink-0 w-40 md:w-56 cursor-pointer transition-transform duration-300 hover:scale-105 hover:z-10">
            <div className="relative aspect-[2/3] w-full rounded-md overflow-hidden">
              <Image src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title || movie.name} fill className="object-cover" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
