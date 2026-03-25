<template>
  <div class="product-detail">
    <div class="container">
      <div class="product-layout">
        <div class="product-gallery">
          <div class="main-image">
            <div class="image-placeholder" :style="{ background: product.color }"></div>
          </div>
          <div class="thumbnails">
            <div v-for="n in 4" :key="n" class="thumb" :style="{ background: product.color }"></div>
          </div>
        </div>

        <div class="product-info">
          <h1>{{ product.name }}</h1>
          <div class="product-meta">
            <div class="rating">
              <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= product.rating }">★</span>
              <span class="rating-text">{{ product.rating }} ({{ product.reviews }} {{ $t('products.reviews') }})</span>
            </div>
          </div>
          <div class="product-price">${{ product.price }}</div>
          
          <p class="product-description">{{ product.description }}</p>

          <div class="product-options">
            <div class="option-group">
              <label>Color</label>
              <div class="color-options">
                <button v-for="color in colors" :key="color" 
                        class="color-btn" 
                        :style="{ background: color }"
                        :class="{ active: selectedColor === color }"
                        @click="selectedColor = color">
                </button>
              </div>
            </div>

            <div class="option-group">
              <label>{{ $t('cart.quantity') }}</label>
              <div class="quantity-selector">
                <button @click="quantity > 1 && quantity--">-</button>
                <input type="number" v-model="quantity" min="1" />
                <button @click="quantity++">+</button>
              </div>
            </div>
          </div>

          <div class="product-actions">
            <button class="btn btn-primary btn-lg" @click="addToCart">
              {{ $t('products.addToCart') }}
            </button>
            <button class="btn btn-secondary btn-lg" @click="buyNow">
              {{ $t('products.buyNow') }}
            </button>
          </div>

          <div class="product-features">
            <div class="feature">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              <span>Discreet Shipping</span>
            </div>
            <div class="feature">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              <span>Quality Guaranteed</span>
            </div>
            <div class="feature">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>Global Delivery</span>
            </div>
          </div>
        </div>
      </div>

      <div class="product-tabs">
        <div class="tabs-header">
          <button :class="{ active: activeTab === 'description' }" @click="activeTab = 'description'">
            {{ $t('products.description') }}
          </button>
          <button :class="{ active: activeTab === 'specs' }" @click="activeTab = 'specs'">
            {{ $t('products.specifications') }}
          </button>
          <button :class="{ active: activeTab === 'reviews' }" @click="activeTab = 'reviews'">
            {{ $t('products.reviews') }}
          </button>
        </div>
        <div class="tabs-content">
          <div v-if="activeTab === 'description'" class="tab-pane">
            <p>{{ product.fullDescription }}</p>
          </div>
          <div v-if="activeTab === 'specs'" class="tab-pane">
            <table class="specs-table">
              <tr v-for="(value, key) in product.specs" :key="key">
                <th>{{ key }}</th>
                <td>{{ value }}</td>
              </tr>
            </table>
          </div>
          <div v-if="activeTab === 'reviews'" class="tab-pane">
            <div v-for="review in reviews" :key="review.id" class="review-item">
              <div class="review-header">
                <span class="reviewer">{{ review.author }}</span>
                <span class="review-date">{{ review.date }}</span>
              </div>
              <div class="review-rating">
                <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= review.rating }">★</span>
              </div>
              <p class="review-text">{{ review.text }}</p>
            </div>
          </div>
        </div>
      </div>

      <section class="related-products">
        <h2>{{ $t('products.relatedProducts') }}</h2>
        <div class="products-grid">
          <div v-for="item in relatedProducts" :key="item.id" class="product-card card">
            <router-link :to="`/product/${item.id}`">
              <div class="product-image">
                <div class="product-placeholder" :style="{ background: item.color }"></div>
              </div>
              <div class="product-info">
                <h3>{{ item.name }}</h3>
                <p class="product-price">${{ item.price }}</p>
              </div>
            </router-link>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()

const product = ref({
  id: route.params.id,
  name: 'Premium AI-Powered Product',
  price: 149.99,
  rating: 4.5,
  reviews: 256,
  color: '#667eea',
  description: 'Experience the next generation of pleasure with our AI-powered device.',
  fullDescription: 'Our premium AI-powered product features cutting-edge technology that adapts to your preferences. With multiple intensity levels, whisper-quiet operation, and body-safe materials, this product delivers an unparalleled experience. The smart memory function remembers your favorite settings, while the long-lasting battery ensures extended enjoyment.',
  specs: {
    'Material': 'Body-safe Silicone',
    'Battery': 'Rechargeable Li-ion',
    'Runtime': '2+ hours',
    'Waterproof': 'IPX7',
    'Size': 'Compact',
    'Weight': '150g'
  }
})

const colors = ref(['#667eea', '#f093fb', '#4facfe', '#43e97b'])
const selectedColor = ref('#667eea')
const quantity = ref(1)
const activeTab = ref('description')

