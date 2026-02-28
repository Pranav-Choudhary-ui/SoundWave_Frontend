import { useState, useEffect } from "react";
import { musicService } from "@/services/musicService";
import { getErrorMessage, isUnauthorized } from "@/services/errorHandler";
import { useNavigate } from "react-router-dom";
import { authStore } from "@/state/authStore";

export function MusicListPage() {
  const [musics, setMusics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMusic = async () => {
      try {
        const data = await musicService.getAll();
        setMusics(data);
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
    fetchMusic();
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-4">
          <svg className="animate-spin h-8 w-8 text-violet-500" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-gray-400">Loading music...</p>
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

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">All Music</h1>
        <p className="text-gray-400 mt-1">Discover tracks from all artists</p>
      </div>

      {musics.length === 0 ? (
        <div className="text-center py-20">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-white/5 mb-4">
            <svg className="h-10 w-10 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-300">No music yet</h3>
          <p className="text-gray-500 mt-1">Check back later for new tracks</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {musics.map((music, index) => (
            <div
              key={music._id}
              className="group flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 rounded-xl transition-all cursor-pointer"
            >
              {/* Track number */}
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center">
                <span className="text-sm font-medium text-violet-400 group-hover:hidden">{index + 1}</span>
                <svg className="h-5 w-5 text-violet-400 hidden group-hover:block" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>

              {/* Track info */}
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-medium truncate">{music.title}</h3>
                <p className="text-sm text-gray-400 truncate">{music.artist?.username ?? "Unknown Artist"}</p>
              </div>

              {/* Audio player */}
              {music.uri && (
                <audio
                  controls
                  className="h-8 max-w-[200px] sm:max-w-[300px]"
                  preload="none"
                >
                  <source src={music.uri.startsWith("http") ? music.uri : `http://localhost:3000${music.uri}`} />
                </audio>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
