<template>
  <div class="static-page">
    <div class="page-header">
      <div class="container">
        <h1>{{ $t('legal.cookies') }}</h1>
      </div>
    </div>

    <div class="static-content">
      <div class="container">
        <div class="content-card">
          <p class="last-updated">Last Updated: January 1, 2024</p>

          <h2>What Are Cookies?</h2>
          <p>Cookies are small text files stored on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our site.</p>

          <h2>Types of Cookies We Use</h2>

          <h3>Essential Cookies</h3>
          <p>These cookies are necessary for the website to function properly. They enable basic functions like page navigation, secure access, and shopping cart functionality. The website cannot function properly without these cookies.</p>
          <table class="cookie-table">
            <thead>
              <tr>
                <th>Cookie Name</th>
                <th>Purpose</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>session_id</td>
                <td>Maintains your session</td>
                <td>Session</td>
              </tr>
              <tr>
                <td>cart_items</td>
                <td>Stores shopping cart contents</td>
                <td>30 days</td>
              </tr>
              <tr>
                <td>csrf_token</td>
                <td>Security protection</td>
                <td>Session</td>
              </tr>
            </tbody>
          </table>

          <h3>Functional Cookies</h3>
          <p>These cookies enable enhanced functionality and personalization, such as remembering your language preference and login status.</p>
          <table class="cookie-table">
            <thead>
              <tr>
                <th>Cookie Name</th>
                <th>Purpose</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>language</td>
                <td>Remembers your language preference</td>
                <td>1 year</td>
              </tr>
              <tr>
                <td>auth_token</td>
                <td>Keeps you logged in</td>
                <td>30 days</td>
              </tr>
            </tbody>
          </table>

          <h3>Analytics Cookies</h3>
          <p>These cookies help us understand how visitors interact with our website, allowing us to improve our services.</p>
          <table class="cookie-table">
            <thead>
              <tr>
                <th>Cookie Name</th>
                <th>Purpose</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>_ga</td>
                <td>Google Analytics</td>
                <td>2 years</td>
              </tr>
              <tr>
                <td>_gid</td>
                <td>Google Analytics</td>
                <td>24 hours</td>
              </tr>
            </tbody>
          </table>

          <h3>Marketing Cookies</h3>
          <p>These cookies are used to deliver relevant advertisements and track the effectiveness of marketing campaigns.</p>

          <h2>Managing Cookies</h2>
          <p>You can control and manage cookies in several ways:</p>
          <ul>
            <li><strong>Browser Settings:</strong> Most browsers allow you to block or delete cookies</li>
            <li><strong>Cookie Preferences:</strong> Use our cookie consent banner to manage preferences</li>
            <li><strong>Opt-out Tools:</strong> Use industry opt-out tools like Your Online Choices</li>
          </ul>

          <h3>How to Disable Cookies in Your Browser</h3>
          <ul>
            <li><strong>Chrome:</strong> Settings > Privacy and Security > Cookies</li>
            <li><strong>Firefox:</strong> Options > Privacy & Security > Cookies</li>
            <li><strong>Safari:</strong> Preferences > Privacy > Cookies</li>
            <li><strong>Edge:</strong> Settings > Cookies and Site Permissions</li>
          </ul>

          <h2>Impact of Disabling Cookies</h2>
          <p>Disabling certain cookies may affect your experience on our website:</p>
          <ul>
            <li>You may not be able to log in or stay logged in</li>
            <li>Shopping cart contents may not be saved</li>
            <li>Language preferences may not be remembered</li>
            <li>Some features may not function properly</li>
          </ul>

          <h2>Third-Party Cookies</h2>
          <p>We may allow trusted third parties to place cookies on your device for analytics and marketing purposes. These third parties have their own privacy policies.</p>

          <h2>Updates to This Policy</h2>
          <p>We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date.</p>

          <h2>Contact Us</h2>
          <p>For questions about our use of cookies, please contact us at privacy@libidai.com</p>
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

.cookie-table {
  width: 100%;
  border-collapse: collapse;
  margin: 15px 0 25px;
}

.cookie-table th,
.cookie-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.cookie-table th {
  background: #f9f9f9;
  font-weight: 600;
  font-size: 14px;
}

.cookie-table td {
  color: #666;
  font-size: 14px;
}

@media (max-width: 576px) {
  .content-card {
    padding: 30px 20px;
  }

  .cookie-table {
    font-size: 12px;
  }

  .cookie-table th,
  .cookie-table td {
    padding: 8px;
  }
}
</style>
