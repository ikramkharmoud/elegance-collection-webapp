import { createStore } from 'vuex'

export default createStore({
  state: {
    products: [
      // DRESSES (6 prodotti) - CORRETTO
      {
        id: 1,
        name: "Kaftan Shayla",
        price: 184.99,
        image: "img/prod1.jpg",
        category: "dresses",
        description: "Elegant kaftan with intricate details",
        sizes: ["S", "M", "L", "XL"]
      },
      {
        id: 2,
        name: "Kaftan Marwa",
        price: 184.99,
        image: "img/prod2.jpg",
        category: "dresses",
        description: "Beautiful traditional kaftan",
        sizes: ["S", "M", "L"]
      },
      {
        id: 3,
        name: "Kaftan Hayat",
        price: 184.99,
        image: "img/prod3.jpg",
        category: "dresses",
        description: "Modern kaftan design",
        sizes: ["M", "L", "XL"]
      },
      {
        id: 4,
        name: "Kaftan Aida",
        price: 184.99,
        image: "img/prod4.jpg",
        category: "dresses",
        description: "Exquisite Aida kaftan design",
        sizes: ["S", "M", "L", "XL"]
      },
      {
        id: 5,
        name: "Kaftan Leila",
        price: 184.99,
        image: "img/prod5.jpg",
        category: "dresses",
        description: "Beautiful Leila kaftan collection",
        sizes: ["S", "M", "L"]
      },
      {
        id: 6,
        name: "Kaftan Amira",
        price: 184.99,
        image: "img/prod6.jpg",
        category: "dresses",
        description: "Royal Amira kaftan design",
        sizes: ["M", "L", "XL"]
      },

      // ACCESSORIES (3 prodotti)
      {
        id: 7,
        name: "Gold Set Green",
        price: 74.99,
        image: "img/uno.jpg",
        category: "accessories",
        description: "Beautiful green gold set",
        sizes: ["One Size"]
      },
      {
        id: 8,
        name: "Gold Set White",
        price: 74.99,
        image: "img/due.jpg",
        category: "accessories",
        description: "Elegant white gold set",
        sizes: ["One Size"]
      },
      {
        id: 9,
        name: "Belt Set",
        price: 99.99,
        image: "img/tre.jpg",
        category: "accessories",
        description: "Luxurious belt set",
        sizes: ["One Size"]
      }
    ],
    cart: JSON.parse(localStorage.getItem('vuex_cart')) || [],
    user: JSON.parse(localStorage.getItem('vuex_user')) || null
  },
  mutations: {
    ADD_TO_CART(state, product) {
      const existingItem = state.cart.find(item =>
        item.id === product.id && item.selectedSize === product.selectedSize
      )

      if (existingItem) {
        existingItem.quantity += product.quantity || 1
      } else {
        state.cart.push({
          ...product,
          quantity: product.quantity || 1
        })
      }

      // Salva nel localStorage
      localStorage.setItem('vuex_cart', JSON.stringify(state.cart))
    },
    REMOVE_FROM_CART(state, productId) {
      state.cart = state.cart.filter(item => item.id !== productId)
      // Salva nel localStorage
      localStorage.setItem('vuex_cart', JSON.stringify(state.cart))
    },
    UPDATE_QUANTITY(state, { productId, quantity }) {
      const item = state.cart.find(item => item.id === productId)
      if (item) {
        item.quantity = quantity
        // Salva nel localStorage
        localStorage.setItem('vuex_cart', JSON.stringify(state.cart))
      }
    },
    CLEAR_CART(state) {
      state.cart = []
      // Rimuovi dal localStorage
      localStorage.removeItem('vuex_cart')
    },
    SET_USER(state, user) {
      state.user = user
      // Salva nel localStorage
      if (user) {
        localStorage.setItem('vuex_user', JSON.stringify(user))
      } else {
        localStorage.removeItem('vuex_user')
      }
    },
    ADD_PRODUCT(state, product) {
      state.products.push(product)
    }
  },
  actions: {
    addToCart({ commit }, product) {
      commit('ADD_TO_CART', product)
    },
    removeFromCart({ commit }, productId) {
      commit('REMOVE_FROM_CART', productId)
    },
    updateQuantity({ commit }, payload) {
      commit('UPDATE_QUANTITY', payload)
    },
    clearCart({ commit }) {
      commit('CLEAR_CART')
    },
    login({ commit }, user) {
      commit('SET_USER', user)
    },
    logout({ commit }) {
      commit('SET_USER', null)
    }
  },
  getters: {
    cartTotal: state => {
      return state.cart.reduce((total, item) => total + (item.price * item.quantity), 0)
    },
    cartItemCount: state => {
      return state.cart.reduce((count, item) => count + item.quantity, 0)
    },
    filteredProducts: state => category => {
      if (category === 'all') return state.products
      return state.products.filter(product => product.category === category)
    },
    accessories: state => {
      return state.products.filter(product => product.category === 'accessories')
    },
    dresses: state => {
      return state.products.filter(product => product.category === 'dresses')
    },
    isLoggedIn: state => {
      return state.user !== null
    }
  }
})