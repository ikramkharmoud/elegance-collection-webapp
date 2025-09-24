<template>
  <header class="header">
    <div class="container">
      <div class="navbar">
        <div class="logo">
          <router-link to="/">
            <img src="@/assets/img/logo.png" alt="ELEGANCE Collection Logo">
          </router-link>
        </div>

        <button class="menu-toggle" @click="toggleMenu" :class="{ active: menuOpen }">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav class="navigation" :class="{ active: menuOpen }">
          <ul class="nav-list">
            <li><router-link to="/" @click="closeMenu">HOME</router-link></li>
            <li><router-link to="/products" @click="closeMenu">DRESSES</router-link></li>
            <li><router-link to="/accessories" @click="closeMenu">ACCESSORIES</router-link></li>
            
            <!-- Icone mobile -->
            <li class="mobile-nav-icons" v-if="menuOpen">
              <router-link to="/account" @click="closeMenu">
                <img src="@/assets/img/account.png" alt="Account" class="nav-icon">
              </router-link>
              <router-link to="/cart" @click="closeMenu" class="cart-icon-wrapper">
                <img src="@/assets/img/basket.png" alt="Basket" class="nav-icon">
                <span class="cart-badge" v-if="cartItemCount > 0">{{ cartItemCount }}</span>
              </router-link>
            </li>
          </ul>
        </nav>

        <!-- Icone desktop -->
        <div class="nav-icons">
          <router-link to="/account">
            <img src="@/assets/img/account.png" alt="Account" class="nav-icon">
          </router-link>
          <router-link to="/cart" class="cart-icon-wrapper">
            <img src="@/assets/img/basket.png" alt="Basket" class="nav-icon">
            <span class="cart-badge" v-if="cartItemCount > 0">{{ cartItemCount }}</span>
          </router-link>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'Header',
  data() {
    return {
      menuOpen: false
    }
  },
  computed: {
    ...mapGetters(['cartItemCount'])
  },
  methods: {
    toggleMenu() {
      this.menuOpen = !this.menuOpen
    },
    closeMenu() {
      this.menuOpen = false
    }
  },
  watch: {
    $route() {
      this.closeMenu()
    }
  }
}
</script>