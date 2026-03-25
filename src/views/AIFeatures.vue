<template>
  <div class="ai-features-page">
    <div class="page-header">
      <div class="container">
        <h1>{{ $t('ai.title') }}</h1>
        <p>Discover how our AI technology enhances your shopping experience</p>
      </div>
    </div>

    <div class="ai-content">
      <div class="container">
        <section class="feature-section">
          <div class="feature-grid">
            <div class="feature-visual">
              <div class="ai-animation">
                <div class="pulse-ring"></div>
                <div class="pulse-ring delay-1"></div>
                <div class="pulse-ring delay-2"></div>
                <div class="ai-core">AI</div>
              </div>
            </div>
            <div class="feature-text">
              <h2>{{ $t('ai.recommendation') }}</h2>
              <p>{{ $t('ai.recommendationDesc') }}</p>
              <ul class="feature-list">
                <li>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e94560" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <span>Learns from your browsing behavior</span>
                </li>
                <li>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e94560" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <span>Personalized product suggestions</span>
                </li>
                <li>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e94560" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <span>Continuously improves over time</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section class="feature-section reverse">
          <div class="feature-grid">
            <div class="feature-visual">
              <div class="chatbot-preview">
                <div class="chat-message user">I need help choosing a product</div>
                <div class="chat-message bot">I'd be happy to help! What are you looking for?</div>
                <div class="chat-message user">Something for beginners</div>
                <div class="chat-message bot">I recommend our Starter Collection...</div>
              </div>
            </div>
            <div class="feature-text">
              <h2>{{ $t('ai.chatbot') }}</h2>
              <p>{{ $t('ai.chatbotDesc') }}</p>
              <ul class="feature-list">
                <li>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e94560" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <span>24/7 availability</span>
                </li>
                <li>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e94560" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <span>Privacy-focused conversations</span>
                </li>
                <li>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e94560" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <span>Expert product knowledge</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section class="feature-section">
          <div class="feature-grid">
            <div class="feature-visual">
              <div class="size-guide-visual">
                <div class="measurement">
                  <span class="label">Height</span>
                  <div class="bar" style="width: 70%"></div>
                </div>
                <div class="measurement">
                  <span class="label">Preference</span>
                  <div class="bar" style="width: 85%"></div>
                </div>
                <div class="measurement">
                  <span class="label">Comfort</span>
                  <div class="bar" style="width: 90%"></div>
                </div>
                <div class="result">Recommended: Size M</div>
              </div>
            </div>
            <div class="feature-text">
              <h2>{{ $t('ai.sizeGuide') }}</h2>
              <p>{{ $t('ai.sizeGuideDesc') }}</p>
              <ul class="feature-list">
                <li>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e94560" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <span>Body measurement analysis</span>
                </li>
                <li>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e94560" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <span>Comfort preference learning</span>
                </li>
                <li>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e94560" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <span>Accurate size predictions</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section class="feature-section reverse">
          <div class="feature-grid">
            <div class="feature-visual">
              <div class="mood-visual">
                <div class="mood-circle" v-for="n in 6" :key="n"></div>
                <div class="mood-center">Mood Analysis</div>
              </div>
            </div>
            <div class="feature-text">
              <h2>{{ $t('ai.moodAnalysis') }}</h2>
              <p>{{ $t('ai.moodAnalysisDesc') }}</p>
              <ul class="feature-list">
                <li>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e94560" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <span>Preference pattern recognition</span>
                </li>
                <li>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e94560" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <span>Context-aware suggestions</span>
                </li>
                <li>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e94560" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <span>Personalized experiences</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section class="cta-section">
          <h2>Experience AI-Powered Shopping Today</h2>
          <p>Join thousands of satisfied customers who have discovered their perfect products</p>
          <router-link to="/products" class="btn btn-primary btn-lg">Start Shopping</router-link>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.ai-content {
  padding: 60px 0;
}

.feature-section {
  margin-bottom: 80px;
}

