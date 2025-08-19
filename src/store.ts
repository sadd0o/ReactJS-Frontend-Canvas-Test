import { create } from "zustand";

export interface Rectangle {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

interface Store {
  rectangles: Rectangle[];
  addRectangle: (rect: Rectangle) => void;
  updateRectangle: (rect: Rectangle) => void;
  setRectangles: (rects: Rectangle[]) => void;
}

export const useStore = create<Store>((set) => ({
  rectangles: [],
  addRectangle: (rect) => set((s) => ({ rectangles: [...s.rectangles, rect] })),
  updateRectangle: (rect) =>
    set((s) => ({
      rectangles: s.rectangles.map((r) => (r.id === rect.id ? rect : r)),
    })),
  setRectangles: (rects) => set({ rectangles: rects }),
}));
