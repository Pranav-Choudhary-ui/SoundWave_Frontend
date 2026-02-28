import { apiClient } from "@/repositories/apiClient";

class AlbumService {
  async getAll() {
    const res = await apiClient.get("/api/albums");
    return res.albums;
  }

  async getById(albumId) {
    const res = await apiClient.get(`/api/albums/${albumId}`);
    if (res.album) return res.album;
    return res;
  }

  async create(payload) {
    const res = await apiClient.post("/api/albums", payload);
    return res.album;
  }
}

export const albumService = new AlbumService();
