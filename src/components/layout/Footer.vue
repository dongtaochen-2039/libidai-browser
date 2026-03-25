<template>
  <footer class="footer">
    <div class="footer-main">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <h3>LibidAI</h3>
            <p>{{ $t('footer.aboutText') }}</p>
            <div class="social-links">
              <a href="#" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" aria-label="Twitter">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
            </div>
          </div>
          <div class="footer-col">
            <h4>{{ $t('footer.customerService') }}</h4>
            <ul>
              <li><router-link to="/faq">{{ $t('help.faq') }}</router-link></li>
              <li><router-link to="/shipping">{{ $t('help.shipping') }}</router-link></li>
              <li><router-link to="/returns">{{ $t('help.returns') }}</router-link></li>
              <li><router-link to="/warranty">{{ $t('help.warranty') }}</router-link></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>{{ $t('footer.legalInfo') }}</h4>
            <ul>
              <li><router-link to="/terms">{{ $t('legal.terms') }}</router-link></li>
              <li><router-link to="/privacy">{{ $t('legal.privacy') }}</router-link></li>
              <li><router-link to="/cookies">{{ $t('legal.cookies') }}</router-link></li>
              <li><router-link to="/gpsr">{{ $t('legal.gpsr') }}</router-link></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>{{ $t('footer.newsletter') }}</h4>
            <p>{{ $t('footer.newsletterPlaceholder') }}</p>
            <form class="newsletter-form" @submit.prevent="subscribeNewsletter">
              <input type="email" :placeholder="$t('footer.newsletterPlaceholder')" v-model="email" required>
              <button type="submit">{{ $t('footer.subscribe') }}</button>
            </form>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container">
        <p>{{ $t('footer.copyright') }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')

const subscribeNewsletter = () => {
  alert('Thank you for subscribing!')
  email.value = ''
}
</script>

<style scoped>
.footer {
  background: #1a1a2e;
  color: #fff;
  margin-top: auto;
}

.footer-main {
  padding: 60px 0 40px;
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px;
}

.footer-col h3 {
  font-size: 24px;
  color: #e94560;
  margin-bottom: 15px;
}

.footer-col h4 {
  font-size: 18px;
  margin-bottom: 20px;
  color: #fff;
}

.footer-col p {
  color: #aaa;
  line-height: 1.6;
  margin-bottom: 15px;
}

.footer-col ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-col ul li {
  margin-bottom: 12px;
}

.footer-col ul a {
  color: #aaa;
  text-decoration: none;
  transition: color 0.3s;
}

.footer-col ul a:hover {
  color: #e94560;
}

.social-links {
  display: flex;
  gap: 15px;
  margin-top: 20px;
}

.social-links a {
  color: #aaa;
  transition: color 0.3s;
}

.social-links a:hover {
  color: #e94560;
}

.newsletter-form {
  display: flex;
  gap: 10px;
}

.newsletter-form input {
  flex: 1;
  padding: 10px 15px;
  border: none;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.newsletter-form input::placeholder {
  color: #aaa;
}

.newsletter-form button {
  padding: 10px 20px;
  background: #e94560;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.3s;
}

.newsletter-form button:hover {
  background: #d63d57;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 20px 0;
  text-align: center;
}

.footer-bottom p {
  color: #aaa;
  font-size: 14px;
}

@media (max-width: 992px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 576px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }

  .newsletter-form {
    flex-direction: column;
  }
}
</style>
