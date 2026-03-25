<template>
  <div class="static-page">
    <div class="page-header">
      <div class="container">
        <h1>{{ $t('help.faq') }}</h1>
      </div>
    </div>

    <div class="static-content">
      <div class="container">
        <div class="faq-list">
          <div v-for="(faq, index) in faqs" :key="index" class="faq-item">
            <button class="faq-question" @click="toggleFaq(index)">
              <span>{{ faq.question }}</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" :class="{ rotated: faq.open }">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
            <div class="faq-answer" v-if="faq.open">
              <p>{{ faq.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const faqs = ref([
  {
    question: 'How discreet is the packaging?',
    answer: 'All our packages are shipped in plain, unmarked boxes or envelopes. There is no indication of the contents or our company name on the outside of the package. Your privacy is our top priority.',
    open: false
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and various local payment methods depending on your region. All transactions are encrypted and secure.',
    open: false
  },
  {
    question: 'How long does shipping take?',
    answer: 'Standard shipping typically takes 5-10 business days depending on your location. Express shipping options are available at checkout for faster delivery. International shipping may take 10-20 business days.',
    open: false
  },
  {
    question: 'Do you ship internationally?',
    answer: 'Yes! We ship to over 200 countries worldwide. Shipping costs and delivery times vary by location. Some products may have restrictions in certain countries due to local regulations.',
    open: false
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 30-day return policy for unopened items in their original packaging. Due to the nature of our products, opened items cannot be returned unless defective. Please contact our support team for return authorization.',
    open: false
  },
  {
    question: 'How does the AI recommendation work?',
    answer: 'Our AI system analyzes your browsing patterns, purchase history, and preferences to suggest products that match your interests. The more you interact with our site, the better our recommendations become.',
    open: false
  },
  {
    question: 'Is my personal information secure?',
    answer: 'Absolutely. We use industry-standard encryption to protect your data. We never share your personal information with third parties. Please review our Privacy Policy for complete details.',
    open: false
  },
  {
    question: 'How do I track my order?',
    answer: 'Once your order ships, you will receive an email with tracking information. You can also track your order by logging into your account and viewing your order history.',
    open: false
  }
])

const toggleFaq = (index) => {
  faqs.value[index].open = !faqs.value[index].open
}
</script>

<style scoped>
.static-content {
  padding: 60px 0;
  max-width: 800px;
  margin: 0 auto;
}

.faq-list {
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.faq-item {
  border-bottom: 1px solid #eee;
}

.faq-item:last-child {
  border-bottom: none;
}

.faq-question {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25px 30px;
  background: none;
  border: none;
  text-align: left;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  color: #1a1a2e;
  transition: background 0.3s;
}

.faq-question:hover {
  background: #f9f9f9;
}

.faq-question svg {
  transition: transform 0.3s;
  flex-shrink: 0;
}

.faq-question svg.rotated {
  transform: rotate(180deg);
}

.faq-answer {
  padding: 0 30px 25px;
}

.faq-answer p {
  color: #666;
  line-height: 1.8;
}

@media (max-width: 576px) {
  .faq-question {
    padding: 20px;
    font-size: 15px;
  }

  .faq-answer {
    padding: 0 20px 20px;
  }
}
</style>
