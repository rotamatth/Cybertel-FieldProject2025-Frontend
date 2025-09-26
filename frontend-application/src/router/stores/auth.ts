import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as null | { username: string },
    token: null as null | string
  }),
  actions: {
    login(username: string, token: string) {
      this.user = { username }
      this.token = token
    },
    logout() {
      this.user = null
      this.token = null
    }
  }
})