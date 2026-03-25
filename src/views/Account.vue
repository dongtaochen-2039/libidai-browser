<template>
  <div class="account-page">
    <div class="page-header">
      <div class="container">
        <h1>{{ $t('account.title') }}</h1>
      </div>
    </div>

    <div class="account-content">
      <div class="container">
        <div class="account-layout">
          <aside class="account-sidebar">
            <div class="user-info">
              <div class="avatar">{{ userInitial }}</div>
              <div class="user-details">
                <h3>{{ user?.email }}</h3>
                <p>Member since 2024</p>
              </div>
            </div>
            <nav class="account-nav">
              <button :class="{ active: activeTab === 'orders' }" @click="activeTab = 'orders'">
                {{ $t('account.orders') }}
              </button>
              <button :class="{ active: activeTab === 'addresses' }" @click="activeTab = 'addresses'">
                {{ $t('account.addresses') }}
              </button>
              <button :class="{ active: activeTab === 'settings' }" @click="activeTab = 'settings'">
                {{ $t('account.settings') }}
              </button>
              <button class="logout" @click="logout">{{ $t('account.logout') }}</button>
            </nav>
          </aside>

          <div class="account-main">
            <div v-if="activeTab === 'orders'" class="tab-content">
              <h2>{{ $t('account.orders') }}</h2>
              <div class="orders-list">
                <div v-for="order in orders" :key="order.id" class="order-card">
                  <div class="order-header">
                    <span class="order-id">Order #{{ order.id }}</span>
                    <span class="order-date">{{ order.date }}</span>
                    <span class="order-status" :class="order.status">{{ order.status }}</span>
                  </div>
                  <div class="order-items">
                    <div v-for="item in order.items" :key="item.id" class="order-item">
                      <div class="item-image" :style="{ background: item.color }"></div>
                      <div class="item-info">
                        <h4>{{ item.name }}</h4>
                        <p>Qty: {{ item.quantity }}</p>
                      </div>
                      <div class="item-price">${{ item.price }}</div>
                    </div>
                  </div>
                  <div class="order-footer">
                    <span class="order-total">Total: ${{ order.total }}</span>
                    <button class="btn btn-outline">Track Order</button>
                  </div>
                </div>
              </div>
            </div>

            <div v-if="activeTab === 'addresses'" class="tab-content">
              <h2>{{ $t('account.addresses') }}</h2>
              <button class="btn btn-primary add-address">Add New Address</button>
              <div class="addresses-grid">
                <div v-for="addr in addresses" :key="addr.id" class="address-card">
                  <div class="address-default" v-if="addr.default">Default</div>
                  <h4>{{ addr.name }}</h4>
                  <p>{{ addr.street }}</p>
                  <p>{{ addr.city }}, {{ addr.state }} {{ addr.zip }}</p>
                  <p>{{ addr.country }}</p>
                  <div class="address-actions">
                    <button>Edit</button>
                    <button>Delete</button>
                  </div>
                </div>
              </div>
            </div>

            <div v-if="activeTab === 'settings'" class="tab-content">
              <h2>{{ $t('account.settings') }}</h2>
              <form class="settings-form">
                <div class="form-group">
                  <label>{{ $t('auth.email') }}</label>
                  <input type="email" :value="user?.email" disabled />
                </div>
                <div class="form-group">
                  <label>Current Password</label>
                  <input type="password" placeholder="Enter current password" />
                </div>
                <div class="form-group">
                  <label>New Password</label>
                  <input type="password" placeholder="Enter new password" />
                </div>
                <button type="submit" class="btn btn-primary">Save Changes</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const user = computed(() => authStore.user)
const userInitial = computed(() => user.value?.email?.charAt(0).toUpperCase() || 'U')
const activeTab = ref('orders')

const orders = ref([
  {
    id: 'ORD-001',
    date: '2024-01-15',
    status: 'delivered',
    items: [
      { id: 1, name: 'Premium Product A', quantity: 1, price: 89.99, color: '#667eea' }
    ],
    total: 89.99
  },
  {
    id: 'ORD-002',
    date: '2024-01-20',
    status: 'shipping',
    items: [
      { id: 2, name: 'Luxury Product B', quantity: 2, price: 129.99, color: '#f093fb' }
    ],
    total: 259.98
  }
])

const addresses = ref([
  {
    id: 1,
    name: 'Home',
    street: '123 Main Street',
    city: 'New York',
    state: 'NY',
    zip: '10001',
    country: 'United States',
    default: true
  }
])

const logout = () => {
  authStore.logout()
  router.push('/')
}
</script>

<style scoped>
.account-content {
  padding: 40px 0;
}

.account-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 40px;
}

.account-sidebar {
  background: #fff;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  height: fit-content;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.avatar {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #e94560 0%, #d63d57 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 24px;
  font-weight: 600;
}

.user-details h3 {
  font-size: 14px;
  margin-bottom: 5px;
}

.user-details p {
  font-size: 12px;
  color: #999;
}

.account-nav {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.account-nav button {
  width: 100%;
  padding: 12px 15px;
  background: none;
  border: none;
  text-align: left;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  color: #666;
}

.account-nav button:hover {
  background: #f5f5f5;
}

.account-nav button.active {
  background: #e94560;
  color: #fff;
}

.account-nav button.logout {
  margin-top: 20px;
  color: #e94560;
}

.account-nav button.logout:hover {
  background: #fff5f6;
}

.account-main {
  background: #fff;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
}

.tab-content h2 {
  font-size: 24px;
  margin-bottom: 25px;
}

.order-card {
  border: 1px solid #eee;
  border-radius: 12px;
  margin-bottom: 20px;
  overflow: hidden;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: #f9f9f9;
}

.order-id {
  font-weight: 600;
}

.order-date {
  color: #999;
  font-size: 14px;
}

.order-status {
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.order-status.delivered {
  background: #e8f5e9;
  color: #2e7d32;
}

.order-status.shipping {
  background: #fff3e0;
  color: #f57c00;
}

.order-items {
  padding: 20px;
}

.order-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 10px 0;
}

.item-image {
  width: 60px;
  height: 60px;
  border-radius: 8px;
}

.item-info {
  flex: 1;
}

.item-info h4 {
  font-size: 14px;
  margin-bottom: 5px;
}

.item-info p {
  font-size: 12px;
  color: #999;
}

.item-price {
  font-weight: 600;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  border-top: 1px solid #eee;
}

.order-total {
  font-weight: 600;
  font-size: 18px;
}

.add-address {
  margin-bottom: 20px;
}

.addresses-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.address-card {
  border: 1px solid #eee;
  border-radius: 12px;
  padding: 20px;
  position: relative;
}

.address-default {
  position: absolute;
  top: 10px;
  right: 10px;
  background: #e94560;
  color: #fff;
  padding: 3px 10px;
  border-radius: 10px;
  font-size: 12px;
}

.address-card h4 {
  margin-bottom: 10px;
}

.address-card p {
  color: #666;
  font-size: 14px;
  margin-bottom: 5px;
}

.address-actions {
  display: flex;
  gap: 10px;
  margin-top: 15px;
}

.address-actions button {
  padding: 8px 15px;
  border: 1px solid #ddd;
  background: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
}

.address-actions button:hover {
  border-color: #e94560;
  color: #e94560;
}

.settings-form {
  max-width: 400px;
}

@media (max-width: 768px) {
  .account-layout {
    grid-template-columns: 1fr;
  }

  .addresses-grid {
    grid-template-columns: 1fr;
  }
}
</style>
