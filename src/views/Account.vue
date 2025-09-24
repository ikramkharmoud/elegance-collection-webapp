<template>
  <div class="account-page">
    <div class="container">
      <div class="account-container">
        <div class="form-tabs">
          <div class="tab-link" :class="{ active: activeTab === 'login' }" @click="activeTab = 'login'">
            Login
          </div>
          <div class="tab-link" :class="{ active: activeTab === 'register' }" @click="activeTab = 'register'">
            Register
          </div>
          <div class="tab-indicator" :data-active-tab="activeTab"></div>
        </div>

        <form class="account-form" :class="{ active: activeTab === 'login' }" @submit.prevent="handleLogin">
          <div class="form-group">
            <input type="text" placeholder="Username" v-model="loginData.username" required>
          </div>
          <div class="form-group">
            <input type="password" placeholder="Password" v-model="loginData.password" required>
          </div>
          <button type="submit" class="btn-primary">Login</button>
          <a href="#" class="forgot-link">Forgot Password?</a>
        </form>

        <form class="account-form" :class="{ active: activeTab === 'register' }" @submit.prevent="handleRegister">
          <div class="form-group">
            <input type="text" placeholder="Username" v-model="registerData.username" required>
          </div>
          <div class="form-group">
            <input type="email" placeholder="Email" v-model="registerData.email" required>
          </div>
          <div class="form-group">
            <input type="password" placeholder="Password" v-model="registerData.password" required>
          </div>
          <button type="submit" class="btn-primary">Register</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Account',
  data() {
    return {
      activeTab: 'login',
      loginData: {
        username: '',
        password: ''
      },
      registerData: {
        username: '',
        email: '',
        password: ''
      }
    }
  },
  methods: {
    handleLogin() {
      alert('Login functionality would be implemented here');
    },
    handleRegister() {
      alert('Registration functionality would be implemented here');
    }
  }
}
</script>