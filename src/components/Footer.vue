<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <h4 class="footer-heading">CONTACT US</h4>
          <p>info@elegancethecollection.com</p>
        </div>

        <div class="footer-section">
          <h5 class="footer-heading">Follow Us</h5>
          <div class="social-links">
            <a href="https://pin.it/7wU2cLX" aria-label="Pinterest">
              <img src="@/assets/img/pin.png" alt="Pinterest" class="social-icon">
            </a>
            <a href="https://instagram.com/vzb.khijab?igshid=OGQ5ZDc2ODk2ZA==" aria-label="Instagram">
              <img src="@/assets/img/ig.png" alt="Instagram" class="social-icon">
            </a>
          </div>
        </div>

        <div class="footer-section">
          <h6 class="footer-heading">Subscribe to our newsletter!</h6>
          <form class="footer-newsletter-form" @submit.prevent="subscribe">
            <input type="email" placeholder="Enter your email" required aria-label="Email address" v-model="email">
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="divider"></div>
        <p class="copyright">&copy; 2023 - ELEGANCE Collection</p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
  data() {
    return {
      email: ''
    }
  },
  methods: {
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