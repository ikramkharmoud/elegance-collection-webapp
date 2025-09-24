<template>
  <div class="accessories-page">
    <div class="container">
      <div class="products-header">
        <h1>ACCESSORIES</h1>
      </div>

      <div class="filter-section">
        <div class="filter-options">
          <select class="select-box" v-model="sortOption">
            <option value="default">Default Sorting</option>
            <option value="price">Sort by Price</option>
            <option value="name">Sort by Name</option>
          </select>
        </div>
      </div>

      <div class="products-grid">
        <div v-for="product in sortedAccessories" :key="product.id" class="product-card">
          <router-link :to="'/product/' + product.id" class="product-link">
            <div class="product-image">
              <img :src="getImageUrl(product.image)" :alt="product.name">
            </div>
            <div class="product-info">
              <h3 class="product-name">{{ product.name }}</h3>
              <p class="product-price">€{{ formatPrice(product.price) }}</p>
            </div>
          </router-link>
        </div>
      </div>
    </div>

    <div class="divider"></div>

    <!-- Brand Statement -->
    <section class="brand-statement">
      <div class="container">
        <div class="statement">
          <div class="line"></div>
          <h2 class="statement-text">Where Modesty Meets Fashion</h2>
          <div class="line"></div>
        </div>

        <div class="features">
          <div class="feature">
            <div class="feature-circle">
              <img src="@/assets/img/circle1.png" alt="Handmade icon">
            </div>
            <p class="feature-caption">Hand-Made</p>
          </div>

          <div class="feature">
            <div class="feature-circle">
              <img src="@/assets/img/circle2.png" alt="Made in Morocco icon">
            </div>
            <p class="feature-caption">Made in Morocco</p>
          </div>
        </div>
      </div>
    </section>

    <div class="divider"></div>

    <!-- Newsletter -->
    <section class="newsletter">
      <div class="container">
        <div class="newsletter-content">
          <h3 class="newsletter-title">Get 10% off your first order and exclusive access to sales.</h3>
          <form class="newsletter-form" @submit.prevent="subscribe">
            <input type="email" placeholder="Enter your email" required aria-label="Email address" v-model="email">
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>
    </section>

    <div class="divider"></div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'Accessories',
  data() {
    return {
      sortOption: 'default',
      email: ''
    }
  },
  computed: {
    accessories() {
      return this.$store.getters.accessories || [];
    },
    sortedAccessories() {
      const accessories = [...this.accessories];
      
      if (this.sortOption === 'price') {
        return accessories.sort((a, b) => a.price - b.price);
      } else if (this.sortOption === 'name') {
        return accessories.sort((a, b) => a.name.localeCompare(b.name));
      }
      
      return accessories;
    }
  },
  methods: {
    getImageUrl(imagePath) {
      if (imagePath.startsWith('@/') || imagePath.startsWith('http')) {
        return imagePath;
      }
      return require(`@/assets/${imagePath}`);
    },
    formatPrice(price) {
      return typeof price === 'number' 
        ? price.toFixed(2).replace('.', ',') 
        : price;
    },
    subscribe() {
      if (this.validateEmail(this.email)) {
        alert('Thank you for subscribing to our newsletter!')
        this.email = ''
      } else {
        alert('Please enter a valid email address.')
      }
    },
    validateEmail(email) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return re.test(email)
    }
  }
}
</script>