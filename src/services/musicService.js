import { apiClient } from "@/repositories/apiClient";

class MusicService {
  /**
   * Fetch all individual tracks
   * GET /api/musics
   */
  async getAll() {
    const res = await apiClient.get("/api/musics");
    return res.musics;
  }

  /**
   * Fetch all albums
   * GET /api/albums
   */
  async getAllAlbums() {
    const res = await apiClient.get("/api/albums");
    return res.albums;
  }

  /**
   * Fetch a single album by its ID
   * GET /api/albums/:id
   */
  async getAlbumById(id) {
    const res = await apiClient.get(`/api/albums/${id}`);
    return res.album;
  }

  /**
   * Upload a new track
   * POST /api/musics
   */
  async upload(file, title) {
    const formData = new FormData();
    formData.append("music", file);
    formData.append("title", title);
    const res = await apiClient.post("/api/musics", formData);
    return res.music;
  }
}

export const musicService = new MusicService();