const reviews = ref([
  { id: 1, author: 'Customer A', date: '2024-01-15', rating: 5, text: 'Amazing product! The AI features are incredible.' },
  { id: 2, author: 'Customer B', date: '2024-01-10', rating: 4, text: 'Great quality and fast shipping. Highly recommend!' },
  { id: 3, author: 'Customer C', date: '2024-01-05', rating: 5, text: 'Best purchase I\'ve made. The smart features work perfectly.' }
])

const relatedProducts = ref([
  { id: 2, name: 'Luxury Product B', price: 129.99, color: '#f093fb' },
  { id: 3, name: 'Smart Product C', price: 199.99, color: '#4facfe' },
  { id: 4, name: 'Elite Product D', price: 79.99, color: '#43e97b' },
  { id: 5, name: 'Advanced Product E', price: 149.99, color: '#fa709a' }
])

const addToCart = () => {
  cartStore.addItem(product.value, quantity.value)
  alert('Product added to cart!')
}

const buyNow = () => {
  cartStore.addItem(product.value, quantity.value)
  router.push('/checkout')
}
</script>

<style scoped>
.product-detail {
  padding: 40px 0;
}

.product-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  margin-bottom: 60px;
}

.product-gallery .main-image {
  height: 400px;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 15px;
}

.image-placeholder {
  width: 100%;
  height: 100%;
}

.thumbnails {
  display: flex;
  gap: 10px;
}

.thumb {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  cursor: pointer;
  opacity: 0.7;
  transition: opacity 0.3s;
}

.thumb:hover {
  opacity: 1;
}

.product-info h1 {
  font-size: 32px;
  margin-bottom: 15px;
  color: #1a1a2e;
}

.product-meta {
  margin-bottom: 15px;
}

.rating {
  display: flex;
  align-items: center;
  gap: 5px;
}

.star {
  color: #ddd;
  font-size: 18px;
}

.star.filled {
  color: #ffc107;
}

.rating-text {
  color: #666;
  margin-left: 10px;
}

.product-price {
  font-size: 36px;
  font-weight: 700;
  color: #e94560;
  margin-bottom: 20px;
}

.product-description {
  color: #666;
  line-height: 1.8;
  margin-bottom: 30px;
}

.product-options {
  margin-bottom: 30px;
}

.option-group {
  margin-bottom: 20px;
}

.option-group label {
  display: block;
  font-weight: 500;
  margin-bottom: 10px;
  color: #333;
}

.color-options {
  display: flex;
  gap: 10px;
}

.color-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 3px solid transparent;
  cursor: pointer;
  transition: transform 0.3s;
}

.color-btn.active {
  border-color: #1a1a2e;
}

.color-btn:hover {
  transform: scale(1.1);
}

.quantity-selector {
  display: flex;
  align-items: center;
  width: fit-content;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
}

.quantity-selector button {
  width: 40px;
  height: 40px;
  background: #f5f5f5;
  border: none;
  font-size: 18px;
  cursor: pointer;
}

.quantity-selector input {
  width: 60px;
  height: 40px;
  border: none;
  text-align: center;
  font-size: 16px;
}

.product-actions {
  display: flex;
  gap: 15px;
  margin-bottom: 30px;
}

.btn-lg {
  padding: 15px 30px;
  font-size: 16px;
}

.product-features {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.feature {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #666;
  font-size: 14px;
}

.product-tabs {
  margin-bottom: 60px;
}

.tabs-header {
  display: flex;
  border-bottom: 2px solid #eee;
  margin-bottom: 30px;
}

.tabs-header button {
  padding: 15px 30px;
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  color: #666;
  position: relative;
}

.tabs-header button.active {
  color: #e94560;
}

.tabs-header button.active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: #e94560;
}

.specs-table {
  width: 100%;
  border-collapse: collapse;
}

.specs-table th,
.specs-table td {
  padding: 15px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.specs-table th {
  width: 200px;
  color: #666;
  font-weight: 500;
}

.review-item {
  padding: 20px 0;
  border-bottom: 1px solid #eee;
}

.review-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.reviewer {
  font-weight: 500;
}

.review-date {
  color: #999;
  font-size: 14px;
}

.review-rating {
  margin-bottom: 10px;
}

.review-text {
  color: #666;
  line-height: 1.6;
}

.related-products h2 {
  font-size: 24px;
  margin-bottom: 30px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 25px;
}

.product-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
}

.product-card a {
  display: block;
}

.product-image {
  height: 180px;
}

.product-placeholder {
  width: 100%;
  height: 100%;
}

.product-info {
  padding: 15px;
}

.product-info h3 {
  font-size: 14px;
  margin-bottom: 8px;
}

.product-price {
  font-size: 18px;
  font-weight: 600;
  color: #e94560;
}

@media (max-width: 992px) {
  .product-layout {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 576px) {
  .product-actions {
    flex-direction: column;
  }

  .products-grid {
    grid-template-columns: 1fr;
  }
}
</style>
