<template>
  <div class="home">
    <!-- Hero Carousel -->
    <section class="hero">
      <div id="mainCarousel" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img src="@/assets/img/slide1.jpg" class="d-block w-100" alt="Fashion collection slide 1">
          </div>
          <div class="carousel-item">
            <img src="@/assets/img/slide2.jpg" class="d-block w-100" alt="Fashion collection slide 2">
          </div>
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#mainCarousel" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#mainCarousel" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="featured-products">
      <div class="container">
        <router-link to="/products" class="section-title-link">
          <h2 class="section-title">Featured Products</h2>
        </router-link>

        <div class="products-grid">
          <div v-for="product in featuredProducts" :key="product.id" class="product-card">
            <router-link :to="'/product/' + product.id" class="product-link">
              <div class="product-image">
                <img :src="getImageUrl(product.image)" :alt="product.name" style="width: 100%; height: 250px; object-fit: cover;">
              </div>
              <div class="product-info">
                <h3 class="product-name">{{ product.name }}</h3>
                <p class="product-price">€{{ formatPrice(product.price) }}</p>
              </div>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <div class="divider"></div>

    <!-- Promotional Video -->
    <section class="promo-video">
      <div class="container">
        <div class="video-wrapper">
          <video ref="videoPlayer" autoplay muted loop playsinline class="video-player">
            <source src="@/assets/video/video.mp4" type="video/mp4">
            Your browser does not support the video tag.
          </video>
          <div class="video-overlay" @click="togglePlayPause">
            <button class="play-pause-btn" aria-label="Play/Pause video">
              <svg v-if="isVideoPaused" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="36px" height="36px">
                <path d="M8 5v14l11-7z" />
              </svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="36px" height="36px">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>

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
import { mapState } from 'vuex'

export default {
  name: 'Home',
  data() {
    return {
      isVideoPaused: false,
      email: ''
    }
  },
  computed: {
    ...mapState(['products']),
    featuredProducts() {
      return this.products.slice(0, 3)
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
    togglePlayPause() {
      const video = this.$refs.videoPlayer
      if (video.paused) {
        video.play()
        this.isVideoPaused = false
      } else {
        video.pause()
        this.isVideoPaused = true
      }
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