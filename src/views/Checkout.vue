<template>
  <div class="checkout-page">
    <div class="page-header">
      <div class="container">
        <h1>{{ $t('checkout.title') }}</h1>
      </div>
    </div>

    <div class="checkout-content">
      <div class="container">
        <div class="checkout-layout">
          <div class="checkout-form">
            <div class="form-section">
              <h2>{{ $t('checkout.shippingInfo') }}</h2>
              <div class="form-row">
                <div class="form-group">
                  <label>{{ $t('checkout.country') }}</label>
                  <select v-model="form.country" required>
                    <option value="">Select country</option>
                    <option value="US">United States</option>
                    <option value="UK">United Kingdom</option>
                    <option value="DE">Germany</option>
                    <option value="FR">France</option>
                    <option value="ES">Spain</option>
                    <option value="IT">Italy</option>
                    <option value="JP">Japan</option>
                    <option value="CN">China</option>
                    <option value="AU">Australia</option>
                    <option value="CA">Canada</option>
                    <option value="TH">Thailand</option>
                  </select>
                </div>
              </div>
              <div class="form-row two-col">
                <div class="form-group">
                  <label>First Name</label>
                  <input type="text" v-model="form.firstName" required />
                </div>
                <div class="form-group">
                  <label>Last Name</label>
                  <input type="text" v-model="form.lastName" required />
                </div>
              </div>
              <div class="form-group">
                <label>{{ $t('checkout.address') }}</label>
                <input type="text" v-model="form.address" required placeholder="Street address" />
              </div>
              <div class="form-row two-col">
                <div class="form-group">
                  <label>{{ $t('checkout.city') }}</label>
                  <input type="text" v-model="form.city" required />
                </div>
                <div class="form-group">
                  <label>{{ $t('checkout.postalCode') }}</label>
                  <input type="text" v-model="form.postalCode" required />
                </div>
              </div>
              <div class="form-group">
                <label>{{ $t('checkout.phone') }}</label>
                <input type="tel" v-model="form.phone" required />
              </div>
            </div>

            <div class="form-section">
              <h2>{{ $t('checkout.payment') }}</h2>
              <div class="payment-methods">
                <label class="payment-option" :class="{ active: form.payment === 'card' }">
                  <input type="radio" v-model="form.payment" value="card" />
                  <span>Credit/Debit Card</span>
                </label>
                <label class="payment-option" :class="{ active: form.payment === 'paypal' }">
                  <input type="radio" v-model="form.payment" value="paypal" />
                  <span>PayPal</span>
                </label>
              </div>

              <div v-if="form.payment === 'card'" class="card-form">
                <div class="form-group">
                  <label>Card Number</label>
                  <input type="text" v-model="form.cardNumber" placeholder="1234 5678 9012 3456" />
                </div>
                <div class="form-row two-col">
                  <div class="form-group">
                    <label>Expiry Date</label>
                    <input type="text" v-model="form.expiry" placeholder="MM/YY" />
                  </div>
                  <div class="form-group">
                    <label>CVV</label>
                    <input type="text" v-model="form.cvv" placeholder="123" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="order-summary">
            <h3>Order Summary</h3>
            <div class="summary-items">
              <div v-for="item in cartStore.items" :key="item.id" class="summary-item">
                <div class="item-image" :style="{ background: item.color || '#667eea' }"></div>
                <div class="item-info">
                  <span class="item-name">{{ item.name }}</span>
                  <span class="item-qty">Qty: {{ item.quantity }}</span>
                </div>
                <span class="item-price">${{ (item.price * item.quantity).toFixed(2) }}</span>
              </div>
            </div>
            <div class="summary-totals">
              <div class="summary-row">
                <span>{{ $t('cart.subtotal') }}</span>
                <span>${{ cartStore.totalPrice.toFixed(2) }}</span>
              </div>
              <div class="summary-row">
                <span>{{ $t('cart.shipping') }}</span>
                <span>{{ shippingCost === 0 ? 'Free' : '$' + shippingCost.toFixed(2) }}</span>
              </div>
              <div class="summary-row total">
                <span>{{ $t('cart.total') }}</span>
                <span>${{ totalWithShipping.toFixed(2) }}</span>
              </div>
            </div>
            <button class="btn btn-primary btn-block" @click="placeOrder">
              {{ $t('checkout.placeOrder') }}
            </button>
            <p class="secure-checkout">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              Secure checkout - Your data is protected
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

const router = useRouter()
const cartStore = useCartStore()

const form = ref({
  country: '',
  firstName: '',
  lastName: '',
  address: '',
  city: '',
  postalCode: '',
  phone: '',
  payment: 'card',
  cardNumber: '',
  expiry: '',
  cvv: ''
})

const shippingCost = computed(() => {
  if (cartStore.totalPrice >= 100) return 0
  return 9.99
})

const totalWithShipping = computed(() => {
  return cartStore.totalPrice + shippingCost.value
})

const placeOrder = () => {
  alert('Order placed successfully!')
  cartStore.clearCart()
  router.push('/account')
}
</script>

<style scoped>
.checkout-content {
  padding: 40px 0;
}

.checkout-layout {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 40px;
}

.form-section {
  background: #fff;
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 25px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
}

.form-section h2 {
  font-size: 20px;
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}

.form-row {
  margin-bottom: 0;
}

.form-row.two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.payment-methods {
  display: flex;
  gap: 15px;
  margin-bottom: 25px;
}

.payment-option {
  flex: 1;
  padding: 15px;
  border: 2px solid #eee;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: border-color 0.3s;
}

.payment-option.active {
  border-color: #e94560;
}

.payment-option input {
  accent-color: #e94560;
}

.card-form {
  padding-top: 10px;
}

.order-summary {
  background: #fff;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  height: fit-content;
  position: sticky;
  top: 100px;
}

.order-summary h3 {
  font-size: 20px;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}

.summary-items {
  margin-bottom: 20px;
}

.summary-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 10px 0;
  border-bottom: 1px solid #f5f5f5;
}

.summary-item .item-image {
  width: 50px;
  height: 50px;
  border-radius: 6px;
}

.summary-item .item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.summary-item .item-name {
  font-size: 14px;
  font-weight: 500;
}

.summary-item .item-qty {
  font-size: 12px;
  color: #999;
}

.summary-item .item-price {
  font-weight: 500;
}

.summary-totals {
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 14px;
}

.summary-row.total {
  font-size: 18px;
  font-weight: 600;
  padding-top: 15px;
  margin-top: 15px;
  border-top: 1px solid #eee;
}

.btn-block {
  width: 100%;
  margin-top: 20px;
  padding: 15px;
}

.secure-checkout {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 15px;
  font-size: 12px;
  color: #999;
}

@media (max-width: 992px) {
  .checkout-layout {
    grid-template-columns: 1fr;
  }

  .order-summary {
    position: static;
  }
}

@media (max-width: 576px) {
  .form-row.two-col {
    grid-template-columns: 1fr;
  }

  .payment-methods {
    flex-direction: column;
  }
}
</style>
