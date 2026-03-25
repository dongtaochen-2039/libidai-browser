<template>
  <div class="static-page">
    <div class="page-header">
      <div class="container">
        <h1>{{ $t('legal.terms') }}</h1>
      </div>
    </div>

    <div class="static-content">
      <div class="container">
        <div class="content-card">
          <p class="last-updated">Last Updated: January 1, 2024</p>

          <h2>1. Acceptance of Terms</h2>
          <p>By accessing and using the LibidAI website and services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>

          <h2>2. Eligibility</h2>
          <p>You must be at least 18 years old (or the age of majority in your jurisdiction) to use our services. By using our services, you represent and warrant that you meet this age requirement.</p>

          <h2>3. Account Registration</h2>
          <p>When you create an account with us, you agree to:</p>
          <ul>
            <li>Provide accurate and complete information</li>
            <li>Maintain the security of your account credentials</li>
            <li>Accept responsibility for all activities under your account</li>
            <li>Notify us immediately of any unauthorized access</li>
          </ul>

          <h2>4. Products and Services</h2>
          <p>We reserve the right to:</p>
          <ul>
            <li>Modify or discontinue any product at any time</li>
            <li>Limit quantities of products purchased</li>
            <li>Refuse service to anyone for any reason</li>
            <li>Update pricing without prior notice</li>
          </ul>

          <h2>5. Orders and Payment</h2>
          <p>By placing an order, you agree that:</p>
          <ul>
            <li>All information provided is accurate</li>
            <li>You are authorized to use the payment method</li>
            <li>We may charge your payment method upon order placement</li>
            <li>Prices are subject to change without notice</li>
          </ul>

          <h2>6. Shipping and Delivery</h2>
          <p>Delivery times are estimates only. We are not responsible for delays caused by shipping carriers, customs, or other factors beyond our control. Risk of loss passes to you upon delivery.</p>

          <h2>7. Returns and Refunds</h2>
          <p>Please refer to our Returns & Exchanges Policy for detailed information about returns, exchanges, and refunds.</p>

          <h2>8. Intellectual Property</h2>
          <p>All content on this website, including text, graphics, logos, and software, is the property of LibidAI and is protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our permission.</p>

          <h2>9. User Conduct</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Use our services for any illegal purpose</li>
            <li>Attempt to gain unauthorized access to our systems</li>
            <li>Interfere with the proper functioning of our services</li>
            <li>Harass, abuse, or harm other users</li>
          </ul>

          <h2>10. Limitation of Liability</h2>
          <p>To the maximum extent permitted by law, LibidAI shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our services.</p>

          <h2>11. Changes to Terms</h2>
          <p>We may update these Terms of Service at any time. Continued use of our services after changes constitutes acceptance of the new terms.</p>

          <h2>12. Contact Information</h2>
          <p>For questions about these Terms of Service, please contact us at legal@libidai.com</p>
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

.last-updated {
  color: #999;
  font-size: 14px;
  margin-bottom: 30px;
}

.content-card h2 {
  font-size: 22px;
  margin: 30px 0 15px;
  color: #1a1a2e;
}

.content-card h2:first-of-type {
  margin-top: 0;
}

.content-card p {
  color: #666;
  line-height: 1.8;
  margin-bottom: 15px;
}

.content-card ul {
  margin-left: 25px;
  margin-bottom: 20px;
}

.content-card li {
  color: #666;
  line-height: 1.8;
  margin-bottom: 8px;
}

@media (max-width: 576px) {
  .content-card {
    padding: 30px 20px;
  }
}
</style>
