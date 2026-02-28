import { apiClient } from "@/repositories/apiClient";

class AlbumService {
  async getAll() {
    const res = await apiClient.get("/api/music/albums");
    return res.albums;
  }

  async getById(albumId) {
    const res = await apiClient.get(`/api/music/albums/${albumId}`);
    if (res.album) return res.album;
    return res;
  }

  async create(payload) {
    const res = await apiClient.post("/api/music/album", payload);
    return res.album;
  }
}

export const albumService = new AlbumService();
