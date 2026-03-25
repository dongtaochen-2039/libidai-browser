<template>
  <header class="header">
    <div class="header-top">
      <div class="container">
        <div class="header-top-left">
          <LanguageSelector />
        </div>
        <div class="header-top-right">
          <router-link to="/account" v-if="isLoggedIn">{{ $t('nav.account') }}</router-link>
          <template v-else>
            <router-link to="/login">{{ $t('nav.login') }}</router-link>
            <router-link to="/register">{{ $t('nav.register') }}</router-link>
          </template>
        </div>
      </div>
    </div>
    <div class="header-main">
      <div class="container">
        <div class="logo">
          <router-link to="/">LibidAI</router-link>
        </div>
        <nav class="main-nav" :class="{ active: mobileMenuOpen }">
          <router-link to="/" @click="closeMobileMenu">{{ $t('nav.home') }}</router-link>
          <div class="dropdown">
            <span class="dropdown-toggle">{{ $t('nav.products') }}</span>
            <div class="dropdown-menu">
              <router-link to="/category/men" @click="closeMobileMenu">{{ $t('nav.men') }}</router-link>
              <router-link to="/category/women" @click="closeMobileMenu">{{ $t('nav.women') }}</router-link>
            </div>
          </div>
          <router-link to="/ai-features" @click="closeMobileMenu">{{ $t('nav.aiFeatures') }}</router-link>
          <router-link to="/help" @click="closeMobileMenu">{{ $t('nav.help') }}</router-link>
        </nav>
        <div class="header-actions">
          <router-link to="/cart" class="cart-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span class="cart-count" v-if="cartCount > 0">{{ cartCount }}</span>
          </router-link>
          <button class="mobile-menu-toggle" @click="toggleMobileMenu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCartStore } from '../../stores/cart'
import { useAuthStore } from '../../stores/auth'
import LanguageSelector from './LanguageSelector.vue'

const cartStore = useCartStore()
const authStore = useAuthStore()
const mobileMenuOpen = ref(false)

const cartCount = computed(() => cartStore.totalItems)
const isLoggedIn = computed(() => authStore.isLoggedIn)

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}
</script>

<style scoped>
.header {
  background: #fff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-top {
  background: #1a1a2e;
  color: #fff;
  padding: 8px 0;
  font-size: 14px;
}

.header-top .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-top-right {
  display: flex;
  gap: 20px;
}

.header-top-right a {
  color: #fff;
  text-decoration: none;
  transition: color 0.3s;
}

.header-top-right a:hover {
  color: #e94560;
}

.header-main {
  padding: 15px 0;
}

.header-main .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo a {
  font-size: 28px;
  font-weight: bold;
  color: #e94560;
  text-decoration: none;
}

.main-nav {
  display: flex;
  gap: 30px;
  align-items: center;
}

.main-nav a,
.dropdown-toggle {
  color: #333;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s;
  cursor: pointer;
}

.main-nav a:hover,
.dropdown:hover .dropdown-toggle {
  color: #e94560;
}

.dropdown {
  position: relative;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  background: #fff;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
  border-radius: 8px;
  padding: 10px 0;
  min-width: 150px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(10px);
  transition: all 0.3s;
}

.dropdown:hover .dropdown-menu {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.dropdown-menu a {
  display: block;
  padding: 8px 20px;
  color: #333;
}

.dropdown-menu a:hover {
  background: #f5f5f5;
  color: #e94560;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.cart-icon {
  position: relative;
  color: #333;
  transition: color 0.3s;
}

.cart-icon:hover {
  color: #e94560;
}

.cart-count {
  position: absolute;
  top: -8px;
  right: -8px;
  background: #e94560;
  color: #fff;
  font-size: 12px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mobile-menu-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 5px;
}

.mobile-menu-toggle span {
  width: 25px;
  height: 3px;
  background: #333;
  border-radius: 2px;
  transition: all 0.3s;
}

@media (max-width: 768px) {
  .header-top-left {
    display: none;
  }

  .main-nav {
    position: fixed;
    top: 0;
    left: -100%;
    width: 80%;
    max-width: 300px;
    height: 100vh;
    background: #fff;
    flex-direction: column;
    padding: 80px 20px 20px;
    gap: 20px;
    transition: left 0.3s;
    box-shadow: 5px 0 20px rgba(0, 0, 0, 0.1);
  }

  .main-nav.active {
    left: 0;
  }

  .mobile-menu-toggle {
    display: flex;
  }

  .dropdown-menu {
    position: static;
    opacity: 1;
    visibility: visible;
    transform: none;
    box-shadow: none;
    padding-left: 20px;
  }
}
</style>
