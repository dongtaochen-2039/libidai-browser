<template>
  <div class="auth-page">
    <div class="auth-container">
      <div class="auth-card">
        <h1>{{ $t('auth.register') }}</h1>
        
        <form @submit.prevent="handleRegister" class="auth-form">
          <div class="form-group">
            <label>{{ $t('auth.email') }}</label>
            <input type="email" v-model="form.email" required placeholder="your@email.com" />
          </div>
          <div class="form-group">
            <label>{{ $t('auth.verificationCode') }}</label>
            <div class="verification-code">
              <input type="text" v-model="form.verificationCode" required placeholder="{{ $t('auth.enterVerificationCode') }}" maxlength="4" />
              <button type="button" class="btn btn-secondary" @click="getVerificationCode" :disabled="countdown > 0">
                {{ countdown > 0 ? `${countdown}s` : $t('auth.getVerificationCode') }}
              </button>
            </div>
          </div>
          <div class="form-group">
            <label>{{ $t('auth.password') }}</label>
            <input type="password" v-model="form.password" required placeholder="********" />
          </div>
          <div class="form-group">
            <label>{{ $t('auth.confirmPassword') }}</label>
            <input type="password" v-model="form.confirmPassword" required placeholder="********" />
          </div>
          <div class="form-group">
            <label class="terms-checkbox">
              <input type="checkbox" v-model="form.acceptTerms" style="width: 16px; height: 16px;" />
              <span>{{ $t('auth.acceptTerms') }} <router-link to="/privacy">{{ $t('auth.privacyPolicy') }}</router-link></span>
            </label>
          </div>
          <button type="submit" class="btn btn-primary btn-block">
            {{ $t('auth.register') }}
          </button>
        </form>

        <div class="auth-divider">
          <span>{{ $t('auth.loginWith') }}</span>
        </div>

        <div class="social-login">
          <button class="social-btn google" @click="loginWithGoogle">
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span>{{ $t('auth.google') }}</span>
          </button>

        </div>

        <p class="auth-footer">
          {{ $t('auth.haveAccount') }}
          <router-link to="/login">{{ $t('auth.login') }}</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  email: '',
  verificationCode: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false
})

const countdown = ref(0)

const getVerificationCode = () => {
  if (!form.value.email) {
    alert('Please enter your email')
    return
  }
  
  // 模拟发送验证码
  console.log('Sending verification code to:', form.value.email)
  
  // 开始倒计时
  countdown.value = 60
  const timer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      clearInterval(timer)
    }
  }, 1000)
  
  // 模拟验证码
  alert('Verification code: 1234')
}

const handleRegister = () => {
  if (form.value.password !== form.value.confirmPassword) {
    alert('Passwords do not match')
    return
  }
  
  if (!form.value.acceptTerms) {
    alert('Please accept the terms and privacy policy')
    return
  }
  
  // 模拟注册
  authStore.login({ email: form.value.email }, 'register-token')
  router.push('/account')
}

const loginWithGoogle = async () => {
  await authStore.loginWithGoogle()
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

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
}

.form-group input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
}

.verification-code {
  display: flex;
  gap: 10px;
}

.verification-code input {
  flex: 1;
}

.verification-code button {
  padding: 12px 20px;
  white-space: nowrap;
  min-width: 120px;
  text-align: center;
}

.terms-checkbox {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  color: #666;
}

.terms-checkbox input {
  margin-top: 2px;
}

.terms-checkbox a {
  color: #e94560;
  text-decoration: none;
}

.terms-checkbox a:hover {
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