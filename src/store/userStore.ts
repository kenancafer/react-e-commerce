import { create } from "zustand";
interface UserState {
  firstName: string | null;
  lastName: string | null;
  isAuthenticated: boolean;
  setUser: (user: { firstName: string; lastName: string }) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  firstName: null,
  lastName: null,
  isAuthenticated: false,

  setUser: (user) =>
    set({
      firstName: user.firstName,
      lastName: user.lastName,
      isAuthenticated: true,
    }),

  logout: () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    set({ firstName: null, lastName: null, isAuthenticated: false });
  },
}));
