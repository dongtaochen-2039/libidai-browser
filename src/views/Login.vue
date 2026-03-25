<template>
  <div class="auth-page">
    <div class="auth-container">
      <div class="auth-card">
        <h1>{{ $t('auth.login') }}</h1>
        
        <form @submit.prevent="handleLogin" class="auth-form">
          <div class="form-group">
            <label>{{ $t('auth.email') }}</label>
            <input type="email" v-model="form.email" required placeholder="your@email.com" />
          </div>
          <div class="form-group">
            <label>{{ $t('auth.password') }}</label>
            <input type="password" v-model="form.password" required placeholder="********" />
          </div>
          <div class="form-options">
            <label class="remember-me">
              <input type="checkbox" v-model="form.remember" />
              <span>Remember me</span>
            </label>
            <router-link to="/forgot-password" class="forgot-link">
              {{ $t('auth.forgotPassword') }}
            </router-link>
          </div>
          <button type="submit" class="btn btn-primary btn-block">
            {{ $t('auth.login') }}
          </button>
        </form>

        <div class="auth-divider">
          <span>{{ $t('auth.loginWith') }}</span>
        </div>

        <div class="social-login">
          <div id="g_id_onload" data-client_id="YOUR_GOOGLE_CLIENT_ID" data-callback="handleGoogleSignIn"></div>
          <div class="g_id_signin social-btn google" data-type="standard" data-size="large" data-theme="outline" data-text="signin_with" data-shape="rectangular" data-logo_alignment="left"></div>

        </div>

        <p class="auth-footer">
          {{ $t('auth.noAccount') }}
          <router-link to="/register">{{ $t('auth.register') }}</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

// Google sign-in callback
onMounted(() => {
  window.handleGoogleSignIn = (response) => {
    console.log('Google sign-in response:', response)
    // Extract user info from the response
    const userData = {
      email: response.credential.split('.')[1],
      provider: 'google'
    }
    // Decode the JWT token to get user info
    try {
      const payload = JSON.parse(atob(response.credential.split('.')[1]))
      userData.email = payload.email
      userData.name = payload.name
      userData.picture = payload.picture
    } catch (e) {
      console.error('Error decoding token:', e)
    }
    // Log in the user
    authStore.login(userData, response.credential)
    // Show success message
    alert('Google sign-in successful!')
    // Redirect to account page
    router.push('/account')
  }
})

const form = ref({
  email: '',
  password: '',
  remember: false
})

const handleLogin = () => {
  authStore.login({ email: form.value.email }, 'mock-token')
  router.push('/account')
}

const loginWithGoogle = () => {
  authStore.loginWithGoogle()
  authStore.login({ email: 'google-user@gmail.com', provider: 'google' }, 'google-token')
  router.push('/account')
}


</script>

<style scoped>
.auth-page {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
}

.auth-container {
  width: 100%;
  max-width: 420px;
}

.auth-card {
  background: #fff;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.auth-card h1 {
  font-size: 28px;
  text-align: center;
  margin-bottom: 30px;
  color: #1a1a2e;
}

.auth-form {
  margin-bottom: 25px;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 14px;
}

.remember-me input {
  accent-color: #e94560;
}

.forgot-link {
  color: #e94560;
  font-size: 14px;
  text-decoration: none;
}

.forgot-link:hover {
  text-decoration: underline;
}

.btn-block {
  width: 100%;
  padding: 14px;
  font-size: 16px;
}

.auth-divider {
  text-align: center;
  position: relative;
  margin: 25px 0;
}

.auth-divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: #eee;
}

.auth-divider span {
  background: #fff;
  padding: 0 15px;
  position: relative;
  color: #999;
  font-size: 14px;
}

.social-login {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #fff;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.social-btn:hover {
  background: #f5f5f5;
  border-color: #ccc;
}

.social-btn.google:hover {
  border-color: #4285F4;
}

.social-btn.twitter:hover {
  border-color: #000;
}

.social-btn.wechat:hover {
  border-color: #07C160;
}

.auth-footer {
  text-align: center;
  margin-top: 25px;
  color: #666;
  font-size: 14px;
}

.auth-footer a {
  color: #e94560;
  text-decoration: none;
  font-weight: 500;
}

.auth-footer a:hover {
  text-decoration: underline;
}
</style>
