<template>
  <div class="language-selector">
    <button class="lang-btn" @click="isOpen = !isOpen">
      <span class="current-lang">{{ currentLanguageName }}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </button>
    <div class="lang-dropdown" v-if="isOpen">
      <button
        v-for="(name, code) in languages"
        :key="code"
        @click="changeLanguage(code)"
        :class="{ active: locale === code }"
      >
        {{ name }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()
const isOpen = ref(false)

const languages = {
  'zh-CN': '简体中文',
  'zh-TW': '繁體中文',
  'en': 'English',
  'es': 'Español',
  'fr': 'Français',
  'ja': '日本語',
  'de': 'Deutsch',
  'th': 'ไทย'
}

const currentLanguageName = computed(() => languages[locale.value] || 'English')

const changeLanguage = (lang) => {
  locale.value = lang
  localStorage.setItem('locale', lang)
  isOpen.value = false
}
</script>

<style scoped>
.language-selector {
  position: relative;
}

.lang-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  background: none;
  border: none;
  color: #fff;
  cursor: pointer;
  font-size: 14px;
  padding: 5px 10px;
  border-radius: 4px;
  transition: background 0.3s;
}

.lang-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.lang-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
  min-width: 150px;
  padding: 8px 0;
  z-index: 100;
}

.lang-dropdown button {
  display: block;
  width: 100%;
  padding: 10px 15px;
  background: none;
  border: none;
  text-align: left;
  cursor: pointer;
  color: #333;
  transition: background 0.3s;
}

.lang-dropdown button:hover {
  background: #f5f5f5;
}

.lang-dropdown button.active {
  color: #e94560;
  font-weight: 600;
}
</style>
