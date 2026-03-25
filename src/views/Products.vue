<template>
  <div class="products-page">
    <div class="page-header">
      <div class="container">
        <h1>{{ $t('products.title') }}</h1>
      </div>
    </div>

    <div class="products-content">
      <div class="container">
        <div class="products-layout">
          <aside class="filters">
            <h3>{{ $t('products.filter') }}</h3>
            <div class="filter-group">
              <h4>Category</h4>
              <label>
                <input type="checkbox" v-model="filters.men" />
                <span>{{ $t('nav.men') }}</span>
              </label>
              <label>
                <input type="checkbox" v-model="filters.women" />
                <span>{{ $t('nav.women') }}</span>
              </label>
            </div>
            <div class="filter-group">
              <h4>Price Range</h4>
              <input type="range" min="0" max="500" v-model="filters.maxPrice" />
              <span>Max: ${{ filters.maxPrice }}</span>
            </div>
          </aside>

          <div class="products-main">
            <div class="products-toolbar">
              <select v-model="sortBy">
                <option value="popular">{{ $t('products.popular') }}</option>
                <option value="newest">{{ $t('products.newest') }}</option>
                <option value="priceAsc">{{ $t('products.priceAsc') }}</option>
                <option value="priceDesc">{{ $t('products.priceDesc') }}</option>
              </select>
            </div>

            <div class="products-grid">
              <div v-for="product in filteredProducts" :key="product.id" class="product-card card">
                <router-link :to="`/product/${product.id}`">
                  <div class="product-image">
                    <div class="product-placeholder" :style="{ background: product.color }"></div>
                  </div>
                  <div class="product-info">
                    <h3>{{ product.name }}</h3>
                    <p class="product-price">${{ product.price }}</p>
                    <div class="product-rating">
                      <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= product.rating }">★</span>
                      <span class="rating-count">({{ product.reviews }})</span>
                    </div>
                  </div>
                </router-link>
                <button class="btn btn-primary add-to-cart" @click="addToCart(product)">
                  {{ $t('products.addToCart') }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '../stores/cart'

const route = useRoute()
const cartStore = useCartStore()

const filters = ref({
  men: false,
  women: false,
  maxPrice: 500
})

const sortBy = ref('popular')

const products = ref([
  { id: 1, name: 'Premium Product A', price: 89.99, rating: 4.5, reviews: 128, category: 'men', color: '#667eea' },
  { id: 2, name: 'Luxury Product B', price: 129.99, rating: 5, reviews: 256, category: 'women', color: '#f093fb' },
  { id: 3, name: 'Smart Product C', price: 199.99, rating: 4, reviews: 89, category: 'men', color: '#4facfe' },
  { id: 4, name: 'Elite Product D', price: 79.99, rating: 4.5, reviews: 167, category: 'women', color: '#43e97b' },
  { id: 5, name: 'Advanced Product E', price: 149.99, rating: 4, reviews: 203, category: 'men', color: '#fa709a' },
  { id: 6, name: 'Premium Product F', price: 99.99, rating: 5, reviews: 312, category: 'women', color: '#a8edea' },
  { id: 7, name: 'Smart Product G', price: 169.99, rating: 4.5, reviews: 145, category: 'men', color: '#ffecd2' },
  { id: 8, name: 'Luxury Product H', price: 219.99, rating: 5, reviews: 278, category: 'women', color: '#a1c4fd' }
])

const filteredProducts = computed(() => {
  let result = [...products.value]

  if (filters.value.men && !filters.value.women) {
    result = result.filter(p => p.category === 'men')
  } else if (filters.value.women && !filters.value.men) {
    result = result.filter(p => p.category === 'women')
  }

  result = result.filter(p => p.price <= filters.value.maxPrice)

  switch (sortBy.value) {
    case 'priceAsc':
      result.sort((a, b) => a.price - b.price)
      break
    case 'priceDesc':
      result.sort((a, b) => b.price - a.price)
      break
    case 'newest':
      result.reverse()
      break
    default:
      result.sort((a, b) => b.reviews - a.reviews)
  }

  return result
})

const addToCart = (product) => {
  cartStore.addItem(product)
  alert(`${product.name} added to cart!`)
}
</script>

<style scoped>
.products-content {
  padding: 40px 0;
}

.products-layout {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 30px;
}

.filters {
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  height: fit-content;
  position: sticky;
  top: 100px;
}

.filters h3 {
  font-size: 18px;
  margin-bottom: 20px;
  color: #1a1a2e;
}

.filter-group {
  margin-bottom: 25px;
}

.filter-group h4 {
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
}

.filter-group label {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
  cursor: pointer;
}

.filter-group input[type="checkbox"] {
  width: 18px;
  height: 18px;
  accent-color: #e94560;
}

.filter-group input[type="range"] {
  width: 100%;
  accent-color: #e94560;
}

.products-toolbar {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 20px;
}

.products-toolbar select {
  padding: 10px 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}

.product-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.3s, box-shadow 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.12);
}

.product-card a {
  display: block;
}

.product-image {
  height: 200px;
  overflow: hidden;
}

.product-placeholder {
  width: 100%;
  height: 100%;
  transition: transform 0.5s;
}

.product-card:hover .product-placeholder {
  transform: scale(1.05);
}

.product-info {
  padding: 20px;
}

.product-info h3 {
  font-size: 16px;
  margin-bottom: 8px;
  color: #1a1a2e;
}

.product-price {
  font-size: 20px;
  font-weight: 600;
  color: #e94560;
  margin-bottom: 10px;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 2px;
}

.star {
  color: #ddd;
  font-size: 14px;
}

.star.filled {
  color: #ffc107;
}

.rating-count {
  color: #999;
  font-size: 12px;
  margin-left: 5px;
}

.add-to-cart {
  width: calc(100% - 40px);
  margin: 0 20px 20px;
}

@media (max-width: 992px) {
  .products-layout {
    grid-template-columns: 1fr;
  }

  .filters {
    position: static;
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
  }

  .filter-group {
    margin-bottom: 0;
    min-width: 150px;
  }

  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 576px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
}
</style>
