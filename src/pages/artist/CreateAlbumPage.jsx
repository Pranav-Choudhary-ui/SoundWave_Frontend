import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { musicService } from "@/services/musicService";
import { albumService } from "@/services/albumService";
import { getErrorMessage, isUnauthorized } from "@/services/errorHandler";
import { authStore } from "@/state/authStore";

export function CreateAlbumPage() {
  const [title, setTitle] = useState("");
  const [musics, setMusics] = useState([]);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [loadingMusics, setLoadingMusics] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMusics = async () => {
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
        setLoadingMusics(false);
      }
    };
    fetchMusics();
  }, [navigate]);

  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!title.trim()) {
      setError("Please enter an album title");
      return;
    }
    if (title.trim().length > 200) {
      setError("Title is too long (max 200 characters)");
      return;
    }
    if (selectedIds.size === 0) {
      setError("Please select at least one track");
      return;
    }

    setLoading(true);
    try {
      const album = await albumService.create({
        title: title.trim(),
        musics: Array.from(selectedIds),
      });
      setSuccess(`Album "${album.title}" created successfully!`);
      setTitle("");
      setSelectedIds(new Set());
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

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Create Album</h1>
        <p className="text-gray-400 mt-1">Organize your tracks into a collection</p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
        {error && (
          <div className="mb-6 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 px-4 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-sm">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Album Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
              placeholder="Enter album title"
              maxLength={200}
            />
          </div>

          {/* Track selection */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Select Tracks
              {selectedIds.size > 0 && (
                <span className="ml-2 text-violet-400">({selectedIds.size} selected)</span>
              )}
            </label>

            {loadingMusics ? (
              <div className="flex items-center justify-center py-8">
                <svg className="animate-spin h-6 w-6 text-violet-500" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              </div>
            ) : musics.length === 0 ? (
              <div className="text-center py-8 bg-white/5 rounded-xl border border-white/5">
                <p className="text-gray-400 text-sm">No tracks available. Upload some music first!</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-80 overflow-y-auto rounded-xl border border-white/10 p-2">
                {musics.map((music) => {
                  const isSelected = selectedIds.has(music._id);
                  return (
                    <button
                      key={music._id}
                      type="button"
                      onClick={() => toggleSelect(music._id)}
                      className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all ${
                        isSelected
                          ? "bg-violet-500/20 border border-violet-500/30"
                          : "bg-white/5 border border-transparent hover:bg-white/10"
                      }`}
                    >
                      {/* Checkbox */}
                      <div
                        className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                          isSelected
                            ? "bg-violet-500 border-violet-500"
                            : "border-gray-500"
                        }`}
                      >
                        {isSelected && (
                          <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-white text-sm font-medium truncate">{music.title}</p>
                        <p className="text-xs text-gray-400 truncate">{music.artist?.username ?? ""}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || loadingMusics}
            className="w-full py-3 px-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white font-medium rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-violet-500/25"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Creating album...
              </span>
            ) : (
              "Create Album"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
