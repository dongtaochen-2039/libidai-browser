<template>
  <div class="static-page">
    <div class="page-header">
      <div class="container">
        <h1>{{ $t('help.returns') }}</h1>
      </div>
    </div>

    <div class="static-content">
      <div class="container">
        <div class="content-card">
          <h2>Returns & Exchanges Policy</h2>
          <p>We want you to be completely satisfied with your purchase. If you're not happy with your order, we're here to help.</p>

          <h3>Return Eligibility</h3>
          <div class="eligibility-grid">
            <div class="eligibility-item eligible">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              <span>Unopened items in original packaging</span>
            </div>
            <div class="eligibility-item eligible">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              <span>Defective or damaged products</span>
            </div>
            <div class="eligibility-item eligible">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              <span>Wrong item received</span>
            </div>
            <div class="eligibility-item not-eligible">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
              <span>Opened or used items (unless defective)</span>
            </div>
            <div class="eligibility-item not-eligible">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
              <span>Items without original packaging</span>
            </div>
            <div class="eligibility-item not-eligible">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
              <span>Items returned after 30 days</span>
            </div>
          </div>

          <h3>How to Initiate a Return</h3>
          <ol>
            <li>Contact our customer support team at support@libidai.com</li>
            <li>Provide your order number and reason for return</li>
            <li>Wait for return authorization (usually within 24 hours)</li>
            <li>Pack the item securely in its original packaging</li>
            <li>Ship to the provided return address</li>
          </ol>

          <h3>Refund Process</h3>
          <p>Once we receive and inspect your return:</p>
          <ul>
            <li>Approved refunds are processed within 3-5 business days</li>
            <li>Refunds are issued to the original payment method</li>
            <li>Shipping costs are non-refundable unless the return is due to our error</li>
          </ul>

          <h3>Exchanges</h3>
          <p>We can exchange items for a different product of equal or greater value. If you choose a more expensive item, you'll need to pay the difference. Contact our support team to arrange an exchange.</p>

          <h3>Damaged or Defective Items</h3>
          <p>If you receive a damaged or defective item, please contact us immediately. We will arrange for a replacement or full refund at no additional cost to you. Please provide photos of the damage when contacting us.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.static-content {
  padding: 60px 0;
}

.content-card {
  background: #fff;
  border-radius: 16px;
  padding: 50px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  max-width: 900px;
  margin: 0 auto;
}

.content-card h2 {
  font-size: 28px;
  margin-bottom: 20px;
  color: #1a1a2e;
}

.content-card h3 {
  font-size: 20px;
  margin: 30px 0 15px;
  color: #1a1a2e;
}

.content-card p {
  color: #666;
  line-height: 1.8;
  margin-bottom: 15px;
}

.content-card ul,
.content-card ol {
  margin-left: 25px;
  margin-bottom: 20px;
}

.content-card li {
  color: #666;
  line-height: 1.8;
  margin-bottom: 8px;
}

.eligibility-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  margin: 20px 0;
}

.eligibility-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px;
  border-radius: 8px;
}

.eligibility-item.eligible {
  background: #f0fff4;
  color: #2e7d32;
}

.eligibility-item.not-eligible {
  background: #fff5f5;
  color: #c53030;
}

@media (max-width: 576px) {
  .content-card {
    padding: 30px 20px;
  }

  .eligibility-grid {
    grid-template-columns: 1fr;
  }
}
</style>
