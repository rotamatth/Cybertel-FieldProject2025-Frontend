import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as null | { username: string },
    token: null as null | string
  }),
  getters: {
    isLoggedIn: (state) => !!state.token
  },
  actions: {
    login(username: string, password: string) {
      this.user = { username }
      this.token = password
      console.log(this.isLoggedIn)
    },
    logout() {
      this.user = null
      this.token = null
    }
  }
})