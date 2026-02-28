import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
// CHANGED: Using musicService instead of the old albumService
import { musicService } from "@/services/musicService"; 
import { getErrorMessage, isUnauthorized } from "@/services/errorHandler";
import { authStore } from "@/state/authStore";

export function AlbumsListPage() {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAlbums = async () => {
      try {
        // CHANGED: Calling getAllAlbums() from musicService
        const data = await musicService.getAllAlbums();
        setAlbums(data || []);
      } catch (err) {
        if (isUnauthorized(err)) {
          authStore.clear();
          navigate("/login");
          return;
        }
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    fetchAlbums();
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-4">
          <svg className="animate-spin h-8 w-8 text-violet-500" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-gray-400">Loading albums...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-8 max-w-md text-center">
          <p className="text-red-400 font-medium">{error}</p>
          <button onClick={() => window.location.reload()} className="mt-4 text-sm text-violet-400 hover:text-violet-300">
            Try again
          </button>
        </div>
      </div>
    );
  }

  const gradients = [
    "from-violet-500 to-fuchsia-500",
    "from-cyan-500 to-blue-500",
    "from-emerald-500 to-teal-500",
    "from-orange-500 to-red-500",
    "from-pink-500 to-rose-500",
    "from-amber-500 to-yellow-500",
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Albums</h1>
        <p className="text-gray-400 mt-1">Browse music collections</p>
      </div>

      {albums.length === 0 ? (
        <div className="text-center py-20">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-white/5 mb-4">
            <svg className="h-10 w-10 text-gray-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-300">No albums yet</h3>
          <p className="text-gray-500 mt-1">Check back later for new albums</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {albums.map((album, index) => (
            <Link
              key={album._id}
              to={`/dashboard/albums/${album._id}`}
              className="group"
            >
              <div className="aspect-square rounded-2xl bg-gradient-to-br overflow-hidden relative shadow-lg group-hover:shadow-xl transition-all group-hover:scale-[1.02]">
                <div className={`absolute inset-0 bg-gradient-to-br ${gradients[index % gradients.length]} opacity-80`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="h-16 w-16 text-white/30" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
                  </svg>
                </div>
                <div className="absolute inset-0 flex items-end p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="h-10 w-10 rounded-full bg-violet-500 shadow-xl flex items-center justify-center ml-auto">
                    <svg className="h-5 w-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="mt-3 px-1">
                <h3 className="text-white font-medium truncate text-sm">{album.title}</h3>
                <p className="text-xs text-gray-400 truncate mt-0.5">{album.artist?.username ?? "Unknown"}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}