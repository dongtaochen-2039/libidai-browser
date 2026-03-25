<template>
  <div class="static-page">
    <div class="page-header">
      <div class="container">
        <h1>{{ $t('help.shipping') }}</h1>
      </div>
    </div>

    <div class="static-content">
      <div class="container">
        <div class="content-card">
          <h2>Shipping Information</h2>
          <p>We offer reliable and discreet shipping to customers worldwide. All packages are shipped in plain packaging to protect your privacy.</p>

          <h3>Shipping Options</h3>
          <table class="info-table">
            <thead>
              <tr>
                <th>Method</th>
                <th>Delivery Time</th>
                <th>Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Standard Shipping</td>
                <td>5-10 business days</td>
                <td>Free on orders over $100</td>
              </tr>
              <tr>
                <td>Express Shipping</td>
                <td>2-5 business days</td>
                <td>$15.99</td>
              </tr>
              <tr>
                <td>International Standard</td>
                <td>10-20 business days</td>
                <td>Varies by location</td>
              </tr>
              <tr>
                <td>International Express</td>
                <td>5-10 business days</td>
                <td>Varies by location</td>
              </tr>
            </tbody>
          </table>

          <h3>Destination Countries</h3>
          <p>Our system automatically calculates shipping costs and delivery times based on your destination country. During checkout, you can select your country to see available shipping options and costs.</p>
          <p><strong>Note:</strong> Some products may have shipping restrictions to certain countries due to local regulations. These will be indicated on the product page.</p>

          <h3>Discreet Packaging</h3>
          <p>All orders are shipped in plain, unmarked packaging:</p>
          <ul>
            <li>No company name or logo on the outside</li>
            <li>No indication of package contents</li>
            <li>Return address shows only a generic business name</li>
            <li>Billing descriptor is discreet on your statement</li>
          </ul>

          <h3>Order Tracking</h3>
          <p>Once your order ships, you will receive an email with tracking information. You can also track your order by:</p>
          <ul>
            <li>Logging into your account</li>
            <li>Visiting the "My Orders" section</li>
            <li>Clicking on the tracking number</li>
          </ul>

          <h3>Shipping Restrictions</h3>
          <p>Currently, we cannot ship to the following locations:</p>
          <ul>
            <li>Countries with import restrictions on adult products</li>
            <li>PO Box addresses for express shipping</li>
            <li>Military bases (APO/FPO addresses)</li>
          </ul>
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

.content-card ul {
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
