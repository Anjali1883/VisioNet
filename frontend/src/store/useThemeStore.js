import { create } from 'zustand'

export const useThemeStore = create((set) => ({
    theme: localStorage.getItem('VisioNet-theme') || "forest",
    setTheme: (theme) => {
        localStorage.setItem('VisioNet-theme', theme);
        set({theme});
    },
}));
