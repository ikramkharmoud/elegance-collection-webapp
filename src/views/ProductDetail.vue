<template>
  <div class="product-detail-page">
    <div class="container">
      <div v-if="product" class="product-details-container">
        <div class="breadcrumb">
          <router-link to="/">Home</router-link> / 
          <router-link :to="'/' + product.category">{{ product.category }}</router-link> / 
          {{ product.name }}
        </div>

        <div class="product-details">
          <div class="product-gallery">
            <div class="main-image">
              <img :src="getImageUrl(product.image)" :alt="product.name" class="img-fluid">
            </div>
          </div>

          <div class="product-info-details">
            <h1 class="product-title">{{ product.name }}</h1>
            <p class="product-price-details">€{{ formatPrice(product.price) }}</p>

            <div class="size-selector">
              <label>Size:</label>
              <div class="size-options">
                <button 
                  v-for="size in availableSizes" 
                  :key="size" 
                  :class="{ active: selectedSize === size }"
                  @click="selectedSize = size"
                >
                  {{ size }}
                </button>
              </div>
            </div>

            <div class="quantity-selector">
              <label>Quantity:</label>
              <input type="number" v-model="quantity" min="1" max="5">
            </div>

            <button @click="addToCart" class="add-to-cart">
              Add to Cart
            </button>

            <div class="product-description">
              <h3>Product Details</h3>
              <p v-html="productDetails"></p>
            </div>
          </div>
        </div>
      </div>
      <div v-else>
        <p>Product not found</p>
      </div>
    </div>

    <!-- Related Products -->
    <section class="related-products">
      <div class="container">
        <h2 class="section-title">Related Products</h2>
        <div class="products-grid">
          <div 
            v-for="relatedProduct in relatedProducts" 
            :key="relatedProduct.id" 
            class="product-card"
          >
            <router-link :to="'/product/' + relatedProduct.id" class="product-link">
              <div class="product-image">
                <img :src="getImageUrl(relatedProduct.image)" :alt="relatedProduct.name">
              </div>
              <div class="product-info">
                <h3 class="product-name">{{ relatedProduct.name }}</h3>
                <p class="product-price">€{{ formatPrice(relatedProduct.price) }}</p>
              </div>
            </router-link>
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
  </div>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  name: 'ProductDetail',
  data() {
    return {
      quantity: 1,
      selectedSize: 'S',
      availableSizes: ['S', 'M', 'L', 'XL']
    }
  },
  computed: {
    product() {
      return this.$store.state.products.find(
        p => p.id === parseInt(this.$route.params.id)
      )
    },
    relatedProducts() {
      if (!this.product) return [];
      return this.$store.state.products
        .filter(p => p.category === this.product.category && p.id !== parseInt(this.$route.params.id))
        .slice(0, 3)
    },
    productDetails() {
      if (!this.product) return '';
      
      // Dettagli specifici del prodotto basati sull'ID
      const details = {
        1: 'Color: Green and Gold<br>Fabric: HQ Crèpè<br>Length dress: 165 cm',
        2: 'Color: Blue and Silver<br>Fabric: HQ Crèpè<br>Length dress: 165 cm',
        3: 'Color: White<br>Fabric: HQ Crèpè<br>Length dress: 165 cm',
        4: 'Color: Green<br>Material: Gold',
        5: 'Color: White<br>Material: Gold',
        6: 'Color: Multicolor<br>Material: Leather and Metal'
      }
      return details[this.product.id] || this.product.description;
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
    ...mapActions(['addToCart']),
    addToCart() {
      if (!this.product) return;
      
      const productToAdd = {
        ...this.product,
        quantity: this.quantity,
        selectedSize: this.selectedSize
      }
      
      this.$store.dispatch('addToCart', productToAdd);
      alert('Product added to cart!');
    }
  },
  mounted() {
    // Per accessori, imposta "One Size" come dimensione predefinita
    if (this.product && this.product.category === 'accessories') {
      this.availableSizes = ['One Size'];
      this.selectedSize = 'One Size';
    }
  }
}
</script>