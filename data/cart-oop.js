function Cart(localStorageKey) {
  const cart = {
    cartItem: undefined,
    loadFromStorage() {
      this.cartItem = JSON.parse(localStorage.getItem(localStorageKey));

      if (!Array.isArray(this.cartItem)) {
        cart.cartItem = [
          {
            productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
            quantity: 2,
            deliveryOptionId: "1",
          },
          {
            productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
            quantity: 1,
            deliveryOptionId: "2",
          },
        ];
      }
    },

    saveToStorage() {
      localStorage.setItem(localStorageKey, JSON.stringify(cart.cartItem));
    },

    addToCart(productId) {
      let matchingItem;

      cart.cartItem.forEach((cartItem) => {
        if (productId === cartItem.productId) {
          matchingItem = cartItem;
        }
      });

      const quantityElement = document.querySelector(
        `.js-quantity-selector-${productId}`
      );
      const quantity = quantityElement ? Number(quantityElement.value) : 1;

      if (matchingItem) {
        matchingItem.quantity += quantity;
      } else {
        this.cartItem.push({
          productId: productId,
          quantity: quantity,
          deliveryOptionId: "1",
        });
      }
      this.saveToStorage();
    },

    removeFromCart(productId) {
      const newCart = [];

      this.cartItem.forEach((cartItem) => {
        if (cartItem.productId !== productId) {
          newCart.push(cartItem);
        }
      });
      this.cartItem = newCart;
      this.saveToStorage();
    },

    calculateCartQuantity() {
      let cartQuantity = 0;
      this.cartItem.forEach((cartItem) => {
        cartQuantity += cartItem.quantity;
      });

      return cartQuantity;
    },

    updateQuantity(productId, newQuantity) {
      let matchingItem;

      this.cartItem.forEach((cartItem) => {
        if (productId === cartItem.productId) {
          matchingItem = cartItem;
        }
      });

      matchingItem.quantity = newQuantity;

      this.saveToStorage();
    },
    updateDeliveryOption(productId, deliveryOptionId) {
      this.cartItem.forEach((cartItem) => {
        if (cartItem && cartItem.productId === productId) {
          cartItem.deliveryOptionId = deliveryOptionId;
        }
      });
      this.saveToStorage();
    },
  };

  return cart;
}

const cart = Cart("cart-oop");
const businessCart = Cart("business-Cart");
cart.loadFromStorage();
businessCart.loadFromStorage();
cart.addToCart("83d4ca15-0f35-48f5-b7a3-1ea210004f2e");
console.log(cart);
console.log(businessCart);
