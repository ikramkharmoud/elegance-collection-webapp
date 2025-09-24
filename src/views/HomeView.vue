<template>
  <div class="home">
    <!-- Hero Carousel -->
    <section class="hero">
      <div id="mainCarousel" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-inner">
          <div class="carousel-item active">
        
          </div>
          <div class="carousel-item">
            
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="featured-products">
      <div class="container">
        <router-link to="/products" class="section-title-link">
          <h2 class="section-title">Featured Products</h2>
        </router-link>

        <div class="products-grid">
          <div class="product-card">
            <router-link to="/product/1" class="product-link">
              <div class="product-image">
               
              </div>
              <div class="product-info">
                <h3 class="product-name">Kaftan Shayla</h3>
                <p class="product-price">€184,99</p>
              </div>
            </router-link>
          </div>

          <div class="product-card">
            <router-link to="/product/2" class="product-link">
              <div class="product-image">
               
              </div>
              <div class="product-info">
                <h3 class="product-name">Kaftan Marwa</h3>
                <p class="product-price">€184,99</p>
              </div>
            </router-link>
          </div>

          <div class="product-card">
            <router-link to="/product/3" class="product-link">
              <div class="product-image">
             
              </div>
              <div class="product-info">
                <h3 class="product-name">Kaftan Hayat</h3>
                <p class="product-price">€184,99</p>
              </div>
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Home'
}
</script>