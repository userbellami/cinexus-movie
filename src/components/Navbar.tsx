import { Search, Bell, User } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-gradient-to-b from-black/90 to-transparent px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <Link href="/" className="text-3xl font-black text-red-600 tracking-tighter">CINEXUS</Link>
        <div className="hidden md:flex gap-4 text-sm text-gray-300">
          <Link href="/" className="hover:text-white">Home</Link>
          <Link href="/" className="hover:text-white">TV Shows</Link>
          <Link href="/" className="hover:text-white">Movies</Link>
        </div>
      </div>
      <div className="flex items-center gap-6 text-white">
        <Search className="w-6 h-6 cursor-pointer" />
        <Bell className="w-6 h-6 cursor-pointer" />
        <User className="w-8 h-8 cursor-pointer bg-gray-600 rounded p-1" />
      </div>
    </nav>
  );
}
