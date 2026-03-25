<template>
  <div class="static-page">
    <div class="page-header">
      <div class="container">
        <h1>{{ $t('help.warranty') }}</h1>
      </div>
    </div>

    <div class="static-content">
      <div class="container">
        <div class="content-card">
          <h2>Warranty Information</h2>
          <p>All LibidAI products come with a comprehensive warranty to ensure your complete satisfaction and peace of mind.</p>

          <h3>Standard Warranty Coverage</h3>
          <table class="info-table">
            <thead>
              <tr>
                <th>Product Type</th>
                <th>Warranty Period</th>
                <th>Coverage</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Electronic Devices</td>
                <td>12 months</td>
                <td>Full replacement or repair</td>
              </tr>
              <tr>
                <td>Rechargeable Products</td>
                <td>12 months</td>
                <td>Includes battery replacement</td>
              </tr>
              <tr>
                <td>Non-electronic Products</td>
                <td>6 months</td>
                <td>Manufacturing defects only</td>
              </tr>
              <tr>
                <td>Accessories</td>
                <td>3 months</td>
                <td>Manufacturing defects only</td>
              </tr>
            </tbody>
          </table>

          <h3>What's Covered</h3>
          <ul>
            <li>Manufacturing defects</li>
            <li>Mechanical failures under normal use</li>
            <li>Electrical malfunctions</li>
            <li>Battery degradation (rechargeable products)</li>
            <li>Material defects</li>
          </ul>

          <h3>What's Not Covered</h3>
          <ul>
            <li>Damage caused by misuse or abuse</li>
            <li>Damage from improper cleaning or storage</li>
            <li>Normal wear and tear</li>
            <li>Damage from using incompatible chargers</li>
            <li>Products purchased from unauthorized sellers</li>
            <li>Cosmetic damage that doesn't affect functionality</li>
          </ul>

          <h3>How to Make a Warranty Claim</h3>
          <ol>
            <li>Contact our support team at warranty@libidai.com</li>
            <li>Provide your order number and purchase date</li>
            <li>Describe the issue in detail</li>
            <li>Include photos or videos of the problem if possible</li>
            <li>Wait for warranty verification (usually 1-2 business days)</li>
          </ol>

          <h3>Extended Warranty</h3>
          <p>We offer extended warranty options for select products at checkout. Extended warranty provides:</p>
          <ul>
            <li>Additional 12 months of coverage</li>
            <li>Priority support</li>
            <li>Free shipping on warranty replacements</li>
          </ul>

          <div class="warranty-note">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e94560" stroke-width="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
            <p>All warranty claims are processed with complete discretion. Your privacy is always protected.</p>
          </div>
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

.info-table {
  width: 100%;
  border-collapse: collapse;
  margin: 20px 0;
}

.info-table th,
.info-table td {
  padding: 15px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.info-table th {
  background: #f9f9f9;
  font-weight: 600;
}

.info-table td {
  color: #666;
}

.warranty-note {
  display: flex;
  align-items: center;
  gap: 15px;
  background: #fff5f6;
  padding: 20px;
  border-radius: 12px;
  margin-top: 30px;
}

.warranty-note p {
  margin: 0;
  color: #e94560;
  font-weight: 500;
}

@media (max-width: 576px) {
  .content-card {
    padding: 30px 20px;
  }

  .info-table {
    font-size: 14px;
  }

  .info-table th,
  .info-table td {
    padding: 10px;
  }
}
</style>
