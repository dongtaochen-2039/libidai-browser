<template>
  <div class="static-page">
    <div class="page-header">
      <div class="container">
        <h1>{{ $t('legal.gpsr') }}</h1>
      </div>
    </div>

    <div class="static-content">
      <div class="container">
        <div class="content-card">
          <p class="last-updated">Last Updated: January 1, 2024</p>

          <h2>EU General Product Safety Regulation (GPSR) Compliance</h2>
          <p>LibidAI is committed to complying with the European Union's General Product Safety Regulation (GPSR) (Regulation (EU) 2023/988) to ensure the safety of all products sold to consumers in the European Economic Area (EEA).</p>

          <h2>Our Commitment</h2>
          <p>We ensure that all products placed on the EU market:</p>
          <ul>
            <li>Are safe under normal or reasonably foreseeable conditions of use</li>
            <li>Comply with relevant EU safety legislation</li>
            <li>Undergo proper risk assessment before being offered for sale</li>
            <li>Include appropriate safety information and warnings</li>
          </ul>

          <h2>Product Safety Information</h2>
          <h3>Manufacturer Information</h3>
          <p>For each product sold, the following information is available:</p>
          <ul>
            <li>Manufacturer name and address</li>
            <li>Product identification (type, batch, serial number)</li>
            <li>Safety instructions in the language of the destination country</li>
            <li>Warnings and precautions for safe use</li>
          </ul>

          <h3>Safety Documentation</h3>
          <p>All products come with:</p>
          <ul>
            <li>User manuals in multiple EU languages</li>
            <li>Safety data sheets where applicable</li>
            <li>CE marking where required</li>
            <li>Declaration of conformity</li>
          </ul>

          <h2>Product Compliance</h2>
          <h3>Materials Safety</h3>
          <p>All products are manufactured using:</p>
          <ul>
            <li>Body-safe materials (phthalate-free, non-toxic)</li>
            <li>Materials compliant with REACH regulations</li>
            <li>Medical-grade silicone where applicable</li>
            <li>Materials tested for skin sensitivity</li>
          </ul>

          <h3>Electrical Safety</h3>
          <p>Electronic products comply with:</p>
          <ul>
            <li>Low Voltage Directive (LVD) 2014/35/EU</li>
            <li>Electromagnetic Compatibility (EMC) Directive 2014/30/EU</li>
            <li>Restriction of Hazardous Substances (RoHS) Directive</li>
          </ul>

          <h2>Responsible Person in the EU</h2>
          <p>As required by the GPSR, we have designated a responsible person within the European Union who ensures compliance with the regulation:</p>
          <div class="info-box">
            <p><strong>EU Responsible Person:</strong></p>
            <p>LibidAI EU Compliance Office<br>
            [Address to be provided]<br>
            Email: eu-compliance@libidai.com</p>
          </div>

          <h2>Reporting Safety Issues</h2>
          <p>If you discover a safety issue with any of our products:</p>
          <ol>
            <li>Stop using the product immediately</li>
            <li>Contact our safety team at safety@libidai.com</li>
            <li>Provide product details and description of the issue</li>
            <li>We will investigate and take appropriate action</li>
          </ol>

          <h2>Product Recalls</h2>
          <p>In the event of a product recall:</p>
          <ul>
            <li>We will notify affected customers directly</li>
            <li>Information will be posted on our website</li>
            <li>We will coordinate with relevant EU authorities</li>
            <li>Full refunds or replacements will be provided</li>
          </ul>

          <h2>Market Surveillance</h2>
          <p>We cooperate fully with EU market surveillance authorities and provide:</p>
          <ul>
            <li>Access to product documentation</li>
            <li>Information about supply chains</li>
            <li>Test reports and safety assessments</li>
            <li>Corrective action plans when required</li>
          </ul>

          <h2>Contact for GPSR Inquiries</h2>
          <p>For questions about product safety or GPSR compliance:</p>
          <div class="info-box">
            <p>Email: gpsr@libidai.com<br>
            Phone: [EU phone number]<br>
            Hours: Monday - Friday, 9:00 - 18:00 CET</p>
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

.info-box {
  background: #f9f9f9;
  border-left: 4px solid #e94560;
  padding: 20px;
  margin: 20px 0;
  border-radius: 0 8px 8px 0;
}

.info-box p {
  margin-bottom: 5px;
}

.info-box p:last-child {
  margin-bottom: 0;
}

@media (max-width: 576px) {
  .content-card {
    padding: 30px 20px;
  }
}
</style>
