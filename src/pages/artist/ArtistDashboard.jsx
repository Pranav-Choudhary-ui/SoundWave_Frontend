import { Link } from "react-router-dom";
import { useAuth } from "@/state/useAuth";

export function ArtistDashboard() {
  const { user } = useAuth();

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white">
          Welcome back, {user?.username} 🎵
        </h1>
        <p className="text-gray-400 mt-1">Manage your music and albums</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {/* Upload Music Card */}
        <Link
          to="/artist/upload"
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 hover:border-violet-500/40 p-8 transition-all hover:shadow-xl hover:shadow-violet-500/10"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-violet-500/10 to-transparent rounded-full -translate-y-10 translate-x-10" />
          <div className="relative">
            <div className="h-14 w-14 rounded-2xl bg-violet-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <svg className="h-7 w-7 text-violet-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Upload Music</h2>
            <p className="text-gray-400 text-sm">Share your tracks with the world. Upload audio files and give them a title.</p>
          </div>
        </Link>

        {/* Create Album Card */}
        <Link
          to="/artist/album"
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 hover:border-cyan-500/40 p-8 transition-all hover:shadow-xl hover:shadow-cyan-500/10"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full -translate-y-10 translate-x-10" />
          <div className="relative">
            <div className="h-14 w-14 rounded-2xl bg-cyan-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <svg className="h-7 w-7 text-cyan-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 10.5v6m3-3H9m4.06-7.19l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Create Album</h2>
            <p className="text-gray-400 text-sm">Organize your music into albums. Select tracks and create a collection.</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
