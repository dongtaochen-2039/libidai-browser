import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))
  const token = ref(localStorage.getItem('token') || null)

  const isLoggedIn = computed(() => !!user.value && !!token.value)

  const login = (userData, userToken) => {
    user.value = userData
    token.value = userToken
    localStorage.setItem('user', JSON.stringify(userData))
    localStorage.setItem('token', userToken)
  }

  const logout = () => {
    user.value = null
    token.value = null
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  const loginWithGoogle = async () => {
    console.log('Google login initiated')
    // 模拟谷歌登录流程
    // 在实际应用中，这里会跳转到谷歌登录页面
    // 然后通过回调获取用户信息
    
    // 模拟用户信息
    const userData = {
      email: 'google-user@gmail.com',
      name: 'Google User',
      picture: 'https://via.placeholder.com/150',
      provider: 'google'
    }
    
    // 模拟获取token
    const token = 'google-token-' + Date.now()
    
    // 登录用户
    login(userData, token)
    
    // 显示成功消息
    alert('Google sign-in successful!')
  }

  const loginWithTwitter = async () => {
    console.log('Twitter/X login initiated')
  }

  const loginWithWeChat = async () => {
    console.log('WeChat login initiated')
  }

  return {
    user,
    token,
    isLoggedIn,
    login,
    logout,
    loginWithGoogle,
    loginWithTwitter,
    loginWithWeChat
  }
})
