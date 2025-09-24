<template>
  <div class="cart-page">
    <div class="container">
      <h2>Shopping Cart</h2>
      
      <div v-if="cartItems.length === 0" class="empty-cart">
        <p>Your cart is empty</p>
        <router-link to="/products" class="continue-shopping">Continue Shopping</router-link>
      </div>

      <div v-else>
        <table class="cart-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Size</th>
              <th>Quantity</th>
              <th>Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in cartItems" :key="item.id + '-' + item.selectedSize">
              <td>
                <div class="cart-info">
                  <img :src="getImageUrl(item.image)" :alt="item.name">
                  <div>
                    <p class="product-name">{{ item.name }}</p>
                    <small class="product-price">€{{ formatPrice(item.price) }}</small>
                    <br>
                    <a href="#" @click.prevent="removeFromCart(item)" class="remove-link">Remove</a>
                  </div>
                </div>
              </td>
              <td>
                <span class="size-badge">{{ item.selectedSize }}</span>
              </td>
              <td>
                <div class="quantity-controls">
                  <button @click="decreaseQuantity(item)" :disabled="item.quantity <= 1">-</button>
                  <input type="number" v-model="item.quantity" min="1" max="5" @change="updateQuantity(item)">
                  <button @click="increaseQuantity(item)" :disabled="item.quantity >= 5">+</button>
                </div>
              </td>
              <td class="subtotal">€{{ calculateSubtotal(item) }}</td>
              <td>
                <button @click="removeFromCart(item)" class="remove-btn" aria-label="Remove item">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1H2.5zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5zM8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5zm3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0z"/>
                  </svg>
                </button>
              </td>
            </tr>
          </tbody>
        </table>

        <div class="cart-summary">
          <div class="total-price">
            <table>
              <tbody>
                <tr>
                  <td>Subtotal</td>
                  <td>€{{ calculateTotal() }}</td>
                </tr>
                <tr>
                  <td>Shipping</td>
                  <td>€6,00</td>
                </tr>
                <tr class="total-row">
                  <td>Total</td>
                  <td>€{{ calculateTotalWithShipping() }}</td>
                </tr>
              </tbody>
            </table>

            <button class="checkout-btn">Proceed to Checkout</button>
            <router-link to="/products" class="continue-shopping">Continue Shopping</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Cart',
  computed: {
    cartItems() {
      return this.$store.state.cart;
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
    removeFromCart(product) {
      this.$store.dispatch('removeFromCart', product.id);
    },
    updateQuantity(item) {
      if (item.quantity < 1) item.quantity = 1;
      if (item.quantity > 5) item.quantity = 5;
      
      this.$store.dispatch('updateQuantity', {
        productId: item.id,
        quantity: item.quantity
      });
    },
    increaseQuantity(item) {
      if (item.quantity < 5) {
        item.quantity++;
        this.updateQuantity(item);
      }
    },
    decreaseQuantity(item) {
      if (item.quantity > 1) {
        item.quantity--;
        this.updateQuantity(item);
      }
    },
    calculateSubtotal(item) {
      const price = typeof item.price === 'number' ? item.price : parseFloat(item.price.replace('€', '').replace(',', '.'));
      return (price * item.quantity).toFixed(2).replace('.', ',');
    },
    calculateTotal() {
      const total = this.cartItems.reduce((sum, item) => {
        const price = typeof item.price === 'number' ? item.price : parseFloat(item.price.replace('€', '').replace(',', '.'));
        return sum + (price * item.quantity);
      }, 0);
      return total.toFixed(2).replace('.', ',');
    },
    calculateTotalWithShipping() {
      const total = parseFloat(this.calculateTotal().replace(',', '.'));
      return (total + 6).toFixed(2).replace('.', ',');
    }
  }
}
</script>