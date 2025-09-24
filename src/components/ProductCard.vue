<template>
  <div class="product-card">
    <router-link :to="`/product/${product.id}`" class="product-link">
      <div class="product-image">
        <img :src="getImageUrl(product.image)" :alt="product.name">
      </div>
      <div class="product-info">
        <h3 class="product-name">{{ product.name }}</h3>
        <p class="product-price">€{{ formatPrice(product.price) }}</p>
        <span class="product-category">{{ product.category }}</span>
      </div>
    </router-link>
  </div>
</template>

<script>
export default {
  name: 'ProductCard',
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  methods: {
    getImageUrl(imagePath) {
      // Gestisce sia i percorsi assoluti che quelli relativi
      if (imagePath.startsWith('@/') || imagePath.startsWith('http')) {
        return imagePath;
      }
      return require(`@/assets/${imagePath}`);
    },
    formatPrice(price) {
      return typeof price === 'number' 
        ? price.toFixed(2).replace('.', ',') 
        : price;
    }
  }
}
</script>