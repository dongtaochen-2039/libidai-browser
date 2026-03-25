<template>
  <div class="static-page">
    <div class="page-header">
      <div class="container">
        <h1>{{ $t('legal.privacy') }}</h1>
      </div>
    </div>

    <div class="static-content">
      <div class="container">
        <div class="content-card">
          <p class="last-updated">Last Updated: January 1, 2024</p>

          <h2>Introduction</h2>
          <p>At LibidAI, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase.</p>

          <h2>Information We Collect</h2>
          <h3>Personal Information</h3>
          <ul>
            <li>Name and contact information</li>
            <li>Email address</li>
            <li>Shipping and billing addresses</li>
            <li>Payment information (processed securely by third-party providers)</li>
            <li>Account credentials</li>
          </ul>

          <h3>Automatically Collected Information</h3>
          <ul>
            <li>IP address and device information</li>
            <li>Browser type and version</li>
            <li>Pages visited and time spent</li>
            <li>Referring website</li>
            <li>Shopping behavior and preferences</li>
          </ul>

          <h2>How We Use Your Information</h2>
          <ul>
            <li>Process and fulfill your orders</li>
            <li>Communicate with you about your orders</li>
            <li>Send promotional emails (with your consent)</li>
            <li>Improve our website and services</li>
            <li>Personalize your shopping experience</li>
            <li>Prevent fraud and enhance security</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2>AI and Personalization</h2>
          <p>Our AI recommendation system uses your browsing history, purchase history, and stated preferences to suggest products. This data is processed securely and is never shared with third parties.</p>

          <h2>Information Sharing</h2>
          <p>We do not sell your personal information. We may share your information with:</p>
          <ul>
            <li>Service providers who assist in our operations</li>
            <li>Payment processors for transaction processing</li>
            <li>Shipping carriers for delivery</li>
            <li>Legal authorities when required by law</li>
          </ul>

          <h2>Data Security</h2>
          <p>We implement appropriate technical and organizational measures to protect your personal information, including:</p>
          <ul>
            <li>SSL encryption for all data transmission</li>
            <li>Secure data storage systems</li>
            <li>Regular security assessments</li>
            <li>Access controls and authentication</li>
          </ul>

          <h2>Your Rights</h2>
          <p>Depending on your location, you may have the right to:</p>
          <ul>
            <li>Access your personal information</li>
            <li>Correct inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Object to processing</li>
            <li>Data portability</li>
            <li>Withdraw consent</li>
          </ul>

          <h2>Cookies</h2>
          <p>We use cookies and similar technologies to enhance your experience. Please see our Cookie Policy for more information.</p>

          <h2>Third-Party Links</h2>
          <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices of these sites.</p>

          <h2>Children's Privacy</h2>
          <p>Our services are not intended for individuals under 18 years of age. We do not knowingly collect information from children.</p>

          <h2>Changes to This Policy</h2>
          <p>We may update this Privacy Policy periodically. We will notify you of significant changes via email or website notice.</p>

          <h2>Contact Us</h2>
          <p>For privacy-related inquiries, please contact us at privacy@libidai.com</p>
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

.content-card h3 {
  font-size: 18px;
  margin: 20px 0 10px;
  color: #1a1a2e;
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
