import { create } from "zustand";

const useAppStore = create((set, get) => ({
    currentClicks: 0,
    setCurrentClicks: (amount) => set((state) => ({...state, currentClicks: amount})),
    leaderboard: [
        {userId: 1, email: "kto@deto.ru", clicks: 10},
        {userId: 2, email: "ktot@deto.ru", clicks: 1504},
        {userId: 3, email: "ktoto@deto.ru", clicks: 666},
        // {userId: 4, email: "ktotor@deto.ru", clicks: clicks},
    ]
}))

export default useAppStore