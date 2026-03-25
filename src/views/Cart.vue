<template>
  <div class="cart-page">
    <div class="page-header">
      <div class="container">
        <h1>{{ $t('cart.title') }}</h1>
      </div>
    </div>

    <div class="cart-content">
      <div class="container">
        <div v-if="cartStore.items.length === 0" class="empty-cart">
          <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="1">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <p>{{ $t('cart.empty') }}</p>
          <router-link to="/products" class="btn btn-primary">{{ $t('cart.continueShopping') }}</router-link>
        </div>

        <div v-else class="cart-layout">
          <div class="cart-items">
            <div v-for="item in cartStore.items" :key="item.id" class="cart-item">
              <div class="item-image" :style="{ background: item.color || '#667eea' }"></div>
              <div class="item-details">
                <h3>{{ item.name }}</h3>
                <p class="item-price">${{ item.price }}</p>
              </div>
              <div class="item-quantity">
                <button @click="updateQuantity(item.id, item.quantity - 1)">-</button>
                <input type="number" :value="item.quantity" @change="updateQuantity(item.id, $event.target.value)" />
                <button @click="updateQuantity(item.id, item.quantity + 1)">+</button>
              </div>
              <div class="item-total">${{ (item.price * item.quantity).toFixed(2) }}</div>
              <button class="remove-btn" @click="removeItem(item.id)">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </div>
          </div>

          <div class="cart-summary">
            <h3>Order Summary</h3>
            <div class="summary-row">
              <span>{{ $t('cart.subtotal') }}</span>
              <span>${{ cartStore.totalPrice.toFixed(2) }}</span>
            </div>
            <div class="summary-row">
              <span>{{ $t('cart.shipping') }}</span>
              <span>Calculated at checkout</span>
            </div>
            <div class="summary-row total">
              <span>{{ $t('cart.total') }}</span>
              <span>${{ cartStore.totalPrice.toFixed(2) }}</span>
            </div>
            <router-link to="/checkout" class="btn btn-primary btn-block">
              {{ $t('cart.checkout') }}
            </router-link>
            <router-link to="/products" class="btn btn-outline btn-block">
              {{ $t('cart.continueShopping') }}
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()

const updateQuantity = (productId, quantity) => {
  cartStore.updateQuantity(productId, parseInt(quantity))
}

const removeItem = (productId) => {
  cartStore.removeItem(productId)
}
</script>

<style scoped>
.cart-content {
  padding: 40px 0;
}

.empty-cart {
  text-align: center;
  padding: 80px 20px;
}

.empty-cart svg {
  margin-bottom: 20px;
}

.empty-cart p {
  font-size: 18px;
  color: #999;
  margin-bottom: 30px;
}

.cart-layout {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 40px;
}

.cart-items {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px;
  border-bottom: 1px solid #eee;
}

.cart-item:last-child {
  border-bottom: none;
}

.item-image {
  width: 100px;
  height: 100px;
  border-radius: 8px;
  flex-shrink: 0;
}

.item-details {
  flex: 1;
}

.item-details h3 {
  font-size: 16px;
  margin-bottom: 8px;
}

.item-details .item-price {
  color: #e94560;
  font-weight: 600;
}

.item-quantity {
  display: flex;
  align-items: center;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
}

.item-quantity button {
  width: 36px;
  height: 36px;
  background: #f5f5f5;
  border: none;
  font-size: 18px;
  cursor: pointer;
}

.item-quantity input {
  width: 50px;
  height: 36px;
  border: none;
  text-align: center;
  font-size: 14px;
}

.item-total {
  font-size: 18px;
  font-weight: 600;
  min-width: 80px;
  text-align: right;
}

.remove-btn {
  background: none;
  border: none;
  color: #999;
  cursor: pointer;
  padding: 10px;
  transition: color 0.3s;
}

.remove-btn:hover {
  color: #e94560;
}

.cart-summary {
  background: #fff;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  height: fit-content;
  position: sticky;
  top: 100px;
}

.cart-summary h3 {
  font-size: 20px;
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  font-size: 14px;
}

.summary-row.total {
  font-size: 18px;
  font-weight: 600;
  padding-top: 15px;
  border-top: 1px solid #eee;
  margin-top: 15px;
}

.btn-block {
  width: 100%;
  margin-top: 15px;
}

@media (max-width: 768px) {
  .cart-layout {
    grid-template-columns: 1fr;
  }

  .cart-item {
    flex-wrap: wrap;
  }

  .item-image {
    width: 80px;
    height: 80px;
  }

  .item-total {
    width: 100%;
    text-align: left;
    margin-top: 10px;
  }
}
</style>
