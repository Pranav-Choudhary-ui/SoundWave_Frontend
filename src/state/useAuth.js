import { useSyncExternalStore } from "react";
import { authStore } from "./authStore";

export function useAuth() {
  const user = useSyncExternalStore(
    (cb) => authStore.subscribe(cb),
    () => authStore.getSnapshot()
  );

  return {
    user,
    isAuthenticated: user !== null,
    role: user?.role ?? null,
    isArtist: user?.role === "artist",
    isUser: user?.role === "user",
  };
}
