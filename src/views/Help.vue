<template>
  <div class="help-page">
    <div class="page-header">
      <div class="container">
        <h1>{{ $t('help.title') }}</h1>
      </div>
    </div>

    <div class="help-content">
      <div class="container">
        <div class="help-grid">
          <router-link to="/faq" class="help-card">
            <div class="help-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                <line x1="12" y1="17" x2="12.01" y2="17"></line>
              </svg>
            </div>
            <h2>{{ $t('help.faq') }}</h2>
            <p>Find answers to commonly asked questions</p>
          </router-link>

          <router-link to="/shipping" class="help-card">
            <div class="help-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="1" y="3" width="15" height="13"></rect>
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                <circle cx="5.5" cy="18.5" r="2.5"></circle>
                <circle cx="18.5" cy="18.5" r="2.5"></circle>
              </svg>
            </div>
            <h2>{{ $t('help.shipping') }}</h2>
            <p>Learn about our shipping options and delivery times</p>
          </router-link>

          <router-link to="/returns" class="help-card">
            <div class="help-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="1 4 1 10 7 10"></polyline>
                <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
              </svg>
            </div>
            <h2>{{ $t('help.returns') }}</h2>
            <p>Our return and exchange policy details</p>
          </router-link>

          <router-link to="/warranty" class="help-card">
            <div class="help-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <h2>{{ $t('help.warranty') }}</h2>
            <p>Product warranty information and claims</p>
          </router-link>
        </div>

        <div class="contact-section">
          <h2>{{ $t('help.contact') }}</h2>
          <div class="contact-grid">
            <div class="contact-item">
              <h3>Email Support</h3>
              <p>support@libidai.com</p>
              <span>24-48 hour response time</span>
            </div>
            <div class="contact-item">
              <h3>Live Chat</h3>
              <p>Available 24/7</p>
              <span>AI-powered assistance</span>
            </div>
            <div class="contact-item">
              <h3>Business Hours</h3>
              <p>Mon-Fri: 9AM-6PM EST</p>
              <span>Phone support available</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.help-content {
  padding: 60px 0;
}

.help-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 25px;
  margin-bottom: 60px;
}

.help-card {
  background: #fff;
  border-radius: 16px;
  padding: 40px 30px;
  text-align: center;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s, box-shadow 0.3s;
  text-decoration: none;
  color: inherit;
}

.help-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.12);
}

.help-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 20px;
  background: linear-gradient(135deg, #e94560 0%, #d63d57 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.help-card h2 {
  font-size: 20px;
  margin-bottom: 10px;
  color: #1a1a2e;
}

.help-card p {
  color: #666;
  font-size: 14px;
}

.contact-section {
  background: #fff;
  border-radius: 16px;
  padding: 50px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
}

.contact-section h2 {
  text-align: center;
  font-size: 28px;
  margin-bottom: 40px;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
}

.contact-item {
  text-align: center;
}

.contact-item h3 {
  font-size: 18px;
  margin-bottom: 10px;
  color: #1a1a2e;
}

.contact-item p {
  font-size: 16px;
  color: #e94560;
  margin-bottom: 5px;
}

.contact-item span {
  font-size: 14px;
  color: #999;
}

@media (max-width: 992px) {
  .help-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .contact-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }
}

@media (max-width: 576px) {
  .help-grid {
    grid-template-columns: 1fr;
  }

  .contact-section {
    padding: 30px 20px;
  }
}
</style>
