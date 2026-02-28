import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { albumService } from "@/services/albumService";
import { getErrorMessage, isUnauthorized } from "@/services/errorHandler";
import { authStore } from "@/state/authStore";

export function AlbumDetailPage() {
  const { albumId } = useParams();
  const [album, setAlbum] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!albumId) return;
    const fetchAlbum = async () => {
      try {
        const data = await albumService.getById(albumId);
        setAlbum(data);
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
    fetchAlbum();
  }, [albumId, navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-4">
          <svg className="animate-spin h-8 w-8 text-violet-500" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-gray-400">Loading album...</p>
        </div>
      </div>
    );
  }

  if (error || !album) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-8 max-w-md text-center">
          <p className="text-red-400 font-medium">{error || "Album not found"}</p>
          <Link to="/dashboard/albums" className="mt-4 inline-block text-sm text-violet-400 hover:text-violet-300">
            ← Back to albums
          </Link>
        </div>
      </div>
    );
  }

  const tracks = album.musics ?? [];

  return (
    <div>
      {/* Back link */}
      <Link to="/dashboard/albums" className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white mb-6 transition-colors">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
        Back to albums
      </Link>

      {/* Album header */}
      <div className="flex flex-col sm:flex-row gap-6 mb-10">
        <div className="flex-shrink-0 w-48 h-48 sm:w-56 sm:h-56 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center shadow-2xl shadow-violet-500/20">
          <svg className="h-20 w-20 text-white/30" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
          </svg>
        </div>
        <div className="flex flex-col justify-end">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">Album</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-3">{album.title}</h1>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span className="font-medium text-white">{album.artist?.username ?? "Unknown"}</span>
            <span>•</span>
            <span>{tracks.length} {tracks.length === 1 ? "song" : "songs"}</span>
          </div>
        </div>
      </div>

      {/* Track list */}
      {tracks.length === 0 ? (
        <div className="text-center py-12 bg-white/5 rounded-2xl border border-white/5">
          <p className="text-gray-400">This album has no tracks yet</p>
        </div>
      ) : (
        <div className="space-y-1">
          {/* Table header */}
          <div className="grid grid-cols-[40px_1fr_auto] gap-4 px-4 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-white/5">
            <span>#</span>
            <span>Title</span>
            <span>Play</span>
          </div>

          {tracks.map((track, index) => (
            <div
              key={track._id}
              className="group grid grid-cols-[40px_1fr_auto] gap-4 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors items-center"
            >
              <span className="text-sm text-gray-500 group-hover:text-white tabular-nums">{index + 1}</span>
              <div className="min-w-0">
                <p className="text-white font-medium truncate">{track.title}</p>
                <p className="text-xs text-gray-400 truncate">{track.artist?.username ?? album.artist?.username ?? ""}</p>
              </div>
              {track.uri && (
                <audio
                  controls
                  className="h-8 max-w-[200px]"
                  preload="none"
                >
                  <source src={track.uri.startsWith("http") ? track.uri : `http://localhost:3000${track.uri}`} />
                </audio>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
