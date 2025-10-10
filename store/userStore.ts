import { create } from 'zustand'
import {persist} from 'zustand/middleware'
import { StateCreator, StoreApi } from 'zustand'

interface User {
  id: string
  email: string
  username?: string
  botName?: string
}

interface UserStore {
  user: User | null
  isAuthenticated: boolean
  loading: boolean
  setUser: (user: User) => void
  clearUser: () => void
  setLoading: (value: boolean) => void
}


interface UserStoreState {
    user: User | null
    isAuthenticated: boolean
}

interface UserStoreActions {
    setUser: (user: User) => void
    clearUser: () => void
}

type UserStorePersist = UserStoreState & UserStoreActions

export const useUserStore = create<UserStorePersist>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            setUser: (user: User) => set({ user, isAuthenticated: true }),
            clearUser: () => set({ user: null, isAuthenticated: false }),
        }),
        { name: 'user-storage' } 
    )
)
