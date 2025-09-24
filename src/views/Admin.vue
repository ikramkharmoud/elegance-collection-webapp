<template>
  <div class="admin-page">
    <div class="container">
      <!-- Header -->
      <section class="products-header">
        <h1>ADMIN PANEL - ADD PRODUCT</h1>
      </section>

      <!-- Add Product Form -->
      <section class="admin-form-section">
        <div class="admin-form-container">
          <form @submit.prevent="addProduct" class="product-form">
            <div class="form-group">
              <label for="name">Product Name *</label>
              <input 
                id="name"
                type="text" 
                v-model="newProduct.name" 
                placeholder="Enter product name" 
                required
              >
            </div>

            <div class="form-group">
              <label for="price">Price (€) *</label>
              <input 
                id="price"
                type="number" 
                v-model="newProduct.price" 
                placeholder="Enter price" 
                step="0.01"
                min="0"
                required
              >
            </div>

            <div class="form-group">
              <label for="image">Image Path *</label>
              <input 
                id="image"
                type="text" 
                v-model="newProduct.image" 
                placeholder="e.g., img/prod4.jpg" 
                required
              >
              <small>Example: img/prod4.jpg</small>
            </div>

            <div class="form-group">
              <label for="category">Category *</label>
              <select id="category" v-model="newProduct.category" required>
                <option value="">Select Category</option>
                <option value="dresses">Dresses</option>
                <option value="accessories">Accessories</option>
              </select>
            </div>

            <div class="form-group">
              <label for="description">Description *</label>
              <textarea 
                id="description"
                v-model="newProduct.description" 
                placeholder="Enter product description" 
                rows="3"
                required
              ></textarea>
            </div>

            <div class="form-group">
              <label>Sizes Available *</label>
              <div class="size-checkboxes">
                <label v-for="size in sizeOptions" :key="size" class="size-checkbox">
                  <input 
                    type="checkbox" 
                    :value="size" 
                    v-model="newProduct.sizes"
                  >
                  <span class="checkmark"></span>
                  {{ size }}
                </label>
              </div>
            </div>

            <button type="submit" class="add-product-btn">Add Product</button>
          </form>

          <div v-if="showSuccess" class="success-message">
            ✅ Product added successfully!
          </div>

          <div v-if="errorMessage" class="error-message">
            ❌ {{ errorMessage }}
          </div>
        </div>
      </section>

      <!-- Current Products List -->
      <section class="current-products">
        <h2>Current Products ({{ products.length }})</h2>
        <div class="products-list">
          <div v-for="product in products" :key="product.id" class="product-item">
            <img :src="getImageUrl(product.image)" :alt="product.name" class="product-thumb">
            <div class="product-info">
              <h4>{{ product.name }}</h4>
              <p>€{{ formatPrice(product.price) }} | {{ product.category }}</p>
              <p class="product-sizes">Sizes: {{ 
                product.sizes && Array.isArray(product.sizes) 
                  ? product.sizes.join(', ') 
                  : 'No sizes available' 
              }}</p>
              <button @click="removeProduct(product.id)" class="remove-btn">
                Remove
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Admin',
  data() {
    return {
      newProduct: {
        name: '',
        price: 0,
        image: '',
        category: '',
        description: '',
        sizes: []
      },
      sizeOptions: ['S', 'M', 'L', 'XL', 'One Size'],
      showSuccess: false,
      errorMessage: ''
    }
  },
  computed: {
    products() {
      return this.$store.state.products
    }
  },
  methods: {
    getImageUrl(imagePath) {
      if (typeof imagePath === 'string') {
        if (imagePath.startsWith('@/') || imagePath.startsWith('http')) {
          return imagePath;
        }
        try {
          return require(`@/assets/${imagePath}`);
        } catch (e) {
          return '@/assets/img/placeholder.jpg';
        }
      }
      return imagePath;
    },
    
    formatPrice(price) {
      if (typeof price === 'string') {
        return price;
      }
      return typeof price === 'number' 
        ? price.toFixed(2).replace('.', ',') 
        : '0,00';
    },
    
    addProduct() {
      if (!this.validateForm()) {
        return;
      }

      const newId = Math.max(...this.products.map(p => p.id), 0) + 1;
      
      const productToAdd = {
        id: newId,
        ...this.newProduct,
        price: parseFloat(this.newProduct.price),
        sizes: Array.isArray(this.newProduct.sizes) ? this.newProduct.sizes : []
      };

      this.$store.commit('ADD_PRODUCT', productToAdd);
      
      this.resetForm();
      this.showSuccess = true;
      this.errorMessage = '';
      
      setTimeout(() => {
        this.showSuccess = false;
      }, 3000);
    },
    
    removeProduct(productId) {
      if (confirm('Are you sure you want to remove this product?')) {
        this.$store.state.products = this.products.filter(p => p.id !== productId);
      }
    },
    
    validateForm() {
      if (this.newProduct.sizes.length === 0) {
        this.errorMessage = 'Please select at least one size';
        return false;
      }
      
      if (!this.newProduct.image) {
        this.errorMessage = 'Image path is required';
        return false;
      }
      
      this.errorMessage = '';
      return true;
    },
    
    resetForm() {
      this.newProduct = {
        name: '',
        price: 0,
        image: '',
        category: '',
        description: '',
        sizes: []
      };
    }
  }
}
</script>