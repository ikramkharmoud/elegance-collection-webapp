<template>
  <div class="products-page">
    <!-- Products Header -->
    <section class="products-header">
      <div class="container">
        <h1>DRESSES</h1>
      </div>
    </section>

    <!-- Search and Filter Section -->
    <section class="filter-section">
      <div class="container">
        <div class="search-filter-container">
          <!-- Search Input -->
          <div class="search-box">
            <input 
              type="text" 
              v-model="searchQuery" 
              placeholder="Search products..." 
              class="search-input"
              aria-label="Search products"
            >
          </div>

          <!-- Category Filter -->
          <div class="filter-options">
            <select class="select-box" v-model="selectedCategory" @change="filterProducts">
              <option value="all">All Products</option>
              <option value="dresses">Dresses</option>
              <option value="accessories">Accessories</option>
            </select>
          </div>
        </div>
      </div>
    </section>

    <!-- Products Grid -->
    <section class="featured-products">
      <div class="container">
        <div v-if="searchedProducts.length === 0" class="no-products">
          <p>No products found matching your search.</p>
        </div>

        <div class="products-grid" v-else>
          <div v-for="product in searchedProducts" :key="product.id" class="product-card">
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

    <!-- Admin Link -->
    <section class="admin-link-section">
      <div class="container text-center">
        <router-link to="/admin" class="admin-link">
          Add New Product (Admin)
        </router-link>
      </div>
    </section>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'Products',
  data() {
    return {
      selectedCategory: 'dresses', // Impostato di default su 'dresses'
      searchQuery: ''
    }
  },
  computed: {
    ...mapGetters(['filteredProducts']),
    
    searchedProducts() {
      let products = this.filteredProducts(this.selectedCategory);
      
      if (this.searchQuery.trim()) {
        const query = this.searchQuery.toLowerCase().trim();
        products = products.filter(product => 
          product.name.toLowerCase().includes(query) ||
          (product.description && product.description.toLowerCase().includes(query))
        );
      }
      
      return products;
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
    filterProducts() {
      // Il computed property si aggiorna automaticamente
    }
  }
}
</script>