.feature-section.reverse .feature-grid {
  direction: rtl;
}

.feature-section.reverse .feature-grid > * {
  direction: ltr;
}

.feature-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.feature-visual {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 350px;
}

.ai-animation {
  position: relative;
  width: 200px;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pulse-ring {
  position: absolute;
  width: 100%;
  height: 100%;
  border: 2px solid #e94560;
  border-radius: 50%;
  animation: pulse 2s ease-out infinite;
}

.pulse-ring.delay-1 {
  animation-delay: 0.5s;
}

.pulse-ring.delay-2 {
  animation-delay: 1s;
}

@keyframes pulse {
  0% {
    transform: scale(0.8);
    opacity: 1;
  }
  100% {
    transform: scale(1.5);
    opacity: 0;
  }
}

.ai-core {
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, #e94560 0%, #d63d57 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 28px;
  font-weight: bold;
  z-index: 1;
}

.chatbot-preview {
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  width: 300px;
}

.chat-message {
  padding: 12px 16px;
  border-radius: 12px;
  margin-bottom: 10px;
  font-size: 14px;
}

.chat-message.user {
  background: #e94560;
  color: #fff;
  margin-left: 30px;
}

.chat-message.bot {
  background: #f5f5f5;
  color: #333;
  margin-right: 30px;
}

.size-guide-visual {
  background: #fff;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  width: 280px;
}

.measurement {
  margin-bottom: 20px;
}

.measurement .label {
  display: block;
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}

.measurement .bar {
  height: 8px;
  background: linear-gradient(90deg, #e94560 0%, #f5a623 100%);
  border-radius: 4px;
}

.result {
  margin-top: 20px;
  padding: 15px;
  background: #f0fff4;
  border-radius: 8px;
  color: #2e7d32;
  font-weight: 500;
  text-align: center;
}

.mood-visual {
  position: relative;
  width: 250px;
  height: 250px;
}

.mood-circle {
  position: absolute;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  animation: float 3s ease-in-out infinite;
}

.mood-circle:nth-child(1) { top: 0; left: 50%; transform: translateX(-50%); animation-delay: 0s; }
.mood-circle:nth-child(2) { top: 25%; right: 0; animation-delay: 0.5s; }
.mood-circle:nth-child(3) { bottom: 25%; right: 0; animation-delay: 1s; }
.mood-circle:nth-child(4) { bottom: 0; left: 50%; transform: translateX(-50%); animation-delay: 1.5s; }
.mood-circle:nth-child(5) { bottom: 25%; left: 0; animation-delay: 2s; }
.mood-circle:nth-child(6) { top: 25%; left: 0; animation-delay: 2.5s; }

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.mood-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: #fff;
  padding: 15px 20px;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  font-weight: 500;
  white-space: nowrap;
}

.feature-text h2 {
  font-size: 32px;
  margin-bottom: 20px;
  color: #1a1a2e;
}

.feature-text p {
  font-size: 18px;
  color: #666;
  line-height: 1.8;
  margin-bottom: 25px;
}

.feature-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.feature-list li {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 15px;
  font-size: 16px;
}

.cta-section {
  text-align: center;
  padding: 80px 40px;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  border-radius: 20px;
  color: #fff;
}

.cta-section h2 {
  font-size: 36px;
  margin-bottom: 15px;
}

.cta-section p {
  font-size: 18px;
  opacity: 0.8;
  margin-bottom: 30px;
}

.btn-lg {
  padding: 18px 40px;
  font-size: 18px;
}

@media (max-width: 992px) {
  .feature-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .feature-section.reverse .feature-grid {
    direction: ltr;
  }

  .feature-visual {
    min-height: 280px;
  }
}

@media (max-width: 576px) {
  .feature-text h2 {
    font-size: 26px;
  }

  .cta-section {
    padding: 50px 25px;
  }

  .cta-section h2 {
    font-size: 28px;
  }
}
</style